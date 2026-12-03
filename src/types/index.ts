import { ImageSourcePropType } from 'react-native';
import { NavigatorScreenParams } from '@react-navigation/native';

export type CategoryKey = 'sports' | 'music' | 'food' | 'art';

export type TimePreset = 'today' | 'tomorrow' | 'this_week';

export interface CategoryItem {
  key: CategoryKey;
  label: string;
  color: string;
  iconName: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  avatar: ImageSourcePropType;
  date: string;
  rating: number;
  comment: string;
}

export interface Organizer {
  id: string;
  name: string;
  role: string;
  avatar: ImageSourcePropType;
  followingCount: number;
  followersCount: number;
  about: string;
  reviews: ReviewItem[];
}

export interface EventItem {
  id: string;
  title: string;
  shortTitle?: string;
  category: CategoryKey;
  dateDay: string;
  dateMonth: string;
  fullDate: string;
  dayTimeLine: string;
  compactDateLine: string;
  timeTag: TimePreset;
  calendarDay: number;
  timeRange: string;
  venueName: string;
  address: string;
  city: string;
  price: number;
  attendeesCount: number;
  image: ImageSourcePropType;
  coverImage?: ImageSourcePropType;
  organizerId: string;
  about: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
  isUpcoming: boolean;
  isFeatured?: boolean;
  isNearby?: boolean;
}

export interface NotificationItem {
  id: string;
  actorName: string;
  avatar: ImageSourcePropType;
  actionText: string;
  eventTitle?: string;
  eventId?: string;
  timeLabel: string;
  type: 'invite' | 'follow' | 'like' | 'join';
  status?: 'pending' | 'accepted' | 'rejected';
  unread?: boolean;
}

export interface FriendItem {
  id: string;
  name: string;
  followersText: string;
  avatar: ImageSourcePropType;
  selected?: boolean;
}

export interface MessageThread {
  id: string;
  senderName: string;
  avatar: ImageSourcePropType;
  lastMessage: string;
  time: string;
  unreadCount: number;
  messages: { id: string; fromMe: boolean; text: string; time: string }[];
}

export interface FilterState {
  categories: CategoryKey[];
  timePreset: TimePreset | 'custom' | null;
  customDateLabel: string | null;
  location: string;
  priceMin: number;
  priceMax: number;
}

export interface InterestTag {
  id: string;
  label: string;
  color: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: ImageSourcePropType;
  following: number;
  followers: number;
  about: string;
  interests: InterestTag[];
}

export interface TicketRecord {
  id: string;
  eventId: string;
  tier: 'Standard' | 'VIP';
  quantity: number;
  totalPaid: number;
  purchasedAt: string;
}

export interface CityLocation {
  name: string;
  latitude: number;
  longitude: number;
}

export type MainTabParamList = {
  Explore: undefined;
  Events: undefined;
  Map: { focusEventId?: string } | undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Verification: { contact?: string } | undefined;
  ResetPassword: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  EventDetails: { eventId: string };
  OrganizerProfile: { organizerId: string };
  Search: undefined;
  SeeAllEvents: { title?: string; filterType?: 'upcoming' | 'nearby' | 'all' } | undefined;
  Notifications: undefined;
  Bookmarks: undefined;
  Calendar: undefined;
};
