'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl sm:text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
            📝 Міні-блог
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 relative z-50"
            aria-label="Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Головна
            </Link>

            {user ? (
              <>
                {isAdmin() && (
                  <Link
                    href="/admin"
                    className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                  >
                    Адмін-панель
                  </Link>
                )}
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 hidden lg:inline">
                    Привіт, <span className="font-semibold">{user.name}</span>
                    {isAdmin() && <span className="ml-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">ADMIN</span>}
                  </span>
                  <button
                    onClick={logout}
                    className="btn-secondary"
                  >
                    Вийти
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-3">
                <Link href="/login" className="btn-secondary">
                  Увійти
                </Link>
                <Link href="/register" className="btn-primary">
                  Реєстрація
                </Link>
              </div>
            )}
          </div>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 border-t">
            <div className="flex flex-col gap-1">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200 font-medium py-3 px-2 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Головна
              </Link>

              {user ? (
                <>
                  {isAdmin() && (
                    <Link
                      href="/admin"
                      className="text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200 font-medium py-3 px-2 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Адмін-панель
                    </Link>
                  )}
                  <div className="py-3 px-2 mt-2 border-t">
                    <p className="text-gray-600 text-sm mb-3">
                      Привіт, <span className="font-semibold">{user.name}</span>
                      {isAdmin() && <span className="ml-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">ADMIN</span>}
                    </p>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="btn-secondary w-full"
                    >
                      Вийти
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-3 mt-2 border-t">
                  <Link 
                    href="/login" 
                    className="btn-secondary w-full text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Увійти
                  </Link>
                  <Link 
                    href="/register" 
                    className="btn-primary w-full text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Реєстрація
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
