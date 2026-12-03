import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  ALL_INTERESTS,
  INITIAL_EVENTS,
  INITIAL_FRIENDS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER_PROFILE,
  ORGANIZERS,
} from '../data/mockData';
import {
  CategoryKey,
  EventItem,
  FilterState,
  FriendItem,
  InterestTag,
  MessageThread,
  NotificationItem,
  Organizer,
  ReviewItem,
  TicketRecord,
  UserProfile,
} from '../types';
import { ASSETS } from '../assetsMap';

export const DEFAULT_FILTER: FilterState = {
  categories: ['sports', 'art'],
  timePreset: 'tomorrow',
  customDateLabel: null,
  location: 'New York, USA',
  priceMin: 20,
  priceMax: 120,
};

export type DrawerModalType =
  | 'messages'
  | 'contact'
  | 'settings'
  | 'help'
  | 'upgrade'
  | null;

interface AppContextValue {
  events: EventItem[];
  bookmarkedIds: string[];
  toggleBookmark: (eventId: string) => void;
  isBookmarked: (eventId: string) => boolean;

  followedOrganizerIds: string[];
  toggleFollowOrganizer: (organizerId: string) => void;
  isFollowingOrganizer: (organizerId: string) => boolean;
  organizers: Record<string, Organizer>;
  addOrganizerReview: (organizerId: string, rating: number, comment: string) => void;

  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  selectedHomeCategory: CategoryKey | null;
  setSelectedHomeCategory: (cat: CategoryKey | null) => void;

  filter: FilterState;
  filterActive: boolean;
  applyFilter: (next: FilterState) => void;
  resetFilter: () => void;

  notifications: NotificationItem[];
  unreadNotificationsCount: number;
  respondToNotification: (id: string, status: 'accepted' | 'rejected') => void;
  clearNotifications: () => void;
  restoreNotifications: () => void;
  markAllNotificationsRead: () => void;

  friends: FriendItem[];
  toggleFriendSelection: (id: string) => void;
  sendInvites: () => void;

  userProfile: UserProfile;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  toggleUserInterest: (interest: InterestTag) => void;

  tickets: TicketRecord[];
  buyTicket: (eventId: string, quantity: number) => void;
  createEvent: (input: {
    title: string;
    category: CategoryKey;
    venueName: string;
    address: string;
    dateLabel: string;
    timeRange: string;
    price: number;
    about: string;
  }) => EventItem;

  messages: MessageThread[];
  unreadMessagesCount: number;
  sendMessageToThread: (threadId: string, text: string) => void;
  startConversationWithOrganizer: (organizer: Organizer) => string;

  // Global overlays
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  filterModalVisible: boolean;
  setFilterModalVisible: (visible: boolean) => void;
  inviteModalVisible: boolean;
  setInviteModalVisible: (visible: boolean) => void;
  shareEvent: EventItem | null;
  setShareEvent: (event: EventItem | null) => void;
  locationModalVisible: boolean;
  setLocationModalVisible: (visible: boolean) => void;
  createEventModalVisible: boolean;
  setCreateEventModalVisible: (visible: boolean) => void;
  drawerModal: DrawerModalType;
  setDrawerModal: (modal: DrawerModalType) => void;
  activeChatThreadId: string | null;
  setActiveChatThreadId: (id: string | null) => void;

  // Auth / session
  isSignedIn: boolean;
  signIn: (email?: string, name?: string) => void;
  signOut: () => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['evt-1', 'evt-2']);
  const [followedOrganizerIds, setFollowedOrganizerIds] = useState<string[]>([]);
  const [organizers, setOrganizers] = useState<Record<string, Organizer>>(ORGANIZERS);

  const [selectedLocation, setSelectedLocation] = useState<string>('New York, USA');
  const [selectedHomeCategory, setSelectedHomeCategory] = useState<CategoryKey | null>(null);
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [filterActive, setFilterActive] = useState<boolean>(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [friends, setFriends] = useState<FriendItem[]>(INITIAL_FRIENDS);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [messages, setMessages] = useState<MessageThread[]>(INITIAL_MESSAGES);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [shareEvent, setShareEvent] = useState<EventItem | null>(null);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [createEventModalVisible, setCreateEventModalVisible] = useState(false);
  const [drawerModal, setDrawerModal] = useState<DrawerModalType>(null);
  const [activeChatThreadId, setActiveChatThreadId] = useState<string | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const toggleBookmark = useCallback(
    (eventId: string) => {
      setBookmarkedIds((prev) => {
        const exists = prev.includes(eventId);
        showToast(exists ? 'Removed from bookmarks' : 'Saved to bookmarks');
        return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      });
    },
    [showToast]
  );

  const isBookmarked = useCallback(
    (eventId: string) => bookmarkedIds.includes(eventId),
    [bookmarkedIds]
  );

  const toggleFollowOrganizer = useCallback(
    (organizerId: string) => {
      setFollowedOrganizerIds((prev) => {
        const isFollowing = prev.includes(organizerId);
        setOrganizers((curr) => {
          const target = curr[organizerId];
          if (!target) return curr;
          return {
            ...curr,
            [organizerId]: {
              ...target,
              followersCount: target.followersCount + (isFollowing ? -1 : 1),
            },
          };
        });
        showToast(isFollowing ? 'Unfollowed organizer' : 'Following organizer');
        return isFollowing ? prev.filter((id) => id !== organizerId) : [...prev, organizerId];
      });
    },
    [showToast]
  );

  const isFollowingOrganizer = useCallback(
    (organizerId: string) => followedOrganizerIds.includes(organizerId),
    [followedOrganizerIds]
  );

  const addOrganizerReview = useCallback(
    (organizerId: string, rating: number, comment: string) => {
      const newReview: ReviewItem = {
        id: `rev-${Date.now()}`,
        authorName: userProfile.name,
        avatar: userProfile.avatar,
        date: 'Today',
        rating,
        comment,
      };
      setOrganizers((prev) => {
        const target = prev[organizerId];
        if (!target) return prev;
        return {
          ...prev,
          [organizerId]: {
            ...target,
            reviews: [newReview, ...target.reviews],
          },
        };
      });
      showToast('Review submitted!');
    },
    [showToast, userProfile.avatar, userProfile.name]
  );

  const applyFilter = useCallback(
    (next: FilterState) => {
      setFilter(next);
      setFilterActive(true);
      setSelectedLocation(next.location);
      setFilterModalVisible(false);
      showToast('Filters applied');
    },
    [showToast]
  );

  const resetFilter = useCallback(() => {
    setFilter({
      categories: [],
      timePreset: null,
      customDateLabel: null,
      location: 'New York, USA',
      priceMin: 0,
      priceMax: 200,
    });
    setFilterActive(false);
    setSelectedHomeCategory(null);
    showToast('Filters reset');
  }, [showToast]);

  const respondToNotification = useCallback(
    (id: string, status: 'accepted' | 'rejected') => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, status, unread: false } : n))
      );
      showToast(status === 'accepted' ? 'Invitation accepted!' : 'Invitation declined');
    },
    [showToast]
  );

  const clearNotifications = useCallback(() => {
    setNotifications([]);
    showToast('All notifications cleared');
  }, [showToast]);

  const restoreNotifications = useCallback(() => {
    setNotifications(INITIAL_NOTIFICATIONS);
    showToast('Sample notifications restored');
  }, [showToast]);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All caught up');
  }, [showToast]);

  const toggleFriendSelection = useCallback((id: string) => {
    setFriends((prev) =>
      prev.map((f) => (f.id === id ? { ...f, selected: !f.selected } : f))
    );
  }, []);

  const sendInvites = useCallback(() => {
    const count = friends.filter((f) => f.selected).length;
    setInviteModalVisible(false);
    showToast(count > 0 ? `Invited ${count} friend${count > 1 ? 's' : ''}!` : 'Select friends to invite');
  }, [friends, showToast]);

  const updateUserProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setUserProfile((prev) => ({ ...prev, ...patch }));
      showToast('Profile updated');
    },
    [showToast]
  );

  const toggleUserInterest = useCallback((interest: InterestTag) => {
    setUserProfile((prev) => {
      const exists = prev.interests.some((i) => i.id === interest.id);
      if (exists && prev.interests.length <= 1) return prev;
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i.id !== interest.id)
          : [...prev.interests, interest],
      };
    });
  }, []);

  const buyTicket = useCallback(
    (eventId: string, quantity: number) => {
      const event = events.find((e) => e.id === eventId);
      if (!event) return;
      const record: TicketRecord = {
        id: `tkt-${Date.now()}`,
        eventId,
        quantity,
        totalPaid: event.price * quantity,
        purchasedAt: new Date().toLocaleDateString(),
      };
      setTickets((prev) => [record, ...prev]);
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId ? { ...e, attendeesCount: e.attendeesCount + quantity } : e
        )
      );
      showToast(`Purchased ${quantity} ticket${quantity > 1 ? 's' : ''}!`);
    },
    [events, showToast]
  );

  const createEvent = useCallback(
    (input: {
      title: string;
      category: CategoryKey;
      venueName: string;
      address: string;
      dateLabel: string;
      timeRange: string;
      price: number;
      about: string;
    }): EventItem => {
      const categoryImageMap: Record<CategoryKey, any> = {
        music: ASSETS.eventJazz,
        art: ASSETS.eventWomensLeadership,
        food: ASSETS.eventKidsSafe,
        sports: ASSETS.eventSneakerJimi,
      };
      const newEvent: EventItem = {
        id: `evt-${Date.now()}`,
        title: input.title,
        shortTitle: input.title.length > 21 ? `${input.title.slice(0, 19)}...` : input.title,
        category: input.category,
        dateDay: '18',
        dateMonth: 'JUNE',
        fullDate: input.dateLabel || '18 June, 2021',
        dayTimeLine: `${(input.dateLabel || '18 JUN').toUpperCase()} - 6:00 PM`,
        compactDateLine: `${input.dateLabel || 'Fri, Jun 18'} • 6:00 PM`,
        calendarDay: 15,
        calendarMonthKey: '2021-03',
        timeRange: input.timeRange || 'Friday, 6:00PM - 9:00PM',
        venueName: input.venueName || 'Central Hub',
        address: input.address || selectedLocation,
        city: selectedLocation,
        price: input.price,
        attendeesCount: 1,
        image: categoryImageMap[input.category] || ASSETS.eventGalaMusic,
        coverImage: ASSETS.eventConcertCover,
        organizerId: 'org-ashfak',
        about: input.about || 'Community event created on EventHub.',
        coordinate: {
          latitude: 40.7484 + (Math.random() - 0.5) * 0.015,
          longitude: -73.9857 + (Math.random() - 0.5) * 0.015,
        },
        isUpcoming: true,
        isFeatured: true,
        isNearby: true,
      };
      setEvents((prev) => [newEvent, ...prev]);
      showToast('Event published!');
      return newEvent;
    },
    [selectedLocation, showToast]
  );

  const sendMessageToThread = useCallback((threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: trimmed,
              time: 'Just now',
              unreadCount: 0,
              messages: [
                ...t.messages,
                { id: `m-${Date.now()}`, fromMe: true, text: trimmed, time: 'Just now' },
              ],
            }
          : t
      )
    );
  }, []);

  const startConversationWithOrganizer = useCallback(
    (organizer: Organizer) => {
      const existing = messages.find((m) => m.senderName === organizer.name);
      if (existing) {
        setActiveChatThreadId(existing.id);
        setDrawerModal('messages');
        return existing.id;
      }
      const newThread: MessageThread = {
        id: `msg-${Date.now()}`,
        senderName: organizer.name,
        avatar: organizer.avatar,
        lastMessage: 'Start a conversation...',
        time: 'Now',
        unreadCount: 0,
        messages: [
          {
            id: `m-${Date.now()}`,
            fromMe: false,
            text: `Hi! Feel free to ask anything about my upcoming events.`,
            time: 'Now',
          },
        ],
      };
      setMessages((prev) => [newThread, ...prev]);
      setActiveChatThreadId(newThread.id);
      setDrawerModal('messages');
      return newThread.id;
    },
    [messages]
  );

  const signIn = useCallback((email?: string, name?: string) => {
    if (email || name) {
      setUserProfile((prev) => ({
        ...prev,
        email: email || prev.email,
        name: name || prev.name,
      }));
    }
    setIsSignedIn(true);
  }, []);

  const signOut = useCallback(() => {
    setDrawerOpen(false);
    setDrawerModal(null);
    setIsSignedIn(false);
  }, []);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const unreadMessagesCount = useMemo(
    () => messages.reduce((sum, m) => sum + m.unreadCount, 0),
    [messages]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      events,
      bookmarkedIds,
      toggleBookmark,
      isBookmarked,
      followedOrganizerIds,
      toggleFollowOrganizer,
      isFollowingOrganizer,
      organizers,
      addOrganizerReview,
      selectedLocation,
      setSelectedLocation,
      selectedHomeCategory,
      setSelectedHomeCategory,
      filter,
      filterActive,
      applyFilter,
      resetFilter,
      notifications,
      unreadNotificationsCount,
      respondToNotification,
      clearNotifications,
      restoreNotifications,
      markAllNotificationsRead,
      friends,
      toggleFriendSelection,
      sendInvites,
      userProfile,
      updateUserProfile,
      toggleUserInterest,
      tickets,
      buyTicket,
      createEvent,
      messages,
      unreadMessagesCount,
      sendMessageToThread,
      startConversationWithOrganizer,
      drawerOpen,
      setDrawerOpen,
      filterModalVisible,
      setFilterModalVisible,
      inviteModalVisible,
      setInviteModalVisible,
      shareEvent,
      setShareEvent,
      locationModalVisible,
      setLocationModalVisible,
      createEventModalVisible,
      setCreateEventModalVisible,
      drawerModal,
      setDrawerModal,
      activeChatThreadId,
      setActiveChatThreadId,
      isSignedIn,
      signIn,
      signOut,
      toastMessage,
      showToast,
    }),
    [
      events,
      bookmarkedIds,
      toggleBookmark,
      isBookmarked,
      followedOrganizerIds,
      toggleFollowOrganizer,
      isFollowingOrganizer,
      organizers,
      addOrganizerReview,
      selectedLocation,
      selectedHomeCategory,
      filter,
      filterActive,
      applyFilter,
      resetFilter,
      notifications,
      unreadNotificationsCount,
      respondToNotification,
      clearNotifications,
      restoreNotifications,
      markAllNotificationsRead,
      friends,
      toggleFriendSelection,
      sendInvites,
      userProfile,
      updateUserProfile,
      toggleUserInterest,
      tickets,
      buyTicket,
      createEvent,
      messages,
      unreadMessagesCount,
      sendMessageToThread,
      startConversationWithOrganizer,
      drawerOpen,
      filterModalVisible,
      inviteModalVisible,
      shareEvent,
      locationModalVisible,
      createEventModalVisible,
      drawerModal,
      activeChatThreadId,
      isSignedIn,
      signIn,
      signOut,
      toastMessage,
      showToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
};
