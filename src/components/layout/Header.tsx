"use client";

import Link from "next/link";
import { useAtomValue } from "jotai";
import { userAtom } from "@/stores/atoms";

export function Header() {
  const user = useAtomValue(userAtom);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            예약사이트
          </Link>

          <nav className="flex space-x-8">
            <Link
              href="/services"
              className="text-gray-600 hover:text-gray-900"
            >
              서비스
            </Link>
            <Link
              href="/reservations"
              className="text-gray-600 hover:text-gray-900"
            >
              예약내역
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">{user.name}님</span>
                <button className="text-gray-600 hover:text-gray-900">
                  로그아웃
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-gray-600 hover:text-gray-900">
                로그인
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
