import { placeholderImages } from './placeholder-images.json';

const getAvatar = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || '';

export type Channel = {
  id: string;
  name: string;
  description: string;
  subscribers: number;
  totalViews: number;
  totalVideos: number;
  avatarUrl: string;
  coverUrl: string;
  metrics: { date: string; views: number; subscribers: number }[];
};

export type Watchlist = {
  id: string;
  name: string;
  channelIds: string[];
};

export const dummyChannels: Channel[] = [
  {
    id: 'tech-guru',
    name: 'TechGuru',
    description: 'Your daily dose of tech reviews, news, and tutorials. We cover everything from the latest smartphones to complex software.',
    subscribers: 1250000,
    totalViews: 350000000,
    totalVideos: 780,
    avatarUrl: getAvatar('avatar-1'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 150000 + Math.floor(Math.random() * 20000) - 10000,
      subscribers: 1250000 + (i * 150),
    })),
  },
  {
    id: 'gamer-squad',
    name: 'GamerSquad',
    description: 'Epic gameplay, walkthroughs, and live streams. Join the squad!',
    subscribers: 3400000,
    totalViews: 1200000000,
    totalVideos: 2100,
    avatarUrl: getAvatar('avatar-2'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 450000 + Math.floor(Math.random() * 50000) - 25000,
      subscribers: 3400000 + (i * 400),
    })),
  },
  {
    id: 'kitchen-creations',
    name: 'Kitchen Creations',
    description: 'Simple recipes for delicious home-cooked meals. New videos every week!',
    subscribers: 750000,
    totalViews: 95000000,
    totalVideos: 320,
    avatarUrl: getAvatar('avatar-3'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 80000 + Math.floor(Math.random() * 10000) - 5000,
      subscribers: 750000 + (i * 90),
    })),
  },
  {
    id: 'travel-vibes',
    name: 'Travel Vibes',
    description: 'Exploring the world one adventure at a time. Cinematic travel vlogs.',
    subscribers: 480000,
    totalViews: 62000000,
    totalVideos: 150,
    avatarUrl: getAvatar('avatar-4'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 120000 + Math.floor(Math.random() * 15000) - 7500,
      subscribers: 480000 + (i * 200),
    })),
  },
  {
    id: 'fit-life',
    name: 'FitLife',
    description: 'Workout routines, nutrition tips, and everything you need to live a healthier life.',
    subscribers: 1800000,
    totalViews: 250000000,
    totalVideos: 550,
    avatarUrl: getAvatar('avatar-5'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 200000 + Math.floor(Math.random() * 25000) - 12500,
      subscribers: 1800000 + (i * 300),
    })),
  },
  {
    id: 'diy-den',
    name: 'DIY Den',
    description: 'Creative DIY projects for your home and garden. Let\'s build something together!',
    subscribers: 920000,
    totalViews: 110000000,
    totalVideos: 410,
    avatarUrl: getAvatar('avatar-6'),
    coverUrl: getAvatar('channel-cover-1'),
    metrics: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
      views: 95000 + Math.floor(Math.random() * 10000) - 5000,
      subscribers: 920000 + (i * 120),
    })),
  },
];

export const dummyWatchlists: Watchlist[] = [
  {
    id: 'tech-competitors',
    name: 'Tech Competitors',
    channelIds: ['tech-guru', 'fit-life'],
  },
  {
    id: 'lifestyle-vlogs',
    name: 'Lifestyle Vlogs',
    channelIds: ['kitchen-creations', 'travel-vibes', 'diy-den'],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    channelIds: ['gamer-squad'],
  },
];
