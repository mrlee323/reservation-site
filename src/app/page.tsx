import { Header } from "@/components/layout/Header";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            편리한 예약 서비스
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            원하는 서비스를 쉽고 빠르게 예약하세요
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
            <h3 className="text-lg font-semibold mb-2">간편한 예약</h3>
            <p className="text-gray-600">
              몇 번의 클릭으로 원하는 서비스를 예약할 수 있습니다.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">실시간 확인</h3>
            <p className="text-gray-600">
              예약 상태를 실시간으로 확인하고 관리할 수 있습니다.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">안전한 결제</h3>
            <p className="text-gray-600">
              안전하고 편리한 결제 시스템을 제공합니다.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
