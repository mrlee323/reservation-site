"use client";

import Link from "next/link";
import { useAtomValue, useSetAtom } from "jotai";
import { authStateAtom, logoutAtom } from "@/stores/authStore";
import { LogOut, User } from "lucide-react";

export function Header() {
  const authState = useAtomValue(authStateAtom);
  const logout = useSetAtom(logoutAtom);

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            여행 예약
          </Link>

          <nav className="flex space-x-8">
            <Link
              href="/services"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              서비스
            </Link>
            <Link
              href="/reservations"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              예약내역
            </Link>
            {authState.isAuthenticated && authState.user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700">{authState.user.name}님</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>로그아웃</span>
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                로그인
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
