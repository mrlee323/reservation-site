import { Header } from "@/components/layout/Header";
import { ServiceCard } from "@/components/ServiceCard";

// 임시 서비스 데이터
const services = [
  {
    id: "1",
    name: "헤어컷",
    description: "전문 스타일리스트의 맞춤형 헤어컷 서비스",
    duration: 60,
    price: 30000,
    category: "헤어",
    imageUrl: "/images/haircut.jpg"
  },
  {
    id: "2",
    name: "마사지",
    description: "편안한 마사지로 피로를 풀어드립니다",
    duration: 90,
    price: 80000,
    category: "웰빙",
    imageUrl: "/images/massage.jpg"
  },
  {
    id: "3",
    name: "네일아트",
    description: "트렌디한 네일 디자인으로 손을 아름답게",
    duration: 120,
    price: 50000,
    category: "네일",
    imageUrl: "/images/nail.jpg"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">서비스 목록</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </main>
    </div>
  );
}
