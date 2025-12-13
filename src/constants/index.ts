// App constants and configuration

export const API_BASE_URL = 'https://clipzolanding-1022196473572.us-central1.run.app';

export const COLORS = {
  primary: '#FF4B2B',
  secondary: '#3A0CA3',
  accent: '#4CC9F0',
  background: '#F8F9FA',
  text: '#343A40',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#E9ECEF',
  success: '#28A745',
  error: '#DC3545',
  warning: '#FFC107',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  poppins: 'Poppins',
  montserrat: 'Montserrat',
};

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All Templates', icon: 'grid' },
  { id: 'festival', label: 'Festival', icon: 'gift' },
  { id: 'business', label: 'Business', icon: 'briefcase' },
  { id: 'motivational', label: 'Motivational', icon: 'trending-up' },
  { id: 'spiritual', label: 'Spiritual', icon: 'sun' },
  { id: 'news', label: 'News', icon: 'newspaper' },
  { id: 'custom', label: 'Custom', icon: 'edit' },
];

export const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

export const PRICING_PLANS = {
  free: {
    id: 'free',
    name: 'Free Plan',
    price: 0,
    period: 'forever',
    features: [
      'Basic templates',
      'Downloads with watermark',
      'Social media sharing',
      'Basic customization',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium Plan',
    price: 349,
    period: 'year',
    monthlyEquivalent: 29,
    savings: '41% savings',
    features: [
      'All free features',
      'Watermark-free downloads',
      '1000+ premium templates',
      'Business profile integration',
      'Advanced customization',
      'Priority support',
    ],
  },
  monthly: {
    id: 'monthly',
    name: 'Monthly',
    price: 49,
    period: 'month',
    features: ['Full access', 'Monthly billing'],
  },
};

export const STORAGE_KEYS = {
  USER_TOKEN: '@clipzo_user_token',
  USER_DATA: '@clipzo_user_data',
  CACHED_TEMPLATES: '@clipzo_cached_templates',
  DRAFTS: '@clipzo_drafts',
  PREFERENCES: '@clipzo_preferences',
};

export const IMAGE_DIMENSIONS = {
  instagram_post: { width: 1080, height: 1080 },
  instagram_story: { width: 1080, height: 1920 },
  facebook_post: { width: 1200, height: 630 },
  twitter_post: { width: 1200, height: 675 },
  linkedin_post: { width: 1200, height: 627 },
  youtube_thumbnail: { width: 1280, height: 720 },
};
