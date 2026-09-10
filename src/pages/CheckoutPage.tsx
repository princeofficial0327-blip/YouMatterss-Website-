import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CreditCard,
  Building2,
  Smartphone,
  Wallet,
  Globe,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Sparkles,
  Check,
  AlertCircle,
  Clock,
  Printer,
  ChevronRight,
  Tag,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CountryCurrencySelector } from '../components/CountryCurrencySelector';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { getPlanDetailsById, formatPrice } from '../config/pricing';
import {
  validateDiscountCode,
  recordDiscountUsage,
  formatIndianCurrency,
  DiscountValidationResult,
  getDiscountSettings,
  fetchDiscountSettings,
  calculateLocalDiscount,
} from '../config/discountConfig';

interface CheckoutPageProps {
  onOpenMenu: () => void;
}

type PaymentMethodType = 'upi' | 'cards' | 'netBanking' | 'wallets' | 'internationalWire';

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onOpenMenu }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { selectedCountry, countryConfig, setCountry } = useCurrency();
  const { navigateWithTransition } = usePageTransition();

  // Plan identification
  const planQuery = searchParams.get('plan') || 'saga';
  const planDetails = getPlanDetailsById(planQuery, selectedCountry);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [projectDetails, setProjectDetails] = useState('');

  // Promo code & Server-Authoritative Discount System
  const [promoInput, setPromoInput] = useState(() => searchParams.get('promo') || '');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);
  const [manualPromoCode, setManualPromoCode] = useState<string | null>(null);
  const [userRemovedDiscount, setUserRemovedDiscount] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState<DiscountValidationResult | null>(() => {
    const settings = getDiscountSettings();
    if (settings.enabled) {
      const calc = calculateLocalDiscount('', planDetails.id, planDetails.rawPrice, '', countryConfig.symbol, settings, true);
      if (calc.valid) return calc;
    }
    return null;
  });

  // Synchronize discount with real-time discount settings updates from Owner Panel
  useEffect(() => {
    const evaluateCurrentDiscount = async () => {
      if (userRemovedDiscount) return;
      const settings = await fetchDiscountSettings();

      if (manualPromoCode) {
        const res = await validateDiscountCode({
          code: manualPromoCode,
          planId: planDetails.id,
          rawPrice: planDetails.rawPrice,
          email,
          currencySymbol: countryConfig.symbol,
          currencyCode: countryConfig.currency,
        });
        if (res.valid) {
          setAppliedDiscount(res);
        } else {
          setAppliedDiscount(null);
          setPromoError(res.error || 'DISCOUNT CODE EXPIRED');
        }
      } else if (settings.enabled) {
        const res = await validateDiscountCode({
          code: settings.code,
          planId: planDetails.id,
          rawPrice: planDetails.rawPrice,
          email,
          currencySymbol: countryConfig.symbol,
          currencyCode: countryConfig.currency,
          isDirectOffer: true,
        });
        if (res.valid) {
          setAppliedDiscount(res);
        } else {
          setAppliedDiscount(null);
        }
      } else {
        setAppliedDiscount(null);
      }
    };

    evaluateCurrentDiscount();

    window.addEventListener('youmatters-discount-config-updated', evaluateCurrentDiscount);
    window.addEventListener('youmatters-offer-update', evaluateCurrentDiscount);

    return () => {
      window.removeEventListener('youmatters-discount-config-updated', evaluateCurrentDiscount);
      window.removeEventListener('youmatters-offer-update', evaluateCurrentDiscount);
    };
  }, [planDetails.id, planDetails.rawPrice, countryConfig.symbol, countryConfig.currency, manualPromoCode, userRemovedDiscount, email]);

  // Auto-validate promo code from query parameters on load if provided
  useEffect(() => {
    const promoParam = searchParams.get('promo');
    const emailParam = searchParams.get('email');
    if (emailParam && !email) {
      setEmail(emailParam);
    }
    if (promoParam) {
      handleValidateAndApplyCode(promoParam, emailParam || email);
    }
  }, [searchParams]);

  const handleValidateAndApplyCode = async (codeToTest: string, customerEmail?: string) => {
    const code = codeToTest.trim().toUpperCase();
    if (!code) return;
    setIsValidatingPromo(true);
    setPromoError('');
    setPromoSuccess('');

    try {
      const res = await validateDiscountCode({
        code,
        planId: planDetails.id,
        rawPrice: planDetails.rawPrice,
        email: customerEmail || email,
        currencySymbol: countryConfig.symbol,
        currencyCode: countryConfig.currency,
      });

      if (!res.valid) {
        setAppliedDiscount(null);
        setManualPromoCode(null);
        setPromoError(res.error || 'INVALID CODE');
        setPromoSuccess('');
      } else {
        setAppliedDiscount(res);
        setManualPromoCode(res.code);
        setUserRemovedDiscount(false);
        setPromoSuccess(`Discount code ${res.code} activated successfully!`);
        setPromoError('');
      }
    } catch {
      setPromoError('VALIDATION SERVICE ERROR');
    } finally {
      setIsValidatingPromo(false);
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    handleValidateAndApplyCode(promoInput, email);
  };

  const handleRemovePromo = () => {
    setAppliedDiscount(null);
    setManualPromoCode(null);
    setUserRemovedDiscount(true);
    setPromoInput('');
    setPromoSuccess('');
    setPromoError('');
  };

  // Payment Options
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>(
    selectedCountry === 'IN' ? 'upi' : 'cards'
  );
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Status & Validation
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    transactionId: string;
    planName: string;
    amountFormatted: string;
    discountFormatted?: string;
    discountLabel?: string;
  } | null>(null);

  // Load session storage plan if present
  useEffect(() => {
    const saved = sessionStorage.getItem('selectedPlan');
    if (saved && !searchParams.get('plan')) {
      // already loaded default
    }
  }, [searchParams]);

  // Adjust payment method automatically if country changes from India
  useEffect(() => {
    if (selectedCountry !== 'IN' && selectedMethod === 'upi') {
      setSelectedMethod('cards');
    }
  }, [selectedCountry, selectedMethod]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      newErrors.fullName = t.checkout.requiredFieldError;
    }
    if (!email.trim()) {
      newErrors.email = t.checkout.requiredFieldError;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t.checkout.invalidEmailError;
    }
    if (!phone.trim()) {
      newErrors.phone = t.checkout.requiredFieldError;
    }

    if (selectedMethod === 'upi' && selectedCountry === 'IN' && !upiId.trim()) {
      newErrors.upiId = t.checkout.requiredFieldError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedPayment = async () => {
    setPaymentError('');
    if (!validateForm()) {
      // scroll to first error
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Authoritative server-side order creation
      const activeCode = manualPromoCode || (appliedDiscount ? appliedDiscount.code : undefined);
      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: planDetails.id,
          countryCode: selectedCountry,
          promoCode: activeCode,
          customer: {
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            company: company.trim() || undefined,
            billingAddress: billingAddress.trim() || undefined,
            city: city.trim() || undefined,
            stateRegion: stateRegion.trim() || undefined,
            postalCode: postalCode.trim() || undefined,
            projectDetails: projectDetails.trim() || undefined,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setIsProcessing(false);
        setPaymentError(data.error || 'Unable to initiate payment with gateway. Please try again.');
        return;
      }

      // 2. Ensure Razorpay Checkout script is loaded
      if (typeof (window as any).Razorpay === 'undefined') {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load Razorpay SDK'));
          document.body.appendChild(script);
        }).catch(() => {});
      }

      if (typeof (window as any).Razorpay === 'undefined') {
        setIsProcessing(false);
        setPaymentError('Razorpay Checkout SDK is unavailable. Please check your network and refresh.');
        return;
      }

      // 3. Open Razorpay Standard Checkout
      const options: any = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'YOUMATTERS',
        description: `${data.planName} — Digital Luxury & Performance`,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256&auto=format&fit=crop',
        order_id: data.orderId,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
          contact: phone.trim(),
          ...(selectedMethod === 'upi' && upiId.trim() ? { vpa: upiId.trim() } : {}),
        },
        notes: {
          internalOrderId: data.internalOrderId,
          orderNumber: data.orderNumber,
          planId: planDetails.id,
          countryCode: selectedCountry,
        },
        theme: {
          color: '#5E0ED7',
          backdrop_color: 'rgba(0, 0, 0, 0.85)',
        },
        modal: {
          ondismiss: async () => {
            setIsProcessing(false);
            setPaymentError('Payment window was closed. Your card was not charged.');
            try {
              await fetch('/api/razorpay/cancel-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId: data.internalOrderId }),
              });
            } catch {
              // ignore
            }
          },
        },
        handler: async (response: any) => {
          // 4. Server-Side HMAC verification and authoritative order status update
          try {
            const verifyRes = await fetch('/api/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                internalOrderId: data.internalOrderId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              setTransactionId(response.razorpay_payment_id || data.orderNumber);
              setConfirmedOrder({
                orderNumber: data.orderNumber,
                transactionId: response.razorpay_payment_id || data.orderNumber,
                planName: data.planName || t.pricing[planDetails.nameKey] || planDetails.id.toUpperCase(),
                amountFormatted:
                  appliedDiscount?.formattedFinal ||
                  `${data.currencySymbol || countryConfig.symbol}${data.finalPrice?.toLocaleString('en-IN')}`,
                discountFormatted: appliedDiscount?.formattedDiscount,
                discountLabel: appliedDiscount?.appliedLabel,
              });
              setPaymentSuccess(true);
              setPaymentError('');
              window.scrollTo({ top: 100, behavior: 'smooth' });
            } else {
              setPaymentError(
                verifyData.error || 'Payment signature verification failed. Please contact YOUMATTERS support.'
              );
            }
          } catch (verifyErr) {
            console.error('Verification network error:', verifyErr);
            setPaymentError('Network error while verifying payment. Please contact concierge support.');
          } finally {
            setIsProcessing(false);
          }
        },
      };

      const rzpInstance = new (window as any).Razorpay(options);

      rzpInstance.on('payment.failed', (failResp: any) => {
        setIsProcessing(false);
        const reason =
          failResp?.error?.description || failResp?.error?.reason || 'Payment could not be completed.';
        setPaymentError(`Payment failed: ${reason}`);

        fetch('/api/razorpay/payment-failed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            internalOrderId: data.internalOrderId,
            error: failResp?.error,
          }),
        }).catch(() => {});
      });

      rzpInstance.open();
    } catch (err: any) {
      console.error('Checkout error:', err);
      setIsProcessing(false);
      setPaymentError(err?.message || 'An unexpected error occurred during checkout.');
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      <Navbar onOpenMenu={onOpenMenu} />

      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#5E0ED7]/[0.09] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-[#2563EB]/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <main className="flex-1 w-full pt-16 sm:pt-24 pb-24 px-4 sm:px-8 md:px-12 relative z-10 max-w-7xl mx-auto">
        {/* Progress Breadcrumbs */}
        <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-[#777777] uppercase mb-8 sm:mb-12 overflow-x-auto pb-2">
          <button
            onClick={() => navigateWithTransition('/pricing', '05', t.nav.pricing)}
            className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.nav.pricing}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#5E0ED7] shrink-0" />
          <span className="text-white font-black whitespace-nowrap">{t.checkout.orderSummary}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#5E0ED7] shrink-0" />
          <span className={paymentSuccess ? 'text-[#5E0ED7] font-black' : 'text-[#777777] whitespace-nowrap'}>
            {t.checkout.paymentOptionsTitle}
          </span>
        </div>

        {paymentSuccess ? (
          /* ========================================================================= */
          /* SUCCESS ORDER CONFIRMATION PANEL */
          /* ========================================================================= */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto rounded-[32px] sm:rounded-[40px] bg-[#050505]/95 border border-[#5E0ED7]/40 shadow-[0_25px_80px_rgba(94,14,215,0.25)] p-8 sm:p-12 md:p-16 backdrop-blur-2xl text-center space-y-8"
          >
            <div className="w-20 h-20 rounded-full bg-[#5E0ED7]/20 border-2 border-[#5E0ED7] flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(94,14,215,0.6)]">
              <CheckCircle2 className="w-10 h-10 text-[#5E0ED7]" />
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                {t.checkout.welcomeMessage}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase font-['Inter',sans-serif]">
                {t.checkout.paymentSuccess}
              </h1>
              <p className="text-sm sm:text-base text-[#B8B8B8] font-bold uppercase tracking-wider">
                {t.checkout.orderReceived}
              </p>
            </div>

            {/* Receipt Details Card */}
            <div className="rounded-[24px] bg-white/[0.03] border border-white/10 p-6 sm:p-8 text-left space-y-4 max-w-xl mx-auto">
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm">
                <span className="text-[#888888] font-mono uppercase">{t.checkout.transactionReference}</span>
                <span className="font-mono font-black text-[#5E0ED7]">
                  {confirmedOrder?.transactionId || transactionId}
                </span>
              </div>
              {confirmedOrder?.orderNumber && (
                <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm">
                  <span className="text-[#888888] font-mono uppercase">ORDER NUMBER</span>
                  <span className="font-mono font-bold text-white uppercase">{confirmedOrder.orderNumber}</span>
                </div>
              )}
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm">
                <span className="text-[#888888] font-mono uppercase">{t.checkout.clientName}</span>
                <span className="font-bold text-white uppercase">{fullName}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm">
                <span className="text-[#888888] font-mono uppercase">{t.checkout.selectedPlan}</span>
                <span className="font-bold text-white uppercase">
                  {confirmedOrder?.planName || t.pricing[planDetails.nameKey] || planDetails.id.toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm">
                <span className="text-[#888888] font-mono uppercase">{t.checkout.amountPaid}</span>
                <span className="font-black text-xl text-white font-mono">
                  {confirmedOrder?.amountFormatted ||
                    appliedDiscount?.formattedFinal ||
                    formatIndianCurrency(planDetails.rawPrice, countryConfig.symbol)}
                </span>
              </div>
              {(confirmedOrder?.discountFormatted || appliedDiscount) && (
                <div className="flex justify-between items-center py-2 border-b border-white/10 text-xs sm:text-sm text-[#5E0ED7]">
                  <span className="font-mono uppercase font-bold">
                    {confirmedOrder?.discountLabel || appliedDiscount?.appliedLabel}
                  </span>
                  <span className="font-mono font-bold">
                    −{confirmedOrder?.discountFormatted || appliedDiscount?.formattedDiscount}
                  </span>
                </div>
              )}
            </div>

            {/* Next Steps Briefing */}
            <div className="p-6 rounded-[24px] bg-[#5E0ED7]/10 border border-[#5E0ED7]/30 text-left max-w-xl mx-auto space-y-2">
              <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {t.checkout.nextStepsTitle}
              </span>
              <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed">
                {t.checkout.nextStepsDesc}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => navigateWithTransition('/', '', '')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase border border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.4)] cursor-pointer"
              >
                {t.checkout.returnHome}
              </button>
              <button
                onClick={handlePrintReceipt}
                className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-bold tracking-[0.15em] uppercase border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>PRINT RECEIPT</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* ========================================================================= */
          /* TWO-COLUMN CHECKOUT EXPERIENCE */
          /* ========================================================================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            {/* LEFT COLUMN: Customer Details & Payment Methods (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Heading */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                  STEP 01 OF 02
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase font-['Inter',sans-serif]">
                  {t.checkout.heading}
                </h1>
                <p className="text-xs sm:text-sm text-[#888888] font-medium leading-relaxed uppercase tracking-wide">
                  {t.checkout.subtitle}
                </p>
              </div>

              {/* CUSTOMER DETAILS FORM */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-[rgba(255,255,255,0.035)] border border-white/10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
                <h2 className="text-sm font-mono font-black tracking-widest text-white uppercase pb-4 border-b border-white/10 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#5E0ED7]" />
                  <span>{t.checkout.customerDetails}</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0] flex justify-between">
                      <span>{t.checkout.fullName}</span>
                      <span className="text-[#5E0ED7]">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.checkout.fullNamePlaceholder}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border ${
                        errors.fullName ? 'border-red-500' : 'border-white/10 focus:border-[#5E0ED7]'
                      } text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors`}
                    />
                    {errors.fullName && (
                      <p className="text-[10px] text-red-400 font-mono">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0] flex justify-between">
                      <span>{t.checkout.emailAddress}</span>
                      <span className="text-[#5E0ED7]">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.checkout.emailPlaceholder}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#5E0ED7]'
                      } text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-red-400 font-mono">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0] flex justify-between">
                      <span>{t.checkout.phoneNumber}</span>
                      <span className="text-[#5E0ED7]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.checkout.phonePlaceholder}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border ${
                        errors.phone ? 'border-red-500' : 'border-white/10 focus:border-[#5E0ED7]'
                      } text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors`}
                    />
                    {errors.phone && (
                      <p className="text-[10px] text-red-400 font-mono">{errors.phone}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0]">
                      {t.checkout.companyName}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.checkout.companyPlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Billing Address Row */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0]">
                    {t.checkout.billingAddress}
                  </label>
                  <input
                    type="text"
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    placeholder={t.checkout.billingPlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors"
                  />
                </div>

                {/* City, State, Postal */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase text-[#888888]">
                      {t.checkout.city}
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={t.checkout.cityPlaceholder}
                      className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs placeholder-[#555555] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase text-[#888888]">
                      {t.checkout.stateRegion}
                    </label>
                    <input
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      placeholder={t.checkout.stateRegionPlaceholder}
                      className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs placeholder-[#555555] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase text-[#888888]">
                      {t.checkout.postalCode}
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder={t.checkout.postalCodePlaceholder}
                      className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs placeholder-[#555555] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A0A0A0]">
                    {t.checkout.projectDetails}
                  </label>
                  <textarea
                    rows={3}
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder={t.checkout.projectDetailsPlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#5E0ED7] text-white text-xs sm:text-sm placeholder-[#555555] focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* PAYMENT OPTIONS SELECTOR */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-[rgba(255,255,255,0.035)] border border-white/10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
                <div className="space-y-1 pb-4 border-b border-white/10">
                  <h2 className="text-sm font-mono font-black tracking-widest text-white uppercase flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#5E0ED7]" />
                    <span>{t.checkout.paymentOptionsTitle}</span>
                  </h2>
                  <p className="text-[11px] text-[#777777] font-medium uppercase tracking-wide">
                    {t.checkout.paymentOptionsSubtitle}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* UPI Option (Highlighted for India) */}
                  <div
                    onClick={() => setSelectedMethod('upi')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedMethod === 'upi'
                        ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        selectedMethod === 'upi' ? 'border-[#5E0ED7]' : 'border-white/30'
                      }`}
                    >
                      {selectedMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold text-white uppercase">
                          {t.checkout.upi}
                        </span>
                        {selectedCountry === 'IN' && (
                          <span className="text-[9px] font-mono font-black px-2 py-0.5 rounded-full bg-[#5E0ED7] text-white">
                            INSTANT
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#888888]">{t.checkout.upiDesc}</p>
                      {selectedMethod === 'upi' && (
                        <div className="pt-2">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder={t.checkout.upiPlaceholder}
                            className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono placeholder-[#555555] focus:outline-none"
                          />
                          {errors.upiId && (
                            <p className="text-[10px] text-red-400 font-mono mt-1">{errors.upiId}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Cards Option */}
                  <div
                    onClick={() => setSelectedMethod('cards')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedMethod === 'cards'
                        ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        selectedMethod === 'cards' ? 'border-[#5E0ED7]' : 'border-white/30'
                      }`}
                    >
                      {selectedMethod === 'cards' && <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold text-white uppercase">
                          {t.checkout.cards}
                        </span>
                        <div className="flex items-center gap-1.5 opacity-80">
                          <CreditCard className="w-4 h-4 text-[#CCCCCC]" />
                        </div>
                      </div>
                      <p className="text-[11px] text-[#888888]">{t.checkout.cardsDesc}</p>
                      {selectedMethod === 'cards' && (
                        <div className="pt-3 space-y-2">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="4000 1234 5678 9010"
                            maxLength={19}
                            className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono placeholder-[#555555] focus:outline-none"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="MM / YY"
                              maxLength={5}
                              className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono placeholder-[#555555] focus:outline-none"
                            />
                            <input
                              type="password"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="CVV"
                              maxLength={4}
                              className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono placeholder-[#555555] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Net Banking */}
                  <div
                    onClick={() => setSelectedMethod('netBanking')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedMethod === 'netBanking'
                        ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        selectedMethod === 'netBanking' ? 'border-[#5E0ED7]' : 'border-white/30'
                      }`}
                    >
                      {selectedMethod === 'netBanking' && <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <span className="text-xs sm:text-sm font-bold text-white uppercase block">
                        {t.checkout.netBanking}
                      </span>
                      <p className="text-[11px] text-[#888888]">{t.checkout.netBankingDesc}</p>
                    </div>
                  </div>

                  {/* Digital Wallets */}
                  <div
                    onClick={() => setSelectedMethod('wallets')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedMethod === 'wallets'
                        ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        selectedMethod === 'wallets' ? 'border-[#5E0ED7]' : 'border-white/30'
                      }`}
                    >
                      {selectedMethod === 'wallets' && <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <span className="text-xs sm:text-sm font-bold text-white uppercase block">
                        {t.checkout.wallets}
                      </span>
                      <p className="text-[11px] text-[#888888]">{t.checkout.walletsDesc}</p>
                    </div>
                  </div>

                  {/* International Wire */}
                  <div
                    onClick={() => setSelectedMethod('internationalWire')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedMethod === 'internationalWire'
                        ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.25)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        selectedMethod === 'internationalWire' ? 'border-[#5E0ED7]' : 'border-white/30'
                      }`}
                    >
                      {selectedMethod === 'internationalWire' && <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <span className="text-xs sm:text-sm font-bold text-white uppercase block">
                        {t.checkout.internationalWire}
                      </span>
                      <p className="text-[11px] text-[#888888]">{t.checkout.internationalWireDesc}</p>
                    </div>
                  </div>
                </div>

                {/* Security statement */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-start gap-3 text-[11px] text-[#888888] leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                  <span>{t.checkout.securityNotice}</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary & Checkout Trigger (5 cols) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="p-7 sm:p-9 rounded-[32px] bg-[rgba(255,255,255,0.04)] border-2 border-[#5E0ED7]/50 backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 gap-2">
                  <span className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                    {t.checkout.orderSummary}
                  </span>
                  <CountryCurrencySelector compact />
                </div>

                {/* Plan Details */}
                <div className="space-y-2 pb-4 border-b border-white/10">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#777777] uppercase">
                    {t.checkout.selectedPlan}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight font-['Inter',sans-serif]">
                    {t.pricing[planDetails.nameKey] || planDetails.id.toUpperCase()}
                  </h3>
                  <p className="text-xs text-[#5E0ED7] font-bold uppercase tracking-wide">
                    {t.pricing[planDetails.subtitleKey] || ''}
                  </p>
                </div>

                {/* Financial Breakdown */}
                <div className="space-y-3.5 pb-6 border-b border-white/10 text-xs sm:text-sm">
                  {/* ORIGINAL PRICE */}
                  <div className="flex justify-between items-center text-[#888888]">
                    <span className="font-mono uppercase tracking-wider font-bold">ORIGINAL PRICE</span>
                    <span className="font-mono font-bold text-white text-sm sm:text-base">
                      {appliedDiscount?.formattedOriginal || formatIndianCurrency(planDetails.rawPrice, countryConfig.symbol)}
                    </span>
                  </div>

                  {/* DISCOUNT OR PERCENTAGE DISCOUNT */}
                  {appliedDiscount && (
                    <div className="flex justify-between items-center text-[#5E0ED7]">
                      <span className="font-mono font-black uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {appliedDiscount.appliedLabel}
                      </span>
                      <span className="font-mono font-black text-sm sm:text-base">
                        −{appliedDiscount.formattedDiscount}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-[#888888] font-mono uppercase">{t.checkout.currency}</span>
                    <span className="font-mono font-bold text-white">{countryConfig.currency}</span>
                  </div>

                  {/* Promo Code Input & Management */}
                  <div className="pt-2">
                    {appliedDiscount ? (
                      <div className="p-3 rounded-xl bg-[#5E0ED7]/15 border border-[#5E0ED7]/40 flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-2 text-white">
                          <CheckCircle2 className="w-4 h-4 text-[#5E0ED7]" />
                          <div>
                            <div className="font-black text-white">{appliedDiscount.code}</div>
                            <div className="text-[10px] text-[#5E0ED7] font-bold uppercase">
                              {appliedDiscount.appliedLabel} ACTIVE
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemovePromo}
                          className="text-[10px] text-neutral-400 hover:text-white uppercase font-bold underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="ENTER PROMO CODE"
                            className="flex-1 px-3.5 py-2.5 text-xs bg-white/[0.04] border border-white/15 focus:border-[#5E0ED7] rounded-xl text-white uppercase placeholder:text-neutral-500 font-mono outline-none tracking-wider font-bold transition-colors"
                          />
                          <button
                            type="submit"
                            disabled={isValidatingPromo}
                            className="px-4 py-2.5 bg-[#5E0ED7] hover:bg-[#4d0bb5] disabled:bg-neutral-800 text-white text-xs font-mono font-black uppercase rounded-xl transition-all cursor-pointer shadow-[0_0_15px_rgba(94,14,215,0.3)]"
                          >
                            {isValidatingPromo ? 'CHECKING...' : 'APPLY'}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Error Feedback Messages */}
                    {promoError && (
                      <div className="mt-2 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono space-y-1">
                        <div className="flex items-center gap-1.5 font-bold uppercase">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{promoError}</span>
                        </div>
                        {promoError === 'FEEDBACK REQUIRED TO CLAIM THIS OFFER' && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => navigate('/feedback#submit-review')}
                              className="text-[11px] text-white hover:text-[#5E0ED7] underline font-sans font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <span>Submit your review to unlock this discount code</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Success Feedback */}
                    {promoSuccess && (
                      <div className="mt-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-1.5 font-bold uppercase">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{promoSuccess}</span>
                      </div>
                    )}
                  </div>

                  {/* FINAL PRICE */}
                  <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                    <div>
                      <span className="text-xs font-mono font-black text-white uppercase block">
                        FINAL PRICE
                      </span>
                      <span className="text-[10px] text-[#777777] font-mono uppercase">
                        {appliedDiscount ? `CODE ${appliedDiscount.code} APPLIED` : 'STANDARD TIER RATE'}
                      </span>
                    </div>
                    <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                      {appliedDiscount?.formattedFinal || formatIndianCurrency(planDetails.rawPrice, countryConfig.symbol)}
                    </span>
                  </div>
                </div>

                {/* Offer notice badge if active */}
                {appliedDiscount && (
                  <div className="p-3.5 rounded-xl bg-[#5E0ED7]/15 border border-[#5E0ED7]/40 text-left space-y-1">
                    <span className="text-[10px] font-mono font-black text-[#5E0ED7] uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      DISCOUNT PRIVILEGE ACTIVATED
                    </span>
                    <p className="text-[11px] text-[#DDDDDD] font-medium leading-snug">
                      Promotional code {appliedDiscount.code} is applied. You are saving {appliedDiscount.formattedDiscount} on this order.
                    </p>
                  </div>
                )}

                {/* Payment Gateway Error Alert */}
                {paymentError && (
                  <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="font-bold uppercase block">PAYMENT NOTICE</span>
                      <span className="leading-relaxed block">{paymentError}</span>
                    </div>
                  </div>
                )}

                {/* Proceed Button */}
                <button
                  id="checkout-proceed-btn"
                  onClick={handleProceedPayment}
                  disabled={isProcessing}
                  className="w-full py-4 sm:py-5 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] disabled:bg-[#333333] text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase border border-[#5E0ED7] shadow-[0_10px_35px_rgba(94,14,215,0.5)] flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-[0.98]"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{t.checkout.processing}</span>
                    </span>
                  ) : (
                    <>
                      <span>{t.checkout.proceedPayment}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <span className="text-[10px] font-mono text-[#666666] uppercase tracking-wider block">
                    {t.checkout.gatewayNotice}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
