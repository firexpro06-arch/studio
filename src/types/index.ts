
export type GameType = 'Free Fire' | 'BGMI' | 'COC' | 'Other Games';
export type LoginType = 'Facebook Linked' | 'Google Linked' | 'Twitter/VK Linked';

export interface GameAccount {
  id: string;
  gameName: GameType;
  title: string;
  price: number;
  level: number;
  isVerified: boolean;
  images: string[];
  description: string;
  sellerName: string;
  sellerId?: string;
  createdAt: any; // Can be a Firestore Timestamp or a string/Date
  rank?: string;
  skins?: number;
  loginType: LoginType;
}
