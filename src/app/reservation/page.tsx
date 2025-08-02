"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { useAtomValue } from "jotai";
import { selectedServiceAtom } from "@/stores/atoms";
import { useRouter } from "next/navigation";

export default function ReservationPage() {
  const selectedService = useAtomValue(selectedServiceAtom);
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  if (!selectedService) {
    router.push("/services");
    return null;
  }

  // 임시 시간대 데이터
  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 예약 로직 구현
    alert("예약이 완료되었습니다!");
    router.push("/reservations");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">예약하기</h1>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">선택된 서비스</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold">{selectedService.name}</h3>
              <p className="text-gray-600">{selectedService.description}</p>
              <p className="text-blue-600 font-semibold mt-2">
                {selectedService.price.toLocaleString()}원
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                날짜 선택
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                시간 선택
              </label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 border rounded-lg text-center ${
                      selectedTime === time
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              예약 완료
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
