export interface Review {
  id: number;
  name: string;
  description: string;
  comment: string;
  rating: number;
  initials: string;
  avatarColor?: string;
  highlighted?: boolean;
}