export interface Course {
  id: string;
  title: string;
  category: string;
  categoryColor?: string; // Tailwind color class for badge bg
  categoryTextColor?: string; // Tailwind color class for badge text
  image: string;
  description: string;
  instructorName: string;
  instructorAvatar: string;
  rating?: number;
  reviews?: number;
  price?: string;
  duration?: string;
  lessons?: number;
  progress?: number; // For dashboard
  status?: 'Completed' | 'In Progress'; // For dashboard
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}
