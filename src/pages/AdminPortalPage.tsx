import React, { useState, useEffect } from 'react';
import { adminApi, AdminUser } from '../services/adminApi';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminDashboard } from '../components/admin/AdminDashboard';

export const AdminPortalPage: React.FC = () => {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function verify() {
      try {
        const session = await adminApi.checkSession();
        if (isMounted) {
          if (session.authenticated && session.user) {
            setCurrentUser(session.user);
          } else {
            setCurrentUser(null);
          }
        }
      } catch (err) {
        if (isMounted) setCurrentUser(null);
      } finally {
        if (isMounted) setCheckingAuth(false);
      }
    }
    verify();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLoginSuccess = (user: AdminUser) => {
    setCurrentUser(user);
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setCurrentUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen w-full bg-[#030303] flex items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-2 border-[#5E0ED7] border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="text-xs uppercase tracking-widest text-neutral-400">
            CHECKING OWNER AUTHORIZATION...
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
};
