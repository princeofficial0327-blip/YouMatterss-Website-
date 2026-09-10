import React, { useState } from 'react';
import { getInitial } from '../utils/feedbackHelper';

interface CustomerAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  lightTheme?: boolean;
}

export const CustomerAvatar: React.FC<CustomerAvatarProps> = React.memo(({
  name,
  avatarUrl,
  size = 'md',
  className = '',
  lightTheme = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const initial = getInitial(name);

  // Size dimensions
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 sm:w-16 sm:h-16 text-base sm:text-lg',
    xl: 'w-18 h-18 sm:w-20 sm:h-20 text-xl sm:text-2xl',
  }[size];

  const safeAvatarUrl = typeof avatarUrl === 'string' && avatarUrl.trim() !== '' ? avatarUrl.trim() : null;
  const hasCustomPhoto = Boolean(safeAvatarUrl && !imageFailed);

  if (hasCustomPhoto && safeAvatarUrl) {
    return (
      <div
        className={`relative shrink-0 rounded-full overflow-hidden border shadow-sm ${
          lightTheme ? 'border-neutral-300 bg-neutral-100' : 'border-white/20 bg-neutral-900 shadow-[0_4px_20px_rgba(0,0,0,0.6)]'
        } ${sizeClasses} ${className}`}
      >
        <img
          src={safeAvatarUrl}
          alt={name ? `${name} profile` : 'Customer avatar'}
          className="w-full h-full object-cover rounded-full transition-transform duration-300 hover:scale-105"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  // Clean default initial avatar (never invent a stock person's photo)
  return (
    <div
      className={`relative shrink-0 rounded-full flex items-center justify-center font-black select-none transition-all duration-300 ${
        lightTheme
          ? 'bg-neutral-100 border border-neutral-300 text-neutral-900 shadow-inner'
          : 'bg-gradient-to-b from-[#161616] to-[#0A0A0A] border border-white/15 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] ring-1 ring-[#5E0ED7]/20'
      } ${sizeClasses} ${className}`}
      aria-label={`Avatar for ${name || 'Customer'}`}
    >
      <span className="font-['Inter',sans-serif] tracking-wider text-center">
        {initial}
      </span>
      {/* Subtle luxury dot accent */}
      {!lightTheme && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#5E0ED7] border-2 border-black" />
      )}
    </div>
  );
});
