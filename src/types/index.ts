
export type GameType = 'Free Fire' | 'BGMI';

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
  createdAt: string;
  rank?: string;
  skins?: number;
}
