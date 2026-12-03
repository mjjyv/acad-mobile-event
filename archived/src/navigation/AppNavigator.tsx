import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppDrawer } from '../components/AppDrawer';
import { BottomTabBar } from '../components/BottomTabBar';
import { CreateEventModal } from '../components/CreateEventModal';
import { FilterModal } from '../components/FilterModal';
import { InviteFriendModal } from '../components/InviteFriendModal';
import { LocationPickerModal } from '../components/LocationPickerModal';
import { ShareModal } from '../components/ShareModal';
import { ToastBanner } from '../components/ToastBanner';
import { useApp } from '../context/AppContext';
import { BookmarksScreen } from '../screens/BookmarksScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { DrawerExtrasModal } from '../screens/DrawerExtrasModal';
import { EventDetailsScreen } from '../screens/EventDetailsScreen';
import { EventsScreen } from '../screens/EventsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MapScreen } from '../screens/MapScreen';
import { MyProfileScreen } from '../screens/MyProfileScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { OrganizerProfileScreen } from '../screens/OrganizerProfileScreen';
import { ResetPasswordScreen } from '../screens/ResetPasswordScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { SeeAllEventsScreen } from '../screens/SeeAllEventsScreen';
import { SignInScreen } from '../screens/SignInScreen';
import { SignUpScreen } from '../screens/SignUpScreen';
import { SplashScreen } from '../screens/SplashScreen';
import { VerificationScreen } from '../screens/VerificationScreen';
import { MainTabParamList, RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabsNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Explore" component={HomeScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={MyProfileScreen} />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { isSignedIn } = useApp();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();

  const handleDrawerNavigate = (route: 'Profile' | 'Calendar' | 'Bookmarks') => {
    if (!navigationRef.isReady()) return;
    if (route === 'Profile') {
      navigationRef.navigate('MainTabs', { screen: 'Profile' });
    } else if (route === 'Calendar') {
      navigationRef.navigate('Calendar');
    } else if (route === 'Bookmarks') {
      navigationRef.navigate('Bookmarks');
    }
  };

  return (
    <NavigationContainer ref={navigationRef}>
      {isSignedIn ? (
        <AppDrawer onNavigate={handleDrawerNavigate}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={MainTabsNavigator} />
            <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
            <Stack.Screen
              name="OrganizerProfile"
              component={OrganizerProfileScreen}
            />
            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name="SeeAllEvents" component={SeeAllEventsScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
            <Stack.Screen name="Calendar" component={CalendarScreen} />
          </Stack.Navigator>

          {/* Global Interactive Bottom Sheets & Modals */}
          <FilterModal />
          <InviteFriendModal />
          <ShareModal />
          <LocationPickerModal />
          <CreateEventModal />
          <DrawerExtrasModal />
          <ToastBanner />
        </AppDrawer>
      ) : (
        <>
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="Verification" component={VerificationScreen} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          </Stack.Navigator>
          <ToastBanner />
        </>
      )}
    </NavigationContainer>
  );
};
