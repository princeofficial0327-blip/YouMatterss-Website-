export interface NavItem {
  label: string;
  href: string;
  number?: string;
}

export interface StatItem {
  value: string;
  prefix: string;
  labelTop: string;
  labelBottom: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  category?: string;
  title: string;
  description: string;
  deliverables?: string[];
  timeline?: string;
  iconName: string;
  tags: string[];
}

export interface StudioDivision {
  id: string;
  number: string;
  name: string;
  tagline: string;
  statement: string;
  focus: string[];
  deliverables: string[];
  theme: string;
  accent: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  client?: string;
  category: 'Branding' | 'Websites' | 'Social' | 'Campaigns' | string;
  description?: string;
  challenge?: string;
  solution?: string;
  objective?: string;
  year: string;
  metrics?: string;
  tags?: string[];
  accentGradient: string;
  shapeType?: 'geometry' | 'matrix' | 'waves' | 'blocks' | 'spheres' | string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  attribution: string;
  role: string;
  metric?: string;
  email?: string;
  maskedEmail?: string;
  avatarUrl?: string;
  rating?: number;
  date?: string;
}

export interface ValueItem {
  number: string;
  title: string;
  description: string;
  principle?: string;
}

export interface ProcessStep {
  step?: string;
  number?: string;
  title: string;
  description: string;
  deliverables?: string[];
}

export interface Principle {
  number?: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export type DiscountType = 'percentage' | 'fixed';

export interface DiscountSettings {
  id?: string;
  enabled: boolean;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number; // For percentage discounts (0 = uncapped)
  validFrom: string; // YYYY-MM-DD
  validUntil: string; // YYYY-MM-DD
  maxUses: number; // 0 = unlimited
  oneUsePerCustomer: boolean;
  eligiblePlans: string[]; // e.g. ['welcome', 'saga', 'pro-max', 'basic-website', 'business-website', 'ecommerce-website', 'all']
  feedbackRequired: boolean;
  usageCount?: number;
  totalUsesCount?: number;
  createdAt?: string;
  updatedAt?: string;

  // Aliases for database compatibility
  type?: DiscountType;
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

export interface DiscountValidationResult {
  valid: boolean;
  error?: string;
  code?: string;
  discountType?: DiscountType;
  discountValue?: number;
  discountAmount?: number;
  finalPrice?: number;
  originalPrice?: number;
  formattedOriginal?: string;
  formattedDiscount?: string;
  formattedFinal?: string;
  appliedLabel?: string;
}

export interface FeedbackRewardClaim {
  id: string;
  email: string;
  name: string;
  discountCode: string;
  claimedAt: string;
  rating: number;
  hasConsentedToPublic: boolean;
}

export type PaymentStatus = 'CREATED' | 'PAYMENT_PENDING' | 'PAID' | 'FAILED' | 'CANCELLED';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  billingAddress?: string;
  city?: string;
  stateRegion?: string;
  postalCode?: string;
  projectDetails?: string;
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
  customer: CustomerDetails;
  status: PaymentStatus;
  paymentMethod?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  failureReason?: string;
}

export interface RazorpayOrderResponse {
  success: boolean;
  error?: string;
  keyId?: string;
  orderId?: string;
  amount?: number;
  currency?: string;
  internalOrderId?: string;
  orderNumber?: string;
  planName?: string;
  basePrice?: number;
  finalPrice?: number;
  discountAmount?: number;
  currencySymbol?: string;
  customer?: CustomerDetails;
}


