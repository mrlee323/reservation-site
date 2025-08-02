"use client";

import { Header } from "@/components/layout/Header";

// 임시 예약 데이터
const reservations = [
  {
    id: "1",
    serviceName: "헤어컷",
    date: "2024-08-15",
    time: "14:00",
    status: "confirmed" as const,
    price: 30000
  },
  {
    id: "2",
    serviceName: "마사지",
    date: "2024-08-20",
    time: "16:00",
    status: "pending" as const,
    price: 80000
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "confirmed":
      return "확정";
    case "pending":
      return "대기중";
    case "cancelled":
      return "취소됨";
    default:
      return "알 수 없음";
  }
};

export default function ReservationsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">예약 내역</h1>
        
        <div className="space-y-4">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {reservation.serviceName}
                  </h3>
                  <p className="text-gray-600">
                    {reservation.date} {reservation.time}
                  </p>
                  <p className="text-blue-600 font-semibold mt-1">
                    {reservation.price.toLocaleString()}원
                  </p>
                </div>
                
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                  {getStatusText(reservation.status)}
                </span>
              </div>
              
              <div className="mt-4 flex space-x-2">
                <button className="text-blue-600 hover:text-blue-800 text-sm">
                  상세보기
                </button>
                {reservation.status === "pending" && (
                  <button className="text-red-600 hover:text-red-800 text-sm">
                    취소하기
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {reservations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">예약 내역이 없습니다.</p>
          </div>
        )}
      </main>
    </div>
  );
}
