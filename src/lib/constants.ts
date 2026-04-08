export const APP_NAME = "Dharmik";

export const COLORS = {
  primary: "#F97316",
  primaryDark: "#EA580C",
  primaryLight: "#FDBA74",
  secondary: "#92400E",
  secondaryDark: "#78350F",
  accent: "#F59E0B",
  accentLight: "#FCD34D",
  cream: "#FFF8F0",
  card: "#FFFFFF",
  cardBorder: "#FFEDD5",
  textPrimary: "#111827",
  textSecondary: "#4B5563",
  textMuted: "#9CA3AF",
} as const;

export const STORAGE_KEYS = {
  preferences: "dharmik_preferences",
  bookmarks: "dharmik_bookmarks",
} as const;

export interface NavTab {
  id: string;
  label: string;
  labelHi: string;
  icon: string;
  path: string;
}

export const BOTTOM_NAV_TABS: NavTab[] = [
  {
    id: "home",
    label: "Home",
    labelHi: "होम",
    icon: "House",
    path: "/",
  },
  {
    id: "calendar",
    label: "Calendar",
    labelHi: "पंचांग",
    icon: "CalendarDays",
    path: "/calendar",
  },
  {
    id: "library",
    label: "Library",
    labelHi: "पुस्तकालय",
    icon: "BookOpen",
    path: "/library",
  },
  {
    id: "saved",
    label: "Saved",
    labelHi: "सहेजे",
    icon: "Heart",
    path: "/saved",
  },
  {
    id: "profile",
    label: "Profile",
    labelHi: "प्रोफ़ाइल",
    icon: "User",
    path: "/profile",
  },
];

export const DEFAULT_PREFERENCES = {
  isOnboarded: false,
  religion: "hindu",
  community: "maheshwari",
  city: "Jaipur",
  state: "Rajasthan",
  language: "hi" as const,
  notifications: {
    dailyPanchang: true,
    festivalReminder: true,
    vratReminder: true,
    morningMantra: true,
    eveningAarti: true,
  },
};

export const RELIGIONS = [
  { id: "hindu", name: "Hindu", nameHi: "हिन्दू", emoji: "🕉️" },
  { id: "jain", name: "Jain", nameHi: "जैन", emoji: "☸️" },
  { id: "sikh", name: "Sikh", nameHi: "सिख", emoji: "🙏" },
  { id: "buddhist", name: "Buddhist", nameHi: "बौद्ध", emoji: "🪷" },
];

export const CITIES = [
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Delhi", state: "Delhi" },
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Varanasi", state: "Uttar Pradesh" },
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Bangalore", state: "Karnataka" },
  { name: "Chennai", state: "Tamil Nadu" },
  { name: "Kolkata", state: "West Bengal" },
  { name: "Hyderabad", state: "Telangana" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Lucknow", state: "Uttar Pradesh" },
  { name: "Chandigarh", state: "Punjab" },
  { name: "Indore", state: "Madhya Pradesh" },
  { name: "Udaipur", state: "Rajasthan" },
  { name: "Jodhpur", state: "Rajasthan" },
  { name: "Haridwar", state: "Uttarakhand" },
  { name: "Rishikesh", state: "Uttarakhand" },
  { name: "Mathura", state: "Uttar Pradesh" },
  { name: "Ayodhya", state: "Uttar Pradesh" },
  { name: "Ujjain", state: "Madhya Pradesh" },
];
