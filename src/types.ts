export interface Game {
  id: string;
  name: string;
  icon: string;
  color: string;
  offersCount: number;
}

export interface Offer {
  id: string;
  gameId: string;
  title: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  features: string[];
}

export interface OrderBid {
  boosterId: string;
  boosterName: string;
  amount: number;
  createdAt: string;
}

export type OrderStatus = 'review_pending' | 'pending' | 'leilao' | 'allocated' | 'in_progress' | 'completed' | 'disputed';

export interface Order {
  id: string;
  title: string;
  customer: string;
  game: string;
  status: OrderStatus;
  totalBRL: number;
  payoutBRL: number;
  basePrice?: number;
  playMode: string;
  faction: string;
  charClass: string;
  spec: string;
  ilvl: string;
  schedule: string;
  boosterId?: string;
  boosterName?: string;
  bids?: OrderBid[];
  createdAt: string;
  updatedAt: string;
}

export interface Booster {
  id: string;
  name: string;
  email: string;
  password: string;
  pix: string;
  tag: string;
  color: string;
  verified: boolean;
  completedJobs: number;
  rating: number;
  pendingBRL: number;
  releasedBRL: number;
  status: 'online' | 'offline' | 'busy';
}
