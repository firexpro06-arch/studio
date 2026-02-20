
import { GameAccount } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

export const MOCK_ACCOUNTS: GameAccount[] = [
  {
    id: '1',
    gameName: 'Free Fire',
    title: 'Elite Pass Season 1 Account',
    price: 4500,
    level: 72,
    isVerified: true,
    images: [
      PlaceHolderImages[0].imageUrl,
      PlaceHolderImages[2].imageUrl,
    ],
    description: 'Very rare account with all seasonal passes from S1 to S10. Includes legendary bundles and weapon skins.',
    sellerName: 'LegendGamer99',
    createdAt: '2024-03-20T10:00:00Z',
    rank: 'Grandmaster',
    skins: 150,
    loginType: 'Facebook Linked'
  },
  {
    id: '2',
    gameName: 'BGMI',
    title: 'Conqueror Season 12 + M416 Glacier',
    price: 12000,
    level: 80,
    isVerified: true,
    images: [
      PlaceHolderImages[1].imageUrl,
      PlaceHolderImages[3].imageUrl,
    ],
    description: 'Stacked BGMI account with M416 Glacier (Max), Conqueror frames, and mythic outfits. Full safe login.',
    sellerName: 'ProTraders',
    createdAt: '2024-03-19T15:30:00Z',
    rank: 'Ace Master',
    skins: 200,
    loginType: 'Google Linked'
  },
  {
    id: '3',
    gameName: 'COC',
    title: 'TH15 Max Defense + Hero Skins',
    price: 15000,
    level: 220,
    isVerified: true,
    images: [
      PlaceHolderImages[4].imageUrl,
    ],
    description: 'Town Hall 15 with maximum defenses. All heroes are max level for this TH. 3000+ War Stars.',
    sellerName: 'ClashKing',
    createdAt: '2024-03-21T09:00:00Z',
    rank: 'Legend League',
    skins: 45,
    loginType: 'Google Linked'
  },
  {
    id: '4',
    gameName: 'Other Games',
    title: 'Genshin Impact AR 55 Account',
    price: 6000,
    level: 55,
    isVerified: true,
    images: [
      PlaceHolderImages[0].imageUrl,
    ],
    description: 'AR 55 Genshin account with Raiden Shogun, Nahida, and several 5-star weapons.',
    sellerName: 'AnimeLover',
    createdAt: '2024-03-18T12:00:00Z',
    rank: 'World Level 8',
    skins: 12,
    loginType: 'Twitter/VK Linked'
  }
];
