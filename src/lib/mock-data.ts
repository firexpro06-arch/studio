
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
    skins: 150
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
    skins: 200
  },
  {
    id: '3',
    gameName: 'Free Fire',
    title: 'Level 65 Account with Evo Guns',
    price: 2500,
    level: 65,
    isVerified: true,
    images: [
      PlaceHolderImages[2].imageUrl,
    ],
    description: 'Decent account with AK Dragon Max and MP40 Cobra Max. Good for competitive play.',
    sellerName: 'FireBoy',
    createdAt: '2024-03-21T08:00:00Z',
    rank: 'Heroic',
    skins: 85
  },
  {
    id: '4',
    gameName: 'BGMI',
    title: 'Mythic Fashion Account',
    price: 8000,
    level: 75,
    isVerified: true,
    images: [
      PlaceHolderImages[3].imageUrl,
    ],
    description: '35+ Mythic items, Pharaoh Suit Level 4. Best for collectors.',
    sellerName: 'RoyalGaming',
    createdAt: '2024-03-18T12:00:00Z',
    rank: 'Crown',
    skins: 310
  }
];
