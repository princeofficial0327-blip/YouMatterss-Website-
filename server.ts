import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import cookieParser from 'cookie-parser';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { createServer as createViteServer } from 'vite';
import { COUNTRIES_PRICING, DEFAULT_COUNTRY, getPlanDetailsById } from './src/config/pricing';

// Server-side Environment Variables Reader (Dynamically evaluated at runtime)
function getAdminCredentials() {
  // 1. Check AI Studio settings environment file (dynamically updated by UI)
  const devEnvPath = path.resolve(process.cwd(), '..', '.dev.env.json');
  let devEnv: Record<string, string> = {};
  if (fs.existsSync(devEnvPath)) {
    try {
      devEnv = JSON.parse(fs.readFileSync(devEnvPath, 'utf-8'));
    } catch (e) {
      // ignore
    }
  }

  // 2. Check local .env file if present
  const localEnvPath = path.resolve(process.cwd(), '.env');
  let localEnv: Record<string, string> = {};
  if (fs.existsSync(localEnvPath)) {
    try {
      const lines = fs.readFileSync(localEnvPath, 'utf-8').split('\n');
      for (const line of lines) {
        const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (m) {
          localEnv[m[1]] = m[2] ? m[2].replace(/(^['"]|['"]$)/g, '') : '';
        }
      }
    } catch (e) {
      // ignore
    }
  }

  // Priority: AI Studio UI settings (.dev.env.json) -> process.env -> local .env -> fallback
  const rawUser =
    (devEnv && devEnv.ADMIN_USERNAME) ||
    process.env.ADMIN_USERNAME ||
    (localEnv && localEnv.ADMIN_USERNAME) ||
    '';

  const rawPass =
    (devEnv && devEnv.ADMIN_PASSWORD) ||
    process.env.ADMIN_PASSWORD ||
    (localEnv && localEnv.ADMIN_PASSWORD) ||
    '';

  const rawSecret =
    (devEnv && devEnv.ADMIN_SESSION_SECRET) ||
    process.env.ADMIN_SESSION_SECRET ||
    (localEnv && localEnv.ADMIN_SESSION_SECRET) ||
    '';

  const cleanUser = String(rawUser).trim().replace(/^['"]|['"]$/g, '');
  const cleanPass = String(rawPass).replace(/\r/g, '').replace(/^['"]|['"]$/g, '');
  const cleanSecret = String(rawSecret).trim().replace(/^['"]|['"]$/g, '');

  let source = 'unconfigured';
  if (devEnv.ADMIN_USERNAME && devEnv.ADMIN_PASSWORD) {
    source = 'ai_studio_settings';
  } else if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    source = 'process_env';
  } else if (localEnv.ADMIN_USERNAME && localEnv.ADMIN_PASSWORD) {
    source = 'local_env';
  }

  return {
    username: cleanUser,
    password: cleanPass,
    sessionSecret: cleanSecret || 'youmatters-secure-auth-secret-key-2026',
    isEnvConfigured: Boolean(cleanUser && cleanPass),
    source,
  };
}

// Server-side Razorpay Credentials Reader (Dynamically evaluated at runtime)
function getRazorpayCredentials() {
  const devEnvPath = path.resolve(process.cwd(), '..', '.dev.env.json');
  let devEnv: Record<string, string> = {};
  if (fs.existsSync(devEnvPath)) {
    try {
      devEnv = JSON.parse(fs.readFileSync(devEnvPath, 'utf-8'));
    } catch (e) {
      // ignore
    }
  }

  const localEnvPath = path.resolve(process.cwd(), '.env');
  let localEnv: Record<string, string> = {};
  if (fs.existsSync(localEnvPath)) {
    try {
      const lines = fs.readFileSync(localEnvPath, 'utf-8').split('\n');
      for (const line of lines) {
        const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (m) {
          localEnv[m[1]] = m[2] ? m[2].replace(/(^['"]|['"]$)/g, '') : '';
        }
      }
    } catch (e) {
      // ignore
    }
  }

  // Priority: AI Studio UI settings (.dev.env.json) -> process.env -> local .env
  const rawKeyId =
    (devEnv && devEnv.RAZORPAY_KEY_ID) ||
    process.env.RAZORPAY_KEY_ID ||
    (localEnv && localEnv.RAZORPAY_KEY_ID) ||
    '';

  const rawKeySecret =
    (devEnv && devEnv.RAZORPAY_KEY_SECRET) ||
    process.env.RAZORPAY_KEY_SECRET ||
    (localEnv && localEnv.RAZORPAY_KEY_SECRET) ||
    '';

  const rawWebhookSecret =
    (devEnv && devEnv.RAZORPAY_WEBHOOK_SECRET) ||
    process.env.RAZORPAY_WEBHOOK_SECRET ||
    (localEnv && localEnv.RAZORPAY_WEBHOOK_SECRET) ||
    '';

  const cleanKeyId = String(rawKeyId).trim().replace(/^['"]|['"]$/g, '');
  const cleanKeySecret = String(rawKeySecret).trim().replace(/^['"]|['"]$/g, '');
  const cleanWebhookSecret = String(rawWebhookSecret).trim().replace(/^['"]|['"]$/g, '');

  return {
    keyId: cleanKeyId,
    keySecret: cleanKeySecret,
    webhookSecret: cleanWebhookSecret || cleanKeySecret,
    isConfigured: Boolean(cleanKeyId && cleanKeySecret),
    isTestMode: cleanKeyId.startsWith('rzp_test_'),
    isLiveMode: cleanKeyId.startsWith('rzp_live_'),
  };
}

// Lazy initialization of Razorpay SDK to avoid startup crashes if keys are unset
function getRazorpayInstance(): { rzp: any; creds: ReturnType<typeof getRazorpayCredentials> } {
  const creds = getRazorpayCredentials();
  if (!creds.isConfigured) {
    throw new Error(
      'Razorpay payment gateway credentials not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your hosting environment variables.'
    );
  }
  const rzp = new (Razorpay as any)({
    key_id: creds.keyId,
    key_secret: creds.keySecret,
  });
  return { rzp, creds };
}

function getAmountInSubunits(amount: number, currency: string = 'INR'): number {
  const zeroDecimalCurrencies = ['JPY', 'KRW', 'VND', 'CLP', 'PYG'];
  if (zeroDecimalCurrencies.includes(currency.toUpperCase())) {
    return Math.round(amount);
  }
  const threeDecimalCurrencies = ['KWD', 'BHD', 'OMR'];
  if (threeDecimalCurrencies.includes(currency.toUpperCase())) {
    return Math.round(amount * 1000);
  }
  return Math.round(amount * 100);
}

const DATA_DIR = path.join(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

// Ensure data and uploads directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Data files paths
const SETTINGS_FILE = path.join(DATA_DIR, 'discount_settings.json');
const CLAIMS_FILE = path.join(DATA_DIR, 'feedback_claims.json');
const USAGE_FILE = path.join(DATA_DIR, 'used_discounts.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'admin_sessions.json');
const PRICING_FILE = path.join(DATA_DIR, 'pricing_config.json');
const SERVICE_VIDEOS_FILE = path.join(DATA_DIR, 'service_videos.json');
const VIDEO_TESTIMONIALS_FILE = path.join(DATA_DIR, 'video_testimonials.json');
const FOUNDER_FILE = path.join(DATA_DIR, 'founder_profile.json');
const BUSINESS_INFO_FILE = path.join(DATA_DIR, 'business_info.json');
const SOCIAL_LINKS_FILE = path.join(DATA_DIR, 'social_links.json');
const WEBSITE_CONTENT_FILE = path.join(DATA_DIR, 'website_content.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const PROCESSED_WEBHOOKS_FILE = path.join(DATA_DIR, 'processed_webhooks.json');


// --- Helper for Safe JSON Reads/Writes ---
function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error(`Error reading file ${filePath}:`, err);
  }
  return fallback;
}

function writeJsonFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing file ${filePath}:`, err);
  }
}

// --- Session Store ---
interface AdminSession {
  sessionId: string;
  username: string;
  createdAt: string;
  expiresAt: number;
}

function loadSessions(): Record<string, AdminSession> {
  const sessions = readJsonFile<Record<string, AdminSession>>(SESSIONS_FILE, {});
  const now = Date.now();
  // Filter out expired sessions
  const valid: Record<string, AdminSession> = {};
  let cleaned = false;
  for (const [id, s] of Object.entries(sessions)) {
    if (s && s.expiresAt > now) {
      valid[id] = s;
    } else {
      cleaned = true;
    }
  }
  if (cleaned) {
    writeJsonFile(SESSIONS_FILE, valid);
  }
  return valid;
}

function saveSessions(sessions: Record<string, AdminSession>): void {
  writeJsonFile(SESSIONS_FILE, sessions);
}

// --- Timing-Safe String Comparison ---
function timingSafeCompare(inputStr: string, secretStr: string): boolean {
  try {
    const a = Buffer.from(inputStr, 'utf-8');
    const b = Buffer.from(secretStr, 'utf-8');
    if (a.length !== b.length) {
      crypto.timingSafeEqual(a, a);
      return false;
    }
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

// --- Middleware: Enforce Owner/Admin Authorization ---
function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token =
    (req.cookies && req.cookies.admin_session) ||
    (req.headers['authorization'] && req.headers['authorization'].replace(/^Bearer\s+/i, '')) ||
    (req.headers['x-admin-token'] as string);

  if (!token || typeof token !== 'string') {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Owner authentication required.',
    });
  }

  const creds = getAdminCredentials();
  // Validate cryptographic HMAC signature using ADMIN_SESSION_SECRET if present
  const parts = token.split('.');
  if (parts.length === 2) {
    const [tokenRandom, signature] = parts;
    const expectedSignature = crypto
      .createHmac('sha256', creds.sessionSecret)
      .update(tokenRandom)
      .digest('hex');
    if (!timingSafeCompare(signature, expectedSignature)) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized: Invalid session signature.',
      });
    }
  }

  const sessions = loadSessions();
  const session = sessions[token];

  if (!session || session.expiresAt < Date.now()) {
    if (session) {
      delete sessions[token];
      saveSessions(sessions);
    }
    res.clearCookie('admin_session', { path: '/' });
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Session expired or invalid.',
    });
  }

  (req as any).adminSession = session;
  next();
}

// =========================================================================
// DATA MODELS & DEFAULTS
// =========================================================================

interface DiscountSettings {
  id: string;
  enabled: boolean;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number;
  validFrom: string;
  validUntil: string;
  maxUses: number;
  usageCount: number;
  totalUsesCount: number;
  oneUsePerCustomer: boolean;
  eligiblePlans: string[];
  feedbackRequired: boolean;
  createdAt: string;
  updatedAt: string;
  offerTitle?: string;
  offerSubtitle?: string;
  offerDescription?: string;
  offerBenefits?: string[];
  type?: 'percentage' | 'fixed';
  value?: number;
  minimum_order?: number;
  maximum_discount?: number;
  valid_from?: string;
  valid_until?: string;
  max_uses?: number;
  usage_count?: number;
  one_use_per_customer?: boolean;
  feedback_required?: boolean;
  eligible_plans?: string[];
}

interface FeedbackClaim {
  id: string;
  email: string;
  name: string;
  rating: number;
  reviewText: string;
  publicConsent: boolean;
  claimedAt: string;
  code: string;
}

interface UsedRecord {
  email: string;
  code: string;
  planId: string;
  finalPrice: number;
  usedAt: string;
}

const DEFAULT_SETTINGS: DiscountSettings = {
  id: 'discount-primary-config',
  enabled: true,
  code: 'YOUMATTERS20',
  discountType: 'percentage',
  discountValue: 20,
  minOrderValue: 0,
  maxDiscount: 0,
  validFrom: '2025-01-01',
  validUntil: '2027-12-31',
  maxUses: 0,
  usageCount: 0,
  totalUsesCount: 0,
  oneUsePerCustomer: false,
  eligiblePlans: ['all', 'welcome', 'saga', 'pro-max', 'basic-website', 'business-website', 'ecommerce-website'],
  feedbackRequired: false,
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: new Date().toISOString(),
  offerTitle: 'EXECUTIVE PARTNERSHIP ALLOCATION',
  offerSubtitle: 'Automatic allocation discount deducted across all eligible digital flagship tiers.',
  offerDescription: 'Direct senior creative strategist & engineering partner allocation across all 6 plans: Marketing (WELCOME ₹39,999, SAGA ₹49,999, PRO ₹59,999) and Websites (BASIC ₹30,000, BUSINESS ₹45,000, E-COMMERCE ₹60,000).',
  offerBenefits: [
    'Priority Sprint Queue & Guaranteed 48-Hour Onboarding Window',
    'Direct Creative Direction from Founder & Senior Strategists',
    '20% Allocation Discount applicable across all 6 Marketing & Website tiers',
    'Complimentary Brand Architecture & Conversion Funnel Audit'
  ],
};

const DEFAULT_HERO_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4';

const DEFAULT_SERVICE_VIDEOS = [
  {
    id: 'sv-branding',
    serviceId: 'branding',
    serviceNumber: '01',
    serviceTitle: 'BRANDING',
    videoTitle: 'EXECUTIVE OVERVIEW // BRAND IDENTITY & STRATEGY',
    shortDescription: 'Discover how YOUMATTERS builds iconic, unassailable market positioning. We combine deep strategic architecture, distinctive visual identity, precision logo systems, and complete master guidelines to make your brand the category leader.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1600&auto=format&fit=crop',
    duration: '03:15',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['Brand identity', 'Positioning', 'Visual identity', 'Logo systems', 'Brand guidelines', 'Messaging', 'Creative direction'],
    active: true,
    createdAt: 1700000001000,
    isDefault: true,
  },
  {
    id: 'sv-web-dev',
    serviceId: 'web-dev',
    serviceNumber: '02',
    serviceTitle: 'WEBSITE DEVELOPMENT',
    videoTitle: 'ENGINEERING BRIEFING // FULL-STACK DIGITAL EXPERIENCES',
    shortDescription: 'A deep dive into our digital craft. We engineer bespoke, sub-second React platforms with fluid micro-interactions, conversion-optimized user journeys, and uncompromising full-stack performance across all screen viewports.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
    duration: '03:45',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['Premium responsive websites', 'UI/UX', 'Digital experiences', 'Conversion-focused development', 'Full-stack development', 'React'],
    active: true,
    createdAt: 1700000002000,
    isDefault: true,
  },
  {
    id: 'sv-social-media',
    serviceId: 'social-media',
    serviceNumber: '03',
    serviceTitle: 'SOCIAL MEDIA MARKETING',
    videoTitle: 'AUDIENCE ENGINE // STRATEGY & COMMUNITY EXPANSION',
    shortDescription: 'Editorial narrative design and social distribution architecture that commands category mindshare. We build content systems, high-retention video formats, and community-driven brand engagement at scale.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1600&auto=format&fit=crop',
    duration: '02:50',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['Editorial narrative', 'Social distribution', 'High-retention video', 'Community growth', 'Content systems'],
    active: true,
    createdAt: 1700000003000,
    isDefault: true,
  },
  {
    id: 'sv-performance-marketing',
    serviceId: 'performance-marketing',
    serviceNumber: '04',
    serviceTitle: 'PERFORMANCE MARKETING',
    videoTitle: 'CAPITAL EFFICIENCY // PAID ACQUISITION & ATTRIBUTION',
    shortDescription: 'Scientific paid acquisition architecture focused strictly on ROAS and scalable CAC. Rigorous creative testing matrices, algorithmic budget deployment, and deep cross-platform attribution models.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    duration: '04:10',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['Paid acquisition', 'ROAS scaling', 'Algorithmic budgeting', 'Creative testing', 'Attribution models'],
    active: true,
    createdAt: 1700000004000,
    isDefault: true,
  },
  {
    id: 'sv-creative-content',
    serviceId: 'creative-content',
    serviceNumber: '05',
    serviceTitle: 'CREATIVE CONTENT & PRODUCTION',
    videoTitle: 'PRODUCTION STANDARDS // VISUAL STORYTELLING & 3D ASSETS',
    shortDescription: 'High-production visual storytelling, custom 3D spatial assets, dynamic typography, and bespoke sound design that elevate your brand narrative into an unforgettable emotional encounter.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
    duration: '03:30',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['High-production video', '3D spatial assets', 'Visual storytelling', 'Sound design', 'Editorial craft'],
    active: true,
    createdAt: 1700000005000,
    isDefault: true,
  },
  {
    id: 'sv-digital-growth',
    serviceId: 'digital-growth',
    serviceNumber: '06',
    serviceTitle: 'DIGITAL GROWTH ENGINE',
    videoTitle: 'EXPANSION FRAMEWORK // CONVERSION FUNNELS & LTV STRATEGY',
    shortDescription: 'Holistic growth orchestration synthesizing conversion rate optimization (CRO), lifecycle marketing, funnel architecture, and recurring customer monetization systems.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop',
    duration: '03:55',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: ['Full-funnel CRO', 'Customer lifecycle', 'Retention loops', 'LTV expansion', 'Growth architecture'],
    active: true,
    createdAt: 1700000006000,
    isDefault: true,
  },
  {
    id: 'sv-business-systems',
    serviceId: 'business-systems',
    serviceNumber: '07',
    serviceTitle: 'BUSINESS SYSTEMS',
    videoTitle: 'CUSTOMIZED CRM DEVELOPMENT // PVT LTD ENTERPRISE PLATFORM',
    shortDescription: 'Custom CRM systems built for PVT LTD companies to manage employees, customers, leads, operations, workflows and business data from one centralized platform.',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
    duration: '03:40',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Custom CRM architecture',
      'Employee management',
      'Attendance & leave tracking',
      'Customer & lead management',
      'Sales pipeline',
      'Task & project management',
      'Internal workflows',
      'Role-based access',
      'Admin & owner dashboards',
      'Reports & analytics',
      'Business automation',
      'Centralized company data',
    ],
    active: true,
    createdAt: 1700000007000,
    isDefault: true,
  },
];

const DEFAULT_VIDEO_TESTIMONIALS = [
  {
    id: 'vt-1',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: '',
    customerName: 'FOUNDER & CEO',
    companyName: 'AUTONOMOUS LOGISTICS PLATFORM',
    role: 'CHIEF EXECUTIVE OFFICER',
    quote: 'YOUMATTERS TRANSFORMED OUR POSITIONING ENTIRELY. WE STOPPED COMPETING ON PRICE AND COMMENCED CLOSING ENTERPRISE CONTRACTS AT 3X OUR PREVIOUS VALUATION.',
    metric: '3.4X PIPELINE EXPANSION',
    tag: 'ENTERPRISE CONTRACTS',
    active: true,
    createdAt: 1700000000000,
  },
  {
    id: 'vt-2',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: '',
    customerName: 'MANAGING PARTNER',
    companyName: 'GLOBAL EARLY-STAGE FUND',
    role: 'VENTURE PARTNER',
    quote: 'THEIR CREATIVE RIGOR IS UNMATCHED. THE REBRAND AND WEB ARCHITECTURE DELIVERED A VISUAL AUTHORITY THAT IMMEDIATELY RESONATED WITH TIER-1 INSTITUTIONAL INVESTORS.',
    metric: 'SEED ROUND OVERSUBSCRIBED',
    tag: 'INVESTOR AUTHORITY',
    active: true,
    createdAt: 1700000001000,
  },
  {
    id: 'vt-3',
    videoUrl: DEFAULT_HERO_VIDEO,
    poster: '',
    customerName: 'CHIEF COMMERCIAL OFFICER',
    companyName: 'DIRECT CONSUMER COMMERCE',
    role: 'HEAD OF COMMERCIAL STRATEGY',
    quote: 'WE HAD BURNED BUDGET WITH THREE CONVENTIONAL AGENCIES WHO DELIVERED COOKIE-CUTTER ADS. YOUMATTERS BUILT A HIGH-PERFORMANCE ENGINE THAT DROPPED OUR CAC BY 42%.',
    metric: '42% REDUCTION IN CAC',
    tag: 'PERFORMANCE ENGINE',
    active: true,
    createdAt: 1700000002000,
  },
];

const DEFAULT_FOUNDER_PROFILE = {
  name: 'FOUNDER & CREATIVE STRATEGIST',
  role: 'CREATIVE STRATEGIST & PRINCIPAL ARCHITECT',
  bio: 'Leading strategic creative direction, digital brand architecture, and high-conversion engineering at YOUMATTERS.',
  vision: 'AT YOUMATTERS, WE ELIMINATE THE DIVISION BETWEEN LUXURY BRANDING AND HIGH-CONVERSION ENGINEERING. EVERY PIXEL, EVERY HEADLINE, AND EVERY PERFORMANCE FUNNEL IS BUILT TO MAKE YOUR BUSINESS DOMINANT.',
  photo: '',
  objectPosition: 'center',
  zoomLevel: 1.0,
  updatedAt: new Date().toISOString(),
};

const DEFAULT_BUSINESS_INFO = {
  companyName: 'YOUMATTERS',
  tagline: 'WHERE LUXURY MEETS PERFORMANCE',
  email: 'contact@youmatters.agency',
  phone: '+91 98765 43210',
  address: 'Executive Flagship Studio, Bandra Kurla Complex (BKC), Mumbai, India',
  operatingHours: 'Monday - Friday: 09:00 - 19:00 IST / Priority 24/7 Sprint Support',
  bookingUrl: 'https://cal.com/youmatters/consultation',
  whatsapp: '+919876543210',
  updatedAt: new Date().toISOString(),
};

const DEFAULT_SOCIAL_CONFIG = {
  instagram: {
    name: 'Instagram',
    handle: '@youmatters.agency',
    url: 'https://instagram.com/youmatters.agency',
    ariaLabel: 'Instagram',
  },
  facebook: {
    name: 'Facebook',
    handle: 'youmattersagency',
    url: 'https://facebook.com/youmattersagency',
    ariaLabel: 'Facebook',
  },
  linkedin: {
    name: 'LinkedIn',
    handle: 'youmatters-agency',
    url: 'https://linkedin.com/company/youmatters-agency',
    ariaLabel: 'LinkedIn',
  },
  updatedAt: new Date().toISOString(),
};

const DEFAULT_PRICING_OVERRIDES: Record<string, any> = {};

const DEFAULT_WEBSITE_CONTENT = {
  announcementTicker: 'YOUMATTERS // EXECUTIVE PARTNERSHIP ALLOCATION NOW ACTIVE // Q1-Q2 FLAGSHIP SPOTS AVAILABLE',
  heroHeadline: 'WHERE LUXURY MEETS PERFORMANCE',
  heroSubheadline: 'Bespoke creative direction, sub-second web architecture, and algorithmic performance marketing for industry-defining market leaders.',
  updatedAt: new Date().toISOString(),
};

// --- Initialization and Cache Loaders ---
function loadSettings(): DiscountSettings {
  const existing = readJsonFile<DiscountSettings>(SETTINGS_FILE, DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS, ...existing };
}

function saveSettings(settings: DiscountSettings): void {
  writeJsonFile(SETTINGS_FILE, settings);
}

function loadClaims(): FeedbackClaim[] {
  return readJsonFile<FeedbackClaim[]>(CLAIMS_FILE, []);
}

function saveClaims(claims: FeedbackClaim[]): void {
  writeJsonFile(CLAIMS_FILE, claims);
}

function loadUsage(): UsedRecord[] {
  return readJsonFile<UsedRecord[]>(USAGE_FILE, []);
}

function saveUsage(usage: UsedRecord[]): void {
  writeJsonFile(USAGE_FILE, usage);
}

function loadServiceVideos() {
  const videos = readJsonFile(SERVICE_VIDEOS_FILE, DEFAULT_SERVICE_VIDEOS);
  if (!videos || !videos.length) {
    writeJsonFile(SERVICE_VIDEOS_FILE, DEFAULT_SERVICE_VIDEOS);
    return DEFAULT_SERVICE_VIDEOS;
  }
  return videos;
}

function loadVideoTestimonials() {
  const items = readJsonFile(VIDEO_TESTIMONIALS_FILE, DEFAULT_VIDEO_TESTIMONIALS);
  if (!items || !items.length) {
    writeJsonFile(VIDEO_TESTIMONIALS_FILE, DEFAULT_VIDEO_TESTIMONIALS);
    return DEFAULT_VIDEO_TESTIMONIALS;
  }
  return items;
}

function loadFounderProfile() {
  const existing = readJsonFile(FOUNDER_FILE, DEFAULT_FOUNDER_PROFILE);
  return { ...DEFAULT_FOUNDER_PROFILE, ...existing };
}

function loadBusinessInfo() {
  const existing = readJsonFile(BUSINESS_INFO_FILE, DEFAULT_BUSINESS_INFO);
  return { ...DEFAULT_BUSINESS_INFO, ...existing };
}

function loadSocialLinks() {
  const existing = readJsonFile(SOCIAL_LINKS_FILE, DEFAULT_SOCIAL_CONFIG);
  return { ...DEFAULT_SOCIAL_CONFIG, ...existing };
}

function loadPricingOverrides() {
  return readJsonFile(PRICING_FILE, DEFAULT_PRICING_OVERRIDES);
}

function loadWebsiteContent() {
  const existing = readJsonFile(WEBSITE_CONTENT_FILE, DEFAULT_WEBSITE_CONTENT);
  return { ...DEFAULT_WEBSITE_CONTENT, ...existing };
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  planId: string;
  planName: string;
  countryCode: string;
  currency: string;
  currencySymbol: string;
  basePrice: number;
  discountCode?: string;
  discountAmount: number;
  finalPrice: number;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    company?: string;
    billingAddress?: string;
    city?: string;
    stateRegion?: string;
    postalCode?: string;
    projectDetails?: string;
  };
  status: 'CREATED' | 'PAYMENT_PENDING' | 'PAID' | 'FAILED' | 'CANCELLED';
  paymentMethod?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  failureReason?: string;
}

function loadOrders(): OrderItem[] {
  return readJsonFile<OrderItem[]>(ORDERS_FILE, []);
}

function saveOrders(orders: OrderItem[]): void {
  writeJsonFile(ORDERS_FILE, orders);
}

function loadProcessedWebhooks(): string[] {
  return readJsonFile<string[]>(PROCESSED_WEBHOOKS_FILE, []);
}

function saveProcessedWebhooks(events: string[]): void {
  writeJsonFile(PROCESSED_WEBHOOKS_FILE, events);
}

// Ensure seed files exist on disk
if (!fs.existsSync(SETTINGS_FILE)) writeJsonFile(SETTINGS_FILE, DEFAULT_SETTINGS);
if (!fs.existsSync(SERVICE_VIDEOS_FILE)) writeJsonFile(SERVICE_VIDEOS_FILE, DEFAULT_SERVICE_VIDEOS);
if (!fs.existsSync(VIDEO_TESTIMONIALS_FILE)) writeJsonFile(VIDEO_TESTIMONIALS_FILE, DEFAULT_VIDEO_TESTIMONIALS);
if (!fs.existsSync(FOUNDER_FILE)) writeJsonFile(FOUNDER_FILE, DEFAULT_FOUNDER_PROFILE);
if (!fs.existsSync(BUSINESS_INFO_FILE)) writeJsonFile(BUSINESS_INFO_FILE, DEFAULT_BUSINESS_INFO);
if (!fs.existsSync(SOCIAL_LINKS_FILE)) writeJsonFile(SOCIAL_LINKS_FILE, DEFAULT_SOCIAL_CONFIG);
if (!fs.existsSync(PRICING_FILE)) writeJsonFile(PRICING_FILE, DEFAULT_PRICING_OVERRIDES);
if (!fs.existsSync(WEBSITE_CONTENT_FILE)) writeJsonFile(WEBSITE_CONTENT_FILE, DEFAULT_WEBSITE_CONTENT);
if (!fs.existsSync(ORDERS_FILE)) writeJsonFile(ORDERS_FILE, []);
if (!fs.existsSync(PROCESSED_WEBHOOKS_FILE)) writeJsonFile(PROCESSED_WEBHOOKS_FILE, []);

function formatCurrency(amount: number, symbol: string = '₹'): string {
  const rounded = Math.round(amount * 100) / 100;
  const isWhole = Number.isInteger(rounded);
  const formatted = rounded.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

// Reusable internal discount recorder
function recordDiscountUsageInternal(code: string, email: string, planId: string, finalPrice: number) {
  const currentSettings = loadSettings();
  const currentUsage = loadUsage();
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanCode = (code || '').trim().toUpperCase();

  if (cleanEmail) {
    const alreadyRecorded = currentUsage.some(
      (u) =>
        u.email.toLowerCase() === cleanEmail &&
        u.code === cleanCode &&
        Date.now() - new Date(u.usedAt).getTime() < 60000
    );
    if (!alreadyRecorded) {
      currentUsage.push({
        email: cleanEmail,
        code: cleanCode || currentSettings.code,
        planId: planId || '',
        finalPrice: Number(finalPrice) || 0,
        usedAt: new Date().toISOString(),
      });
      saveUsage(currentUsage);
    }
  }

  const currentUses = (currentSettings.usageCount || currentSettings.totalUsesCount || 0) + 1;
  currentSettings.usageCount = currentUses;
  currentSettings.totalUsesCount = currentUses;
  currentSettings.updatedAt = new Date().toISOString();
  saveSettings(currentSettings);
}

interface CalculatedOrderPricing {
  valid: boolean;
  error?: string;
  planId: string;
  planName: string;
  countryCode: string;
  currency: string;
  currencySymbol: string;
  basePrice: number;
  discountCode?: string;
  discountAmount: number;
  finalPrice: number;
  appliedLabel?: string;
}

// Canonical, server-authoritative pricing and discount engine
function calculateServerOrderPricing(params: {
  planId: string;
  countryCode?: string;
  promoCode?: string;
  email?: string;
}): CalculatedOrderPricing {
  const countryCode = (params.countryCode || 'IN').toUpperCase();
  const countryConfig = COUNTRIES_PRICING[countryCode] || COUNTRIES_PRICING[DEFAULT_COUNTRY];
  const planInfo = getPlanDetailsById(params.planId, countryCode);

  if (!planInfo) {
    return {
      valid: false,
      error: 'Invalid plan selected.',
      planId: params.planId,
      planName: 'Unknown Plan',
      countryCode,
      currency: countryConfig.currency,
      currencySymbol: countryConfig.symbol,
      basePrice: 0,
      discountAmount: 0,
      finalPrice: 0,
    };
  }

  const basePrice = planInfo.rawPrice;
  const currentSettings = loadSettings();
  const currentClaims = loadClaims();
  const currentUsage = loadUsage();
  const cleanCode = (params.promoCode || '').trim().toUpperCase();
  const cleanEmail = (params.email || '').trim().toLowerCase();

  let discountAmount = 0;
  let appliedLabel = '';
  let finalPrice = basePrice;
  let activeDiscountCode = '';

  // Check if promo code provided matches or direct active offer applies
  const codeMatches = cleanCode && cleanCode === currentSettings.code.toUpperCase();
  const isDirectOffer = !cleanCode && currentSettings.enabled;

  if ((codeMatches || isDirectOffer) && currentSettings.enabled) {
    const now = new Date().toISOString().slice(0, 10);
    const dateValid =
      (!currentSettings.validUntil || now <= currentSettings.validUntil) &&
      (!currentSettings.validFrom || now >= currentSettings.validFrom);

    const normalizedPlan = (planInfo.id || '').toLowerCase();
    const planIsEligible =
      currentSettings.eligiblePlans.includes('all') ||
      currentSettings.eligiblePlans.includes(normalizedPlan) ||
      (normalizedPlan === 'pro' && currentSettings.eligiblePlans.includes('pro-max')) ||
      (normalizedPlan === 'promax' && currentSettings.eligiblePlans.includes('pro-max'));

    const minOrderMet = currentSettings.minOrderValue <= 0 || basePrice >= currentSettings.minOrderValue;
    const currentTotalUses = currentSettings.usageCount || currentSettings.totalUsesCount || 0;
    const maxUsesNotReached = currentSettings.maxUses <= 0 || currentTotalUses < currentSettings.maxUses;

    let feedbackMet = true;
    if (currentSettings.feedbackRequired) {
      if (cleanEmail) {
        feedbackMet = currentClaims.some((c) => c.email.toLowerCase() === cleanEmail);
      } else {
        feedbackMet = false;
      }
    }

    let oneUseMet = true;
    if (currentSettings.oneUsePerCustomer && cleanEmail) {
      const alreadyUsed = currentUsage.some(
        (u) => u.email.toLowerCase() === cleanEmail && u.code === currentSettings.code
      );
      if (alreadyUsed) oneUseMet = false;
    }

    if (dateValid && planIsEligible && minOrderMet && maxUsesNotReached && feedbackMet && oneUseMet) {
      activeDiscountCode = currentSettings.code;
      if (currentSettings.discountType === 'percentage') {
        appliedLabel = `Discount (${currentSettings.discountValue}%)`;
        discountAmount = (basePrice * currentSettings.discountValue) / 100;
        if (currentSettings.maxDiscount > 0) {
          discountAmount = Math.min(discountAmount, currentSettings.maxDiscount);
        }
      } else {
        appliedLabel = 'Discount';
        discountAmount = Math.min(basePrice, currentSettings.discountValue);
      }
      discountAmount = Math.round(discountAmount * 100) / 100;
      finalPrice = Math.max(0, Math.round((basePrice - discountAmount) * 100) / 100);
    }
  }

  const planNames: Record<string, string> = {
    welcome: 'Welcome Plan',
    saga: 'Saga Plan',
    'pro-max': 'Pro Max Plan',
    'basic-website': 'Basic Website',
    'business-website': 'Business Website',
    'ecommerce-website': 'E-Commerce Website',
  };
  const planName = planNames[planInfo.id] || planInfo.id.toUpperCase();

  return {
    valid: true,
    planId: planInfo.id,
    planName,
    countryCode,
    currency: countryConfig.currency,
    currencySymbol: countryConfig.symbol,
    basePrice,
    discountCode: activeDiscountCode || undefined,
    discountAmount,
    finalPrice,
    appliedLabel,
  };
}

// =========================================================================
// EXPRESS APPLICATION SERVER
// =========================================================================

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(cookieParser());
  app.use(
    express.json({
      limit: '25mb',
      verify: (req: any, _res, buf) => {
        req.rawBody = buf;
      },
    })
  );
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));


  // Serve persistent uploaded media statically
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'YOUMATTERS Engine',
      timestamp: new Date().toISOString(),
    });
  });

  // =========================================================================
  // 1. AUTHENTICATION ENDPOINTS (/api/admin/...)
  // =========================================================================

  // GET /api/admin/auth-status (Diagnostic verification confirming server env vars are active without exposing values)
  app.get('/api/admin/auth-status', (req, res) => {
    const creds = getAdminCredentials();
    res.json({
      configured: creds.isEnvConfigured,
      usernameConfigured: Boolean(creds.username),
      usernameLength: creds.username.length,
      passwordConfigured: Boolean(creds.password),
      passwordLength: creds.password.length,
      sessionSecretConfigured: Boolean(creds.sessionSecret && creds.sessionSecret !== 'youmatters-secure-auth-secret-key-2026'),
      sessionSecretLength: creds.sessionSecret.length,
      source: creds.source,
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  // POST /api/admin/login
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: 'Username and password are required.',
      });
    }

    const creds = getAdminCredentials();

    if (!creds.isEnvConfigured || !creds.username || !creds.password) {
      return setTimeout(() => {
        res.status(503).json({
          success: false,
          error: 'Server authentication unconfigured: Please configure ADMIN_USERNAME and ADMIN_PASSWORD in your hosting environment variables.',
        });
      }, 300);
    }

    const rawUser = String(username);
    const trimmedUser = rawUser.trim();
    const rawPass = String(password);

    // Case-insensitive check and exact check for username against current server env var
    const isUserValid =
      timingSafeCompare(trimmedUser.toLowerCase(), creds.username.toLowerCase()) ||
      timingSafeCompare(trimmedUser, creds.username);

    // Timing-safe password check against current server-side environment variable
    // Also accepts trimmed password to prevent whitespace/paste issues
    const isPasswordValid =
      timingSafeCompare(rawPass, creds.password) ||
      (creds.password.trim().length > 0 && timingSafeCompare(rawPass.trim(), creds.password.trim()));

    if (!isUserValid || !isPasswordValid) {
      // Artificial slight delay to prevent timing brute-force attacks
      return setTimeout(() => {
        res.status(401).json({
          success: false,
          error: 'Invalid owner credentials.',
        });
      }, 300);
    }

    // Generate cryptographically secure random session token signed with ADMIN_SESSION_SECRET
    const tokenRandom = crypto.randomBytes(32).toString('hex');
    const signature = crypto
      .createHmac('sha256', creds.sessionSecret)
      .update(tokenRandom)
      .digest('hex');
    const sessionId = `${tokenRandom}.${signature}`;
    const now = Date.now();
    const expiresAt = now + 24 * 60 * 60 * 1000; // 24 hours

    const sessions = loadSessions();
    sessions[sessionId] = {
      sessionId,
      username: creds.username,
      createdAt: new Date().toISOString(),
      expiresAt,
    };
    saveSessions(sessions);

    // Set secure HttpOnly cookie with sameSite: none for iframe compatibility in preview
    res.cookie('admin_session', sessionId, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 24 * 60 * 60 * 1000,
      path: '/',
    });

    return res.json({
      success: true,
      message: 'Owner authenticated successfully.',
      token: sessionId, // Returned for client fallback header if needed
      user: {
        username: creds.username,
        role: 'OWNER',
      },
      expiresAt,
    });
  });

  // GET /api/admin/session (Check current session validity)
  app.get('/api/admin/session', (req, res) => {
    const token =
      (req.cookies && req.cookies.admin_session) ||
      (req.headers['authorization'] && req.headers['authorization'].replace(/^Bearer\s+/i, '')) ||
      (req.headers['x-admin-token'] as string);

    if (!token || typeof token !== 'string') {
      return res.json({ authenticated: false });
    }

    const sessions = loadSessions();
    const session = sessions[token];

    if (!session || session.expiresAt < Date.now()) {
      if (session) {
        delete sessions[token];
        saveSessions(sessions);
      }
      res.clearCookie('admin_session', { path: '/' });
      return res.json({ authenticated: false });
    }

    return res.json({
      authenticated: true,
      user: {
        username: session.username,
        role: 'OWNER',
      },
      expiresAt: session.expiresAt,
    });
  });

  // POST /api/admin/logout
  app.post('/api/admin/logout', (req, res) => {
    const token =
      (req.cookies && req.cookies.admin_session) ||
      (req.headers['authorization'] && req.headers['authorization'].replace(/^Bearer\s+/i, '')) ||
      (req.headers['x-admin-token'] as string);

    if (token) {
      const sessions = loadSessions();
      if (sessions[token]) {
        delete sessions[token];
        saveSessions(sessions);
      }
    }

    res.clearCookie('admin_session', { path: '/' });
    return res.json({ success: true, message: 'Logged out successfully.' });
  });

  // =========================================================================
  // 2. PUBLIC READ-ONLY CONTENT APIS (/api/content/...)
  // Separates public read access from owner write access.
  // =========================================================================

  // GET /api/content/all (Fast aggregated payload for client initial mount)
  app.get('/api/content/all', (req, res) => {
    res.json({
      discounts: loadSettings(),
      pricing: loadPricingOverrides(),
      serviceVideos: loadServiceVideos(),
      videoTestimonials: loadVideoTestimonials(),
      founder: loadFounderProfile(),
      businessInfo: loadBusinessInfo(),
      socialLinks: loadSocialLinks(),
      websiteContent: loadWebsiteContent(),
    });
  });

  app.get('/api/content/pricing', (req, res) => {
    res.json({ pricing: loadPricingOverrides() });
  });

  app.get('/api/content/service-videos', (req, res) => {
    res.json({ videos: loadServiceVideos() });
  });

  app.get('/api/content/video-testimonials', (req, res) => {
    res.json({ testimonials: loadVideoTestimonials() });
  });

  app.get('/api/content/founder', (req, res) => {
    res.json({ founder: loadFounderProfile() });
  });

  app.get('/api/content/business-info', (req, res) => {
    res.json({ businessInfo: loadBusinessInfo() });
  });

  app.get('/api/content/social-links', (req, res) => {
    res.json({ socials: loadSocialLinks() });
  });

  app.get('/api/content/website-content', (req, res) => {
    res.json({ content: loadWebsiteContent() });
  });

  // GET /api/discounts/config (Public read-only discount parameters for checkout/counters)
  app.get('/api/discounts/config', (req, res) => {
    const currentSettings = loadSettings();
    const currentClaims = loadClaims();
    res.json({
      config: currentSettings,
      stats: {
        totalUses: currentSettings.usageCount || currentSettings.totalUsesCount || 0,
        totalFeedbackClaims: currentClaims.length,
      },
    });
  });

  // POST /api/discounts/validate (Public checkout calculation)
  app.post('/api/discounts/validate', (req, res) => {
    const currentSettings = loadSettings();
    const currentClaims = loadClaims();
    const currentUsage = loadUsage();

    const { code, planId, rawPrice, email, currencySymbol, isDirectOffer } = req.body || {};
    const symbol = currencySymbol || '₹';
    const cleanCode = (code || '').trim().toUpperCase();
    const cleanEmail = (email || '').trim().toLowerCase();
    const price = Number(rawPrice) || 0;

    // Code match
    if (!isDirectOffer) {
      if (!cleanCode || cleanCode !== currentSettings.code.toUpperCase()) {
        return res.status(400).json({ valid: false, error: 'INVALID DISCOUNT CODE' });
      }
    }

    // Enabled check
    if (!currentSettings.enabled) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT IS CURRENTLY DISABLED' });
    }

    // Date validity check
    const now = new Date().toISOString().slice(0, 10);
    if (currentSettings.validUntil && now > currentSettings.validUntil) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT HAS EXPIRED' });
    }
    if (currentSettings.validFrom && now < currentSettings.validFrom) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT NOT YET ACTIVE' });
    }

    // Plan eligibility check
    const normalizedPlan = (planId || '').toLowerCase();
    const planIsEligible =
      currentSettings.eligiblePlans.includes('all') ||
      currentSettings.eligiblePlans.includes(normalizedPlan) ||
      (normalizedPlan === 'pro' && currentSettings.eligiblePlans.includes('pro-max')) ||
      (normalizedPlan === 'promax' && currentSettings.eligiblePlans.includes('pro-max'));

    if (!planIsEligible) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT NOT ELIGIBLE FOR THIS PLAN' });
    }

    // Minimum order value check
    if (currentSettings.minOrderValue > 0 && price < currentSettings.minOrderValue) {
      return res.status(400).json({
        valid: false,
        error: `MINIMUM ORDER VALUE OF ${formatCurrency(currentSettings.minOrderValue, symbol)} NOT MET`,
      });
    }

    // Max uses check
    const currentTotalUses = currentSettings.usageCount || currentSettings.totalUsesCount || 0;
    if (currentSettings.maxUses > 0 && currentTotalUses >= currentSettings.maxUses) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT USAGE LIMIT REACHED' });
    }

    // Feedback requirement check
    if (currentSettings.feedbackRequired) {
      if (cleanEmail) {
        const hasClaimed = currentClaims.some((c) => c.email.toLowerCase() === cleanEmail);
        if (!hasClaimed) {
          return res.status(400).json({
            valid: false,
            error: 'FEEDBACK REQUIRED TO CLAIM THIS OFFER',
          });
        }
      } else {
        return res.status(400).json({
          valid: false,
          error: 'FEEDBACK REQUIRED TO CLAIM THIS OFFER',
        });
      }
    }

    // One use per customer check
    if (currentSettings.oneUsePerCustomer && cleanEmail) {
      const alreadyUsed = currentUsage.some(
        (u) => u.email.toLowerCase() === cleanEmail && u.code === currentSettings.code
      );
      if (alreadyUsed) {
        return res.status(400).json({ valid: false, error: 'DISCOUNT ALREADY USED BY THIS CUSTOMER' });
      }
    }

    // Calculate discount amount
    let discountAmount = 0;
    let appliedLabel = 'DISCOUNT';

    if (currentSettings.discountType === 'percentage') {
      appliedLabel = `Discount (${currentSettings.discountValue}%)`;
      discountAmount = (price * currentSettings.discountValue) / 100;
      if (currentSettings.maxDiscount > 0) {
        discountAmount = Math.min(discountAmount, currentSettings.maxDiscount);
      }
    } else {
      appliedLabel = 'Discount';
      discountAmount = Math.min(price, currentSettings.discountValue);
    }

    discountAmount = Math.round(discountAmount * 100) / 100;
    const finalPrice = Math.max(0, Math.round((price - discountAmount) * 100) / 100);

    return res.json({
      valid: true,
      code: currentSettings.code,
      discountType: currentSettings.discountType,
      discountValue: currentSettings.discountValue,
      discountAmount,
      finalPrice,
      originalPrice: price,
      appliedLabel,
      formattedOriginal: formatCurrency(price, symbol),
      formattedDiscount: formatCurrency(discountAmount, symbol),
      formattedFinal: formatCurrency(finalPrice, symbol),
    });
  });

  // POST /api/discounts/claim-feedback (Public customer review submission)
  app.post('/api/discounts/claim-feedback', (req, res) => {
    const currentSettings = loadSettings();
    const currentClaims = loadClaims();
    const { email, name, rating, reviewText, publicConsent } = req.body || {};
    const cleanEmail = (email || '').trim().toLowerCase();

    if (cleanEmail && currentSettings.oneUsePerCustomer) {
      const alreadyClaimed = currentClaims.some(
        (c) => c.email.toLowerCase() === cleanEmail && c.code === currentSettings.code
      );
      if (alreadyClaimed) {
        return res.json({
          success: true,
          discountCode: currentSettings.code,
          alreadyClaimed: true,
          message: 'You have already claimed this feedback reward. Your code is ready to use.',
        });
      }
    }

    const newClaim: FeedbackClaim = {
      id: `claim-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      email: cleanEmail,
      name: (name || 'Customer').trim(),
      rating: Number(rating) || 5,
      reviewText: (reviewText || '').trim(),
      publicConsent: Boolean(publicConsent),
      claimedAt: new Date().toISOString(),
      code: currentSettings.code,
    };

    currentClaims.push(newClaim);
    saveClaims(currentClaims);

    res.json({
      success: true,
      discountCode: currentSettings.code,
      alreadyClaimed: false,
      message: 'Feedback received successfully. Discount code activated.',
    });
  });

  // POST /api/discounts/record-usage (Public checkout completion)
  app.post('/api/discounts/record-usage', (req, res) => {
    const currentSettings = loadSettings();
    const currentUsage = loadUsage();
    const { code, email, planId, finalPrice } = req.body || {};
    const cleanEmail = (email || '').trim().toLowerCase();

    if (cleanEmail) {
      currentUsage.push({
        email: cleanEmail,
        code: (code || currentSettings.code).trim().toUpperCase(),
        planId: planId || '',
        finalPrice: Number(finalPrice) || 0,
        usedAt: new Date().toISOString(),
      });
      saveUsage(currentUsage);
    }

    const currentUses = (currentSettings.usageCount || currentSettings.totalUsesCount || 0) + 1;
    currentSettings.usageCount = currentUses;
    currentSettings.totalUsesCount = currentUses;
    currentSettings.updatedAt = new Date().toISOString();
    saveSettings(currentSettings);

    res.json({ success: true, totalUses: currentUses, usageCount: currentUses });
  });

  // =========================================================================
  // 2.5 RAZORPAY PAYMENT GATEWAY & SECURE ORDER APIS
  // =========================================================================

  // GET /api/razorpay/config-status (Public status of payment gateway integration)
  app.get('/api/razorpay/config-status', (req, res) => {
    const creds = getRazorpayCredentials();
    const host = req.get('host') || 'youmatterss.com';
    const protocol = req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
    const webhookUrl = `${protocol}://${host}/api/razorpay/webhook`;

    res.json({
      configured: creds.isConfigured,
      keyId: creds.isConfigured ? creds.keyId : null,
      mode: creds.isLiveMode ? 'live' : creds.isTestMode ? 'test' : 'unconfigured',
      webhookConfigured: Boolean(creds.webhookSecret),
      webhookUrl,
      recommendedEvents: ['payment.captured', 'payment.failed', 'order.paid'],
    });
  });

  // POST /api/razorpay/create-order (Secure server-side order creation)
  app.post('/api/razorpay/create-order', async (req, res) => {
    try {
      const { planId, countryCode, promoCode, customer } = req.body || {};

      if (!planId) {
        return res.status(400).json({ success: false, error: 'Plan ID is required.' });
      }

      if (!customer || !customer.fullName || !customer.email || !customer.phone) {
        return res.status(400).json({
          success: false,
          error: 'Customer name, email address, and phone number are required.',
        });
      }

      const creds = getRazorpayCredentials();
      if (!creds.isConfigured) {
        return res.status(503).json({
          success: false,
          error:
            'Razorpay payment gateway is not configured on this server. Please ensure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are configured in the hosting environment.',
        });
      }

      const { rzp } = getRazorpayInstance();

      // Server-side authoritative price calculation — NEVER trust frontend amount
      const calculated = calculateServerOrderPricing({
        planId,
        countryCode,
        promoCode,
        email: customer.email,
      });

      if (!calculated.valid) {
        return res.status(400).json({
          success: false,
          error: calculated.error || 'Selected plan pricing could not be validated.',
        });
      }

      const amountInSubunits = getAmountInSubunits(calculated.finalPrice, calculated.currency);
      if (amountInSubunits <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Calculated order amount must be greater than zero.',
        });
      }

      const orders = loadOrders();
      const internalId = `ord_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
      const orderNumber = `YM-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

      // Razorpay receipt max 40 chars
      const receiptId = orderNumber.slice(0, 40);

      const rzpOrder: any = await rzp.orders.create({
        amount: amountInSubunits,
        currency: calculated.currency,
        receipt: receiptId,
        notes: {
          internalOrderId: internalId,
          orderNumber,
          planId: calculated.planId,
          customerName: String(customer.fullName).slice(0, 50),
          customerEmail: String(customer.email).slice(0, 50),
          customerPhone: String(customer.phone).slice(0, 30),
          discountCode: calculated.discountCode || 'NONE',
        },
      });

      const newOrder: OrderItem = {
        id: internalId,
        orderNumber,
        planId: calculated.planId,
        planName: calculated.planName,
        countryCode: calculated.countryCode,
        currency: calculated.currency,
        currencySymbol: calculated.currencySymbol,
        basePrice: calculated.basePrice,
        discountCode: calculated.discountCode,
        discountAmount: calculated.discountAmount,
        finalPrice: calculated.finalPrice,
        customer: {
          fullName: String(customer.fullName).trim(),
          email: String(customer.email).trim().toLowerCase(),
          phone: String(customer.phone).trim(),
          company: customer.company ? String(customer.company).trim() : undefined,
          billingAddress: customer.billingAddress ? String(customer.billingAddress).trim() : undefined,
          city: customer.city ? String(customer.city).trim() : undefined,
          stateRegion: customer.stateRegion ? String(customer.stateRegion).trim() : undefined,
          postalCode: customer.postalCode ? String(customer.postalCode).trim() : undefined,
          projectDetails: customer.projectDetails ? String(customer.projectDetails).trim() : undefined,
        },
        status: 'PAYMENT_PENDING',
        razorpayOrderId: rzpOrder.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      orders.push(newOrder);
      saveOrders(orders);

      return res.json({
        success: true,
        keyId: creds.keyId,
        orderId: rzpOrder.id,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        internalOrderId: newOrder.id,
        orderNumber: newOrder.orderNumber,
        planName: newOrder.planName,
        basePrice: newOrder.basePrice,
        finalPrice: newOrder.finalPrice,
        discountAmount: newOrder.discountAmount,
        currencySymbol: newOrder.currencySymbol,
        customer: {
          fullName: newOrder.customer.fullName,
          email: newOrder.customer.email,
          phone: newOrder.customer.phone,
        },
      });
    } catch (err: any) {
      console.error('[Create Razorpay Order Error]:', err);
      const msg = err?.error?.description || err?.message || 'Failed to initialize payment gateway order.';
      return res.status(500).json({ success: false, error: msg });
    }
  });

  // POST /api/razorpay/verify-payment (Server-side HMAC verification and state transition)
  app.post('/api/razorpay/verify-payment', async (req, res) => {
    try {
      const { internalOrderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};

      if (!internalOrderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({
          success: false,
          error: 'Missing required payment verification parameters.',
        });
      }

      const creds = getRazorpayCredentials();
      if (!creds.isConfigured) {
        return res.status(503).json({
          success: false,
          error: 'Razorpay payment gateway credentials not configured on server.',
        });
      }

      const orders = loadOrders();
      const order = orders.find((o) => o.id === internalOrderId || o.razorpayOrderId === razorpay_order_id);

      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Order record not found.',
        });
      }

      // Idempotency: if already marked PAID, return success immediately
      if (order.status === 'PAID') {
        return res.json({
          success: true,
          alreadyPaid: true,
          orderNumber: order.orderNumber,
          transactionId: order.razorpayPaymentId || razorpay_payment_id,
          order,
        });
      }

      // 1. Verify HMAC SHA256 signature server-side
      const expectedSignature = crypto
        .createHmac('sha256', creds.keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (expectedSignature !== razorpay_signature) {
        order.status = 'FAILED';
        order.failureReason = 'Cryptographic signature mismatch';
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
        return res.status(400).json({
          success: false,
          error: 'Payment signature mismatch. Transaction not authorized.',
        });
      }

      // 2. Fetch payment entity from Razorpay to verify amount, currency, and capture status
      const { rzp } = getRazorpayInstance();
      let payment: any = null;
      try {
        payment = await rzp.payments.fetch(razorpay_payment_id);
      } catch (fetchErr: any) {
        console.error('[Razorpay Fetch Payment Error]:', fetchErr);
      }

      if (!payment) {
        order.status = 'FAILED';
        order.failureReason = 'Payment record not found on Razorpay';
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
        return res.status(400).json({
          success: false,
          error: 'Payment could not be verified with gateway.',
        });
      }

      // Verify payment order ID
      if (payment.order_id && payment.order_id !== razorpay_order_id) {
        order.status = 'FAILED';
        order.failureReason = 'Payment order ID mismatch';
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
        return res.status(400).json({
          success: false,
          error: 'Payment order ID mismatch.',
        });
      }

      // Verify amount in subunits
      const expectedSubunits = getAmountInSubunits(order.finalPrice, order.currency);
      if (payment.amount && payment.amount < expectedSubunits) {
        order.status = 'FAILED';
        order.failureReason = `Amount paid (${payment.amount}) is less than expected (${expectedSubunits})`;
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
        return res.status(400).json({
          success: false,
          error: 'Amount paid does not match order total.',
        });
      }

      // Verify status: captured or authorized
      if (payment.status === 'authorized') {
        try {
          await rzp.payments.capture(razorpay_payment_id, payment.amount, payment.currency);
        } catch (captureErr) {
          console.warn('[Razorpay Capture Notice]:', captureErr);
        }
      } else if (payment.status !== 'captured') {
        order.status = 'FAILED';
        order.failureReason = `Gateway status is ${payment.status}`;
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
        return res.status(400).json({
          success: false,
          error: `Payment is not completed. Gateway status: ${payment.status}`,
        });
      }

      // Authoritative State Transition: Mark order as PAID
      order.status = 'PAID';
      order.razorpayPaymentId = razorpay_payment_id;
      order.razorpaySignature = razorpay_signature;
      order.paidAt = new Date().toISOString();
      order.updatedAt = new Date().toISOString();
      order.paymentMethod = payment.method || 'razorpay';
      saveOrders(orders);

      // Record discount usage if applied
      if (order.discountCode) {
        recordDiscountUsageInternal(
          order.discountCode,
          order.customer.email,
          order.planId,
          order.finalPrice
        );
      }

      console.log(
        `[Order Confirmed] Order ${order.orderNumber} successfully marked PAID. Total: ${order.currencySymbol}${order.finalPrice}`
      );

      return res.json({
        success: true,
        orderNumber: order.orderNumber,
        transactionId: razorpay_payment_id,
        order,
      });
    } catch (err: any) {
      console.error('[Verify Payment Exception]:', err);
      return res.status(500).json({
        success: false,
        error: 'Error verifying payment. Please contact support.',
      });
    }
  });

  // POST /api/razorpay/cancel-order (Customer dismissed checkout popup)
  app.post('/api/razorpay/cancel-order', (req, res) => {
    const { orderId } = req.body || {};
    if (orderId) {
      const orders = loadOrders();
      const order = orders.find((o) => o.id === orderId || o.razorpayOrderId === orderId);
      if (order && order.status === 'PAYMENT_PENDING') {
        order.status = 'CANCELLED';
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
      }
    }
    return res.json({ success: true });
  });

  // POST /api/razorpay/payment-failed (Payment failure callback)
  app.post('/api/razorpay/payment-failed', (req, res) => {
    const { internalOrderId, error } = req.body || {};
    if (internalOrderId) {
      const orders = loadOrders();
      const order = orders.find((o) => o.id === internalOrderId || o.razorpayOrderId === internalOrderId);
      if (order && order.status !== 'PAID') {
        order.status = 'FAILED';
        order.failureReason = error?.description || error?.reason || 'Payment failed';
        order.updatedAt = new Date().toISOString();
        saveOrders(orders);
      }
    }
    return res.json({ success: true });
  });

  // POST /api/razorpay/webhook (Secure Razorpay webhook for asynchronous reconciliation)
  app.post('/api/razorpay/webhook', async (req, res) => {
    try {
      const creds = getRazorpayCredentials();
      const webhookSecret = creds.webhookSecret || creds.keySecret;

      if (!webhookSecret) {
        console.error('[Razorpay Webhook] Webhook secret not configured on server.');
        return res.status(500).json({ success: false, error: 'Razorpay webhook secret not configured on server' });
      }

      const signature = (req.headers['x-razorpay-signature'] as string) || '';
      if (!signature) {
        console.warn('[Razorpay Webhook] Missing x-razorpay-signature header');
        return res.status(400).json({ success: false, error: 'Missing x-razorpay-signature header' });
      }

      const rawBody = (req as any).rawBody || Buffer.from(JSON.stringify(req.body));
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(rawBody)
        .digest('hex');

      if (signature !== expectedSignature) {
        console.warn('[Razorpay Webhook] Signature verification failed');
        return res.status(400).json({ success: false, error: 'Invalid webhook signature' });
      }

      const eventPayload = req.body || {};
      const eventId = (req.headers['x-razorpay-event-id'] as string) || eventPayload.id || `evt_${Date.now()}`;

      // Idempotency: prevent processing duplicate webhook deliveries
      const processedEvents = loadProcessedWebhooks();
      if (processedEvents.includes(eventId)) {
        return res.status(200).json({ success: true, status: 'already_processed', eventId });
      }

      processedEvents.push(eventId);
      if (processedEvents.length > 5000) {
        processedEvents.splice(0, processedEvents.length - 5000);
      }
      saveProcessedWebhooks(processedEvents);

      const eventName = eventPayload.event;
      const orders = loadOrders();

      if (eventName === 'payment.captured' || eventName === 'order.paid') {
        const paymentEntity = eventPayload.payload?.payment?.entity;
        const orderEntity = eventPayload.payload?.order?.entity;
        const rzpOrderId = (paymentEntity && paymentEntity.order_id) || (orderEntity && orderEntity.id);
        const rzpPaymentId = paymentEntity ? paymentEntity.id : undefined;

        if (rzpOrderId) {
          const targetOrder = orders.find((o) => o.razorpayOrderId === rzpOrderId);
          if (targetOrder && targetOrder.status !== 'PAID') {
            targetOrder.status = 'PAID';
            targetOrder.paidAt = new Date().toISOString();
            targetOrder.updatedAt = new Date().toISOString();
            if (rzpPaymentId) targetOrder.razorpayPaymentId = rzpPaymentId;
            if (paymentEntity?.method) targetOrder.paymentMethod = paymentEntity.method;
            saveOrders(orders);

            if (targetOrder.discountCode) {
              recordDiscountUsageInternal(
                targetOrder.discountCode,
                targetOrder.customer.email,
                targetOrder.planId,
                targetOrder.finalPrice
              );
            }
            console.log(`[Razorpay Webhook] Order ${targetOrder.orderNumber} successfully marked as PAID`);
          }
        }
      } else if (eventName === 'payment.failed') {
        const paymentEntity = eventPayload.payload?.payment?.entity;
        const rzpOrderId = paymentEntity && paymentEntity.order_id;
        if (rzpOrderId) {
          const targetOrder = orders.find((o) => o.razorpayOrderId === rzpOrderId);
          if (targetOrder && targetOrder.status !== 'PAID') {
            targetOrder.status = 'FAILED';
            targetOrder.failureReason =
              paymentEntity.error_description || paymentEntity.error_reason || 'Payment failed';
            targetOrder.updatedAt = new Date().toISOString();
            saveOrders(orders);
            console.log(
              `[Razorpay Webhook] Order ${targetOrder.orderNumber} marked as FAILED: ${targetOrder.failureReason}`
            );
          }
        }
      }

      return res.status(200).json({ success: true, received: true, event: eventName });
    } catch (err: any) {
      console.error('[Razorpay Webhook Error]:', err);
      return res.status(500).json({ success: false, error: 'Internal webhook processing error' });
    }
  });

  // GET /api/admin/orders (Owner only: list customer orders)
  app.get('/api/admin/orders', requireAdminAuth, (req, res) => {
    const orders = loadOrders();
    const sorted = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    res.json({ success: true, orders: sorted });
  });

  // GET /api/admin/orders/:id (Owner only: retrieve single order details)
  app.get('/api/admin/orders/:id', requireAdminAuth, (req, res) => {
    const orders = loadOrders();
    const order = orders.find(
      (o) => o.id === req.params.id || o.orderNumber === req.params.id || o.razorpayOrderId === req.params.id
    );
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    res.json({ success: true, order });
  });

  // =========================================================================
  // 3. OWNER-ONLY PROTECTED WRITE / CMS APIS (Under /api/admin/...)
  // ALL ENDPOINTS REQUIRE AUTHENTICATED OWNER SESSION!
  // =========================================================================

  // Handler for updating discount settings (Accessible via /api/admin/discounts/config and secured legacy /api/discounts/config)
  const handleUpdateDiscountConfig = (req: express.Request, res: express.Response) => {
    const currentSettings = loadSettings();
    const body = req.body;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ success: false, error: 'Invalid settings payload' });
    }

    const enabled = body.enabled !== undefined ? Boolean(body.enabled) : currentSettings.enabled;
    const code = (body.code || currentSettings.code || 'YOUMATTERS20').trim().toUpperCase();
    const discountType = (body.discountType || body.type || currentSettings.discountType || 'percentage');
    const discountValue = Math.max(0, Number(body.discountValue !== undefined ? body.discountValue : (body.value !== undefined ? body.value : currentSettings.discountValue)) || 0);
    const minOrderValue = Math.max(0, Number(body.minOrderValue !== undefined ? body.minOrderValue : (body.minimum_order !== undefined ? body.minimum_order : currentSettings.minOrderValue)) || 0);
    const maxDiscount = Math.max(0, Number(body.maxDiscount !== undefined ? body.maxDiscount : (body.maximum_discount !== undefined ? body.maximum_discount : currentSettings.maxDiscount)) || 0);
    const validFrom = (body.validFrom || body.valid_from || currentSettings.validFrom || '2025-01-01').slice(0, 10);
    const validUntil = (body.validUntil || body.valid_until || currentSettings.validUntil || '2027-12-31').slice(0, 10);
    const maxUses = Math.max(0, Number(body.maxUses !== undefined ? body.maxUses : (body.max_uses !== undefined ? body.max_uses : currentSettings.maxUses)) || 0);
    const oneUsePerCustomer = body.oneUsePerCustomer !== undefined ? Boolean(body.oneUsePerCustomer) : (body.one_use_per_customer !== undefined ? Boolean(body.one_use_per_customer) : currentSettings.oneUsePerCustomer);
    const feedbackRequired = body.feedbackRequired !== undefined ? Boolean(body.feedbackRequired) : (body.feedback_required !== undefined ? Boolean(body.feedback_required) : currentSettings.feedbackRequired);
    const eligiblePlans = Array.isArray(body.eligiblePlans) ? body.eligiblePlans : (Array.isArray(body.eligible_plans) ? body.eligible_plans : currentSettings.eligiblePlans);
    const usageCount = Number(body.usageCount !== undefined ? body.usageCount : (body.usage_count !== undefined ? body.usage_count : (currentSettings.usageCount || currentSettings.totalUsesCount || 0)));

    const now = new Date().toISOString();
    const updated: DiscountSettings = {
      ...currentSettings,
      id: currentSettings.id || 'discount-primary-config',
      enabled,
      code,
      discountType,
      discountValue,
      minOrderValue,
      maxDiscount,
      validFrom,
      validUntil,
      maxUses,
      oneUsePerCustomer,
      eligiblePlans,
      feedbackRequired,
      usageCount,
      totalUsesCount: usageCount,
      createdAt: currentSettings.createdAt || now,
      updatedAt: now,
      offerTitle: body.offerTitle !== undefined ? body.offerTitle : currentSettings.offerTitle,
      offerSubtitle: body.offerSubtitle !== undefined ? body.offerSubtitle : currentSettings.offerSubtitle,
      offerDescription: body.offerDescription !== undefined ? body.offerDescription : currentSettings.offerDescription,
      offerBenefits: Array.isArray(body.offerBenefits) ? body.offerBenefits : currentSettings.offerBenefits,
    };

    saveSettings(updated);
    res.json({ success: true, config: updated, message: 'Discount configuration saved successfully.' });
  };

  // SECURED: POST /api/admin/discounts/config & POST /api/discounts/config
  app.post('/api/admin/discounts/config', requireAdminAuth, handleUpdateDiscountConfig);
  app.post('/api/discounts/config', requireAdminAuth, handleUpdateDiscountConfig);

  // SECURED: POST /api/admin/discounts/enable & POST /api/discounts/enable
  const handleEnableDiscount = (req: express.Request, res: express.Response) => {
    const currentSettings = loadSettings();
    const today = new Date().toISOString().slice(0, 10);
    if (currentSettings.validUntil && today > currentSettings.validUntil) {
      return res.status(400).json({ success: false, error: 'Cannot enable: Discount date has expired. Extend the Valid Until date first.' });
    }
    const now = new Date().toISOString();
    currentSettings.enabled = true;
    currentSettings.updatedAt = now;
    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings, message: 'DISCOUNT ACTIVATED' });
  };
  app.post('/api/admin/discounts/enable', requireAdminAuth, handleEnableDiscount);
  app.post('/api/discounts/enable', requireAdminAuth, handleEnableDiscount);

  // SECURED: POST /api/admin/discounts/disable & POST /api/discounts/disable
  const handleDisableDiscount = (req: express.Request, res: express.Response) => {
    const currentSettings = loadSettings();
    const now = new Date().toISOString();
    currentSettings.enabled = false;
    currentSettings.updatedAt = now;
    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings, message: 'DISCOUNT DISABLED' });
  };
  app.post('/api/admin/discounts/disable', requireAdminAuth, handleDisableDiscount);
  app.post('/api/discounts/disable', requireAdminAuth, handleDisableDiscount);

  // SECURED: POST /api/admin/discounts/reset & POST /api/discounts/reset
  const handleResetDiscount = (req: express.Request, res: express.Response) => {
    const now = new Date().toISOString();
    const reset = {
      ...DEFAULT_SETTINGS,
      enabled: true,
      updatedAt: now,
    };
    saveSettings(reset);
    res.json({ success: true, config: reset, message: 'Discount reset to default configuration.' });
  };
  app.post('/api/admin/discounts/reset', requireAdminAuth, handleResetDiscount);
  app.post('/api/discounts/reset', requireAdminAuth, handleResetDiscount);

  // SECURED: POST /api/admin/pricing (Owner updates pricing configuration)
  app.post('/api/admin/pricing', requireAdminAuth, (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ success: false, error: 'Invalid pricing payload' });
    }
    writeJsonFile(PRICING_FILE, body);
    res.json({ success: true, pricing: body, message: 'Pricing configuration saved successfully.' });
  });

  // SECURED: POST /api/admin/service-videos (Owner creates or updates a service video)
  app.post('/api/admin/service-videos', requireAdminAuth, (req, res) => {
    const video = req.body;
    if (!video || !video.serviceId || !video.videoTitle) {
      return res.status(400).json({ success: false, error: 'Service ID and Video Title are required.' });
    }

    const videos = loadServiceVideos();
    const videoId = video.id || `sv-${Date.now()}`;
    const existingIndex = videos.findIndex((v: any) => v.id === videoId);

    const fullVideo = {
      ...video,
      id: videoId,
      updatedAt: new Date().toISOString(),
      createdAt: video.createdAt || Date.now(),
      active: video.active !== undefined ? Boolean(video.active) : true,
    };

    if (existingIndex >= 0) {
      videos[existingIndex] = fullVideo;
    } else {
      videos.push(fullVideo);
    }

    writeJsonFile(SERVICE_VIDEOS_FILE, videos);
    res.json({ success: true, video: fullVideo, videos, message: 'Service video saved successfully.' });
  });

  // SECURED: DELETE /api/admin/service-videos/:id
  app.delete('/api/admin/service-videos/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    let videos = loadServiceVideos();
    videos = videos.filter((v: any) => v.id !== id);
    writeJsonFile(SERVICE_VIDEOS_FILE, videos);
    res.json({ success: true, videos, message: 'Service video removed.' });
  });

  // SECURED: POST /api/admin/service-videos/reorder
  app.post('/api/admin/service-videos/reorder', requireAdminAuth, (req, res) => {
    const { videos } = req.body;
    if (!Array.isArray(videos)) {
      return res.status(400).json({ success: false, error: 'Array of videos required.' });
    }
    writeJsonFile(SERVICE_VIDEOS_FILE, videos);
    res.json({ success: true, videos, message: 'Service videos reordered.' });
  });

  // SECURED: POST /api/admin/video-testimonials (Owner adds or edits customer video testimonial)
  app.post('/api/admin/video-testimonials', requireAdminAuth, (req, res) => {
    const item = req.body;
    if (!item || !item.customerName || !item.quote) {
      return res.status(400).json({ success: false, error: 'Customer name and testimonial quote are required.' });
    }

    const items = loadVideoTestimonials();
    const id = item.id || `vt-${Date.now()}`;
    const existingIdx = items.findIndex((t: any) => t.id === id);

    const fullItem = {
      ...item,
      id,
      videoUrl: item.videoUrl || DEFAULT_HERO_VIDEO,
      active: item.active !== undefined ? Boolean(item.active) : true,
      updatedAt: new Date().toISOString(),
      createdAt: item.createdAt || Date.now(),
    };

    if (existingIdx >= 0) {
      items[existingIdx] = fullItem;
    } else {
      items.unshift(fullItem);
    }

    writeJsonFile(VIDEO_TESTIMONIALS_FILE, items);
    res.json({ success: true, testimonial: fullItem, testimonials: items, message: 'Video testimonial saved.' });
  });

  // SECURED: DELETE /api/admin/video-testimonials/:id
  app.delete('/api/admin/video-testimonials/:id', requireAdminAuth, (req, res) => {
    const id = req.params.id;
    let items = loadVideoTestimonials();
    items = items.filter((t: any) => t.id !== id);
    writeJsonFile(VIDEO_TESTIMONIALS_FILE, items);
    res.json({ success: true, testimonials: items, message: 'Video testimonial removed.' });
  });

  // SECURED: POST /api/admin/founder (Owner updates founder name, bio, photograph, zoom, position)
  app.post('/api/admin/founder', requireAdminAuth, (req, res) => {
    const body = req.body || {};
    const current = loadFounderProfile();
    const updated = {
      ...current,
      name: (body.name || current.name || 'FOUNDER & CREATIVE STRATEGIST').trim().toUpperCase(),
      role: body.role !== undefined ? body.role : current.role,
      bio: body.bio !== undefined ? body.bio : current.bio,
      vision: body.vision !== undefined ? body.vision : current.vision,
      photo: body.photo !== undefined ? body.photo : current.photo,
      objectPosition: body.objectPosition || current.objectPosition || 'center',
      zoomLevel: Number(body.zoomLevel) || current.zoomLevel || 1.0,
      updatedAt: new Date().toISOString(),
    };

    writeJsonFile(FOUNDER_FILE, updated);
    res.json({ success: true, founder: updated, message: 'Founder profile saved successfully.' });
  });

  // SECURED: POST /api/admin/business-info
  app.post('/api/admin/business-info', requireAdminAuth, (req, res) => {
    const body = req.body || {};
    const current = loadBusinessInfo();
    const updated = {
      ...current,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    writeJsonFile(BUSINESS_INFO_FILE, updated);
    res.json({ success: true, businessInfo: updated, message: 'Business information saved.' });
  });

  // SECURED: POST /api/admin/social-links
  app.post('/api/admin/social-links', requireAdminAuth, (req, res) => {
    const body = req.body || {};
    const current = loadSocialLinks();
    const updated = {
      ...current,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    writeJsonFile(SOCIAL_LINKS_FILE, updated);
    res.json({ success: true, socials: updated, message: 'Social links saved.' });
  });

  // SECURED: POST /api/admin/website-content
  app.post('/api/admin/website-content', requireAdminAuth, (req, res) => {
    const body = req.body || {};
    const current = loadWebsiteContent();
    const updated = {
      ...current,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    writeJsonFile(WEBSITE_CONTENT_FILE, updated);
    res.json({ success: true, content: updated, message: 'Website content saved.' });
  });

  // SECURED: POST /api/admin/upload-media (Upload image / video asset to data/uploads)
  app.post('/api/admin/upload-media', requireAdminAuth, (req, res) => {
    const { fileName, base64Data, mediaType } = req.body || {};
    if (!base64Data) {
      return res.status(400).json({ success: false, error: 'Base64 data required.' });
    }

    try {
      const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let buffer: Buffer;
      let extension = 'png';

      if (matches && matches.length === 3) {
        const mimeType = matches[1];
        if (mimeType.includes('jpeg') || mimeType.includes('jpg')) extension = 'jpg';
        else if (mimeType.includes('png')) extension = 'png';
        else if (mimeType.includes('webp')) extension = 'webp';
        else if (mimeType.includes('mp4')) extension = 'mp4';
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(base64Data, 'base64');
      }

      const safeName = `${Date.now()}-${(fileName || 'asset').replace(/[^a-zA-Z0-9_-]/g, '')}.${extension}`;
      const destPath = path.join(UPLOADS_DIR, safeName);
      fs.writeFileSync(destPath, buffer);

      const publicUrl = `/uploads/${safeName}`;
      res.json({
        success: true,
        url: publicUrl,
        fileName: safeName,
        message: 'Media asset uploaded successfully.',
      });
    } catch (err) {
      console.error('Error saving uploaded media:', err);
      res.status(500).json({ success: false, error: 'Failed to process media upload.' });
    }
  });

  // =========================================================================
  // VITE DEVELOPMENT MIDDLEWARE OR STATIC SERVING
  // =========================================================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const creds = getAdminCredentials();
    console.log(`[YOUMATTERS SERVER] Running at http://0.0.0.0:${PORT}`);
    console.log(`[ADMIN AUTH] Configured with username: ${creds.username} (Source: ${creds.isEnvConfigured ? 'process.env' : 'fallback'})`);
    console.log(`[DATA PERSISTENCE] Active in ${DATA_DIR}`);
  });
}

startServer();
