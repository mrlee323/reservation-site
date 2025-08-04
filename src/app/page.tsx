import { Header } from "@/components/layout/Header";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            여행 그룹 예약 플랫폼
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            친구들과 함께 여행을 계획하고 예약하세요
          </p>

          <div className="flex justify-center space-x-4">
            <Link
              href="/services"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              서비스 보기
            </Link>
            <Link
              href="/reservations"
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              예약 내역
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">그룹 여행 계획</h3>
            <p className="text-gray-600">
              친구들과 함께 여행 일정을 계획하고 관리할 수 있습니다.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">실시간 채팅</h3>
            <p className="text-gray-600">
              그룹원들과 실시간으로 소통하며 여행 계획을 논의하세요.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">통합 예약 시스템</h3>
            <p className="text-gray-600">
              호텔, 교통수단, 액티비티를 한 곳에서 쉽게 예약하세요.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
