import React, { useState } from 'react';
import { ShieldCheck, Lock, User, Eye, EyeOff, ArrowRight, Sparkles, AlertTriangle } from 'lucide-react';
import { adminApi, AdminUser } from '../../services/adminApi';

interface AdminLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setErrorMessage('Please provide both username and password.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    const res = await adminApi.login(username.trim(), password);
    setIsLoading(false);

    if (res.success && res.user) {
      onLoginSuccess(res.user);
    } else {
      setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#030303] text-white flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden font-sans select-none">
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#5E0ED7]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-[400px] h-[400px] bg-[#5E0ED7]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white">
            <span className="font-black text-sm tracking-tighter font-mono">YM</span>
          </div>
          <div>
            <div className="text-xs font-black tracking-[0.25em] text-white uppercase font-mono">
              YOUMATTERS
            </div>
            <div className="text-[10px] font-mono tracking-widest text-[#888888] uppercase">
              OWNER EXECUTIVE CMS
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono tracking-wider text-[#A0A0A0] uppercase">
          <ShieldCheck className="w-3.5 h-3.5 text-[#5E0ED7]" />
          <span>PORT 3000 // SECURE GATEWAY</span>
        </div>
      </div>

      {/* Center Form Card */}
      <div className="w-full max-w-md mx-auto my-auto z-10">
        <div className="rounded-[32px] bg-[#080808]/90 border border-white/10 p-8 sm:p-10 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.95)] relative overflow-hidden">
          {/* Subtle top edge border light */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#5E0ED7]/60 to-transparent" />

          {/* Heading */}
          <div className="space-y-2 mb-8 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 text-[10px] font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
              <Lock className="w-3 h-3" />
              <span>OWNER-ONLY ACCESS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight font-mono">
              SECURITY SIGN-IN
            </h1>
            <p className="text-xs text-[#888888] font-sans">
              Enter authorized owner credentials to access the Content Management System and website controls.
            </p>
          </div>

          {/* Error Notice */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[11px] font-mono font-bold tracking-wider text-[#B8B8B8] block uppercase mb-2">
                OWNER USERNAME
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  autoComplete="username"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] focus:bg-white/[0.06] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-mono font-bold tracking-wider text-[#B8B8B8] block uppercase mb-2">
                OWNER PASSWORD
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] focus:bg-white/[0.06] outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-500 hover:text-white cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] active:scale-[0.99] text-white text-xs font-mono font-black uppercase tracking-wider transition-all duration-200 shadow-lg shadow-[#5E0ED7]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>AUTHENTICATING OWNER...</span>
                  </>
                ) : (
                  <>
                    <span>AUTHENTICATE & ENTER</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Security Notice */}
          <div className="mt-6 pt-5 border-t border-white/10 text-[11px] font-mono text-neutral-500 space-y-1">
            <p className="flex items-center gap-1.5 text-neutral-400">
              <Sparkles className="w-3 h-3 text-[#5E0ED7]" />
              HTTPONLY ENCRYPTED SESSION COOKIE
            </p>
            <p className="text-[10px] text-neutral-600">
              Unauthorized access attempts are blocked and logged. Credentials can be configured in project settings.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Status */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-5xl mx-auto text-[10px] font-mono tracking-wider text-neutral-600 uppercase z-10">
        <div>© 2026 YOUMATTERS ENTERPRISE // ALL RIGHTS RESERVED</div>
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-neutral-400">SERVER-SIDE AUTHORIZATION ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
