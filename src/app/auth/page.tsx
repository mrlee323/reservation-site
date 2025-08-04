"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAtomValue, useSetAtom } from "jotai";
import { authStateAtom, initializeAuthAtom } from "@/stores/authStore";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Toaster } from "react-hot-toast";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();
  const authState = useAtomValue(authStateAtom);
  const initializeAuth = useSetAtom(initializeAuthAtom);

  useEffect(() => {
    // 페이지 로드 시 저장된 인증 상태 복원
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    // 이미 로그인된 경우 메인 페이지로 리다이렉트
    if (authState.isAuthenticated) {
      router.push("/");
    }
  }, [authState.isAuthenticated, router]);

  // 로딩 중이거나 이미 인증된 경우 로딩 표시
  if (authState.isLoading || authState.isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {isLogin ? (
            <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
