import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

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
  // Persistent DB snake_case aliases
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
  created_at?: string;
  updated_at?: string;
  offerTitle?: string;
  offerSubtitle?: string;
  offerDescription?: string;
  offerBenefits?: string[];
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

const DATA_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(DATA_DIR, 'discount_settings.json');
const CLAIMS_FILE = path.join(DATA_DIR, 'feedback_claims.json');
const USAGE_FILE = path.join(DATA_DIR, 'used_discounts.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial default configuration - Dynamic Discount Engine
const DEFAULT_SETTINGS: DiscountSettings = {
  id: 'discount-primary-config',
  enabled: true,
  code: 'YOUMATTERS20',
  discountType: 'percentage',
  discountValue: 20, // 20% by default, 100% owner controlled and persistent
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
  type: 'percentage',
  value: 20,
  minimum_order: 0,
  maximum_discount: 0,
  valid_from: '2025-01-01',
  valid_until: '2027-12-31',
  max_uses: 0,
  usage_count: 0,
  one_use_per_customer: false,
  feedback_required: false,
  eligible_plans: ['all', 'welcome', 'saga', 'pro-max', 'basic-website', 'business-website', 'ecommerce-website'],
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

function loadSettings(): DiscountSettings {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const content = fs.readFileSync(SETTINGS_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        // Canonicalize
        discountType: parsed.discountType || parsed.type || DEFAULT_SETTINGS.discountType,
        discountValue: Number(parsed.discountValue !== undefined ? parsed.discountValue : (parsed.value !== undefined ? parsed.value : DEFAULT_SETTINGS.discountValue)),
        minOrderValue: Number(parsed.minOrderValue !== undefined ? parsed.minOrderValue : (parsed.minimum_order !== undefined ? parsed.minimum_order : DEFAULT_SETTINGS.minOrderValue)),
        maxDiscount: Number(parsed.maxDiscount !== undefined ? parsed.maxDiscount : (parsed.maximum_discount !== undefined ? parsed.maximum_discount : DEFAULT_SETTINGS.maxDiscount)),
        maxUses: Number(parsed.maxUses !== undefined ? parsed.maxUses : (parsed.max_uses !== undefined ? parsed.max_uses : DEFAULT_SETTINGS.maxUses)),
        validFrom: (parsed.validFrom || parsed.valid_from || DEFAULT_SETTINGS.validFrom).slice(0, 10),
        validUntil: (parsed.validUntil || parsed.valid_until || DEFAULT_SETTINGS.validUntil).slice(0, 10),
        usageCount: Number(parsed.usageCount !== undefined ? parsed.usageCount : (parsed.usage_count !== undefined ? parsed.usage_count : (parsed.totalUsesCount || 0))),
        totalUsesCount: Number(parsed.usageCount !== undefined ? parsed.usageCount : (parsed.usage_count !== undefined ? parsed.usage_count : (parsed.totalUsesCount || 0))),
      };
    }
  } catch (err) {
    console.error('Error reading settings file:', err);
  }
  // Initialize and persist default settings
  saveSettings(DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS };
}

function saveSettings(settings: DiscountSettings) {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing settings file:', err);
  }
}

function loadClaims(): FeedbackClaim[] {
  try {
    if (fs.existsSync(CLAIMS_FILE)) {
      const content = fs.readFileSync(CLAIMS_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading claims file:', err);
  }
  return [];
}

function saveClaims(claims: FeedbackClaim[]) {
  try {
    fs.writeFileSync(CLAIMS_FILE, JSON.stringify(claims, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing claims file:', err);
  }
}

function loadUsage(): UsedRecord[] {
  try {
    if (fs.existsSync(USAGE_FILE)) {
      const content = fs.readFileSync(USAGE_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading usage file:', err);
  }
  return [];
}

function saveUsage(usage: UsedRecord[]) {
  try {
    fs.writeFileSync(USAGE_FILE, JSON.stringify(usage, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing usage file:', err);
  }
}

// In-memory state synchronized with filesystem database
let currentSettings = loadSettings();
let currentClaims = loadClaims();
let currentUsage = loadUsage();

function formatCurrency(amount: number, symbol: string = '₹'): string {
  const rounded = Math.round(amount * 100) / 100;
  const isWhole = Number.isInteger(rounded);
  const formatted = rounded.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // GET current discount configuration
  app.get('/api/discounts/config', (req, res) => {
    // Always load freshest data from disk to ensure persistence across sessions
    currentSettings = loadSettings();
    currentClaims = loadClaims();
    currentUsage = loadUsage();

    res.json({
      config: currentSettings,
      stats: {
        totalUses: currentSettings.usageCount || currentSettings.totalUsesCount || 0,
        totalFeedbackClaims: currentClaims.length,
      },
    });
  });

  // POST update discount configuration (Discount Control Panel)
  app.post('/api/discounts/config', (req, res) => {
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
    currentSettings = {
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
      // snake_case mirrors for database persistence compatibility
      type: discountType,
      value: discountValue,
      minimum_order: minOrderValue,
      maximum_discount: maxDiscount,
      valid_from: validFrom,
      valid_until: validUntil,
      max_uses: maxUses,
      usage_count: usageCount,
      one_use_per_customer: oneUsePerCustomer,
      feedback_required: feedbackRequired,
      eligible_plans: eligiblePlans,
      created_at: currentSettings.createdAt || now,
      updated_at: now,
      offerTitle: body.offerTitle || currentSettings.offerTitle,
      offerSubtitle: body.offerSubtitle || currentSettings.offerSubtitle,
      offerDescription: body.offerDescription || currentSettings.offerDescription,
      offerBenefits: body.offerBenefits || currentSettings.offerBenefits,
    };

    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings });
  });

  // POST enable discount
  app.post('/api/discounts/enable', (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    if (currentSettings.validUntil && today > currentSettings.validUntil) {
      return res.status(400).json({ success: false, error: 'Cannot enable: Discount date has expired. Please extend the Valid Until date first.' });
    }
    const now = new Date().toISOString();
    currentSettings.enabled = true;
    currentSettings.updatedAt = now;
    currentSettings.updated_at = now;
    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings, message: 'DISCOUNT ACTIVE' });
  });

  // POST disable discount
  app.post('/api/discounts/disable', (req, res) => {
    const now = new Date().toISOString();
    currentSettings.enabled = false;
    currentSettings.updatedAt = now;
    currentSettings.updated_at = now;
    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings, message: 'DISCOUNT DISABLED' });
  });

  // POST reset discount to defaults
  app.post('/api/discounts/reset', (req, res) => {
    const now = new Date().toISOString();
    currentSettings = {
      ...DEFAULT_SETTINGS,
      enabled: true,
      updatedAt: now,
      updated_at: now,
    };
    saveSettings(currentSettings);
    res.json({ success: true, config: currentSettings, message: 'Discount reset to default configuration.' });
  });

  // POST claim feedback reward (Feedback Form Submission)
  app.post('/api/discounts/claim-feedback', (req, res) => {
    const { email, name, rating, reviewText, publicConsent } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    // Check if customer email already claimed this reward
    if (cleanEmail) {
      const alreadyClaimed = currentClaims.some(
        (c) => c.email.toLowerCase() === cleanEmail && c.code === currentSettings.code
      );

      if (alreadyClaimed && currentSettings.oneUsePerCustomer) {
        return res.json({
          success: true,
          discountCode: currentSettings.code,
          alreadyClaimed: true,
          message: 'You have already claimed this feedback reward. Your code is ready to use.',
        });
      }
    }

    // Record legitimate claim
    const newClaim: FeedbackClaim = {
      id: `claim-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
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

  // POST validate discount code for checkout
  app.post('/api/discounts/validate', (req, res) => {
    // Reload freshest settings to prevent stale memory
    currentSettings = loadSettings();
    const { code, planId, rawPrice, email, currencySymbol, isDirectOffer } = req.body;
    const symbol = currencySymbol || '₹';
    const cleanCode = (code || '').trim().toUpperCase();
    const cleanEmail = (email || '').trim().toLowerCase();
    const price = Number(rawPrice) || 0;

    // 1. Code match (unless it's a direct site-wide active offer claim)
    if (!isDirectOffer) {
      if (!cleanCode || cleanCode !== currentSettings.code.toUpperCase()) {
        return res.status(400).json({ valid: false, error: 'INVALID DISCOUNT CODE' });
      }
    }

    // 2. Enabled check
    if (!currentSettings.enabled) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT IS CURRENTLY DISABLED' });
    }

    // 3. Date validity check
    const now = new Date().toISOString().slice(0, 10);
    if (currentSettings.validUntil && now > currentSettings.validUntil) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT HAS EXPIRED' });
    }
    if (currentSettings.validFrom && now < currentSettings.validFrom) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT NOT YET ACTIVE' });
    }

    // 4. Plan eligibility check
    const normalizedPlan = (planId || '').toLowerCase();
    const planIsEligible =
      currentSettings.eligiblePlans.includes('all') ||
      currentSettings.eligiblePlans.includes(normalizedPlan) ||
      (normalizedPlan === 'pro' && currentSettings.eligiblePlans.includes('pro-max')) ||
      (normalizedPlan === 'promax' && currentSettings.eligiblePlans.includes('pro-max'));

    if (!planIsEligible) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT NOT ELIGIBLE FOR THIS PLAN' });
    }

    // 5. Minimum order value check
    if (currentSettings.minOrderValue > 0 && price < currentSettings.minOrderValue) {
      return res.status(400).json({
        valid: false,
        error: `MINIMUM ORDER VALUE OF ${formatCurrency(currentSettings.minOrderValue, symbol)} NOT MET`,
      });
    }

    // 6. Max uses check
    const currentTotalUses = currentSettings.usageCount || currentSettings.totalUsesCount || 0;
    if (currentSettings.maxUses > 0 && currentTotalUses >= currentSettings.maxUses) {
      return res.status(400).json({ valid: false, error: 'DISCOUNT USAGE LIMIT REACHED' });
    }

    // 7. Feedback required check
    if (currentSettings.feedbackRequired) {
      // If customer email provided, verify they completed feedback
      if (cleanEmail) {
        const hasClaimed = currentClaims.some(
          (c) => c.email.toLowerCase() === cleanEmail
        );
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

    // 8. One use per customer check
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

  // POST record discount usage on checkout completion
  app.post('/api/discounts/record-usage', (req, res) => {
    const { code, email, planId, finalPrice } = req.body;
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
    currentSettings.usage_count = currentUses;
    currentSettings.updatedAt = new Date().toISOString();
    currentSettings.updated_at = currentSettings.updatedAt;
    saveSettings(currentSettings);

    res.json({ success: true, totalUses: currentUses, usageCount: currentUses });
  });

  // Vite middleware for development vs static build in production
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
