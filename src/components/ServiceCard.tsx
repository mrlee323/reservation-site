"use client";

import { Service } from "@/types";
import { useSetAtom } from "jotai";
import { selectedServiceAtom } from "@/stores/atoms";
import { useRouter } from "next/navigation";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const setSelectedService = useSetAtom(selectedServiceAtom);
  const router = useRouter();

  const handleSelect = () => {
    setSelectedService(service);
    router.push("/reservation");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {service.name}
        </h3>
        <p className="text-gray-600 mb-4">{service.description}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">{service.duration}분</span>
          <span className="text-lg font-semibold text-blue-600">
            {service.price.toLocaleString()}원
          </span>
        </div>

        <button
          onClick={handleSelect}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          예약하기
        </button>
      </div>
    </div>
  );
}
