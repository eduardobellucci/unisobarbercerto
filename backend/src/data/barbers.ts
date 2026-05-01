import type { Barber } from "../types";

export const barbers: Barber[] = [
  {
    id: "b1",
    name: "Rafael Santos",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    description: "Especialista em degradê e acabamento preciso, com foco em estilo urbano.",
    specialties: ["Degradê", "Barba", "Pigmentação"],
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: "b2",
    name: "Lucas Oliveira",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    description: "Cortes sociais e hidratação com atendimento rápido e pontual.",
    specialties: ["Corte Social", "Hidratação", "Sobrancelha"],
    rating: 4.6,
    reviewCount: 98,
  },
  {
    id: "b3",
    name: "André Costa",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    description: "Trabalha com navalhado e design para cabelos afro e cacheados.",
    specialties: ["Navalhado", "Afro", "Design"],
    rating: 4.7,
    reviewCount: 87,
  },
  {
    id: "b4",
    name: "Bruno Almeida",
    photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
    description: "Especialista em cortes clássicos e atendimento familiar.",
    specialties: ["Corte Clássico", "Corte Infantil", "Barba"],
    rating: 4.5,
    reviewCount: 73,
  },
];

