export interface Reservation {
  id: string;
  userId: string;
  serviceId: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  category: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  reservationId?: string;
}

export interface DateAvailability {
  date: string;
  timeSlots: TimeSlot[];
}
