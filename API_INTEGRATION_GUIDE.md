# Clipzo Mobile - API Integration Guide

Complete guide for integrating with the Clipzo backend API deployed on Google Cloud Run.

## Backend URL

```
Production: https://clipzolanding-1022196473572.us-central1.run.app
```

## API Client Architecture

The API client is implemented in `src/services/api.ts` as a singleton class using Axios with interceptors for authentication and error handling.

### Key Features

1. **Automatic Token Injection**: Auth tokens automatically added to requests
2. **Error Handling**: Centralized error handling with 401 redirect
3. **Type Safety**: Full TypeScript support with interfaces
4. **Response Parsing**: Consistent response format across all endpoints

## Authentication Flow

### 1. Login

**Endpoint**: `POST /api/auth/login`

**Request**:
```typescript
{
  email: string;
  password: string;
}
```

**Response**:
```typescript
{
  success: true,
  data: {
    user: {
      id: string;
      email: string;
      name: string;
      isPremium: boolean;
    },
    token: string;
  }
}
```

**Usage**:
```typescript
import api from '../services/api';

const handleLogin = async () => {
  try {
    const response = await api.login(email, password);
    // Token and user data automatically saved to AsyncStorage
    // useAuthStore handles state updates
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

**Store Integration** (src/store/useAuthStore.ts:25):
```typescript
login: async (email: string, password: string) => {
  const response = await api.login(email, password);
  await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, response.token);
  await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.user));
  set({ user: response.user, token: response.token, isAuthenticated: true });
}
```

### 2. Register

**Endpoint**: `POST /api/auth/register`

**Request**:
```typescript
{
  name: string;
  email: string;
  password: string;
}
```

**Response**: Same as login

**Usage**:
```typescript
const response = await api.register(name, email, password);
```

### 3. Logout

**Endpoint**: `POST /api/auth/logout`

**Usage**:
```typescript
await api.logout();
await AsyncStorage.removeItem(STORAGE_KEYS.USER_TOKEN);
await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
```

### 4. Get Current User

**Endpoint**: `GET /api/auth/me`

**Response**:
```typescript
{
  success: true,
  data: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  }
}
```

## Template APIs

### 1. Get Templates (with filtering)

**Endpoint**: `GET /api/templates`

**Query Parameters**:
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `category` (string): Filter by category (festival|business|motivational|spiritual|news|custom)
- `search` (string): Search query
- `language` (string): Filter by language (en|hi|ta|te|bn|etc.)

**Response**:
```typescript
{
  success: true,
  data: {
    templates: Template[];
    total: number;
    page: number;
    limit: number;
  }
}
```

**Usage**:
```typescript
const response = await api.getTemplates(
  1,                    // page
  20,                   // limit
  'festival',          // category (optional)
  'diwali',           // search (optional)
  'hi'                // language (optional)
);
```

**Store Integration** (src/store/useTemplateStore.ts:99):
```typescript
fetchTemplates: async () => {
  const { selectedCategory, searchQuery } = get();
  const templatesResponse = await api.getTemplates(
    1,
    100,
    selectedCategory !== 'all' ? selectedCategory : undefined,
    searchQuery || undefined
  );
  const featuredTemplates = await api.getFeaturedTemplates(6);
  set({ templates: templatesResponse.templates, featuredTemplates });
}
```

### 2. Get Template By ID

**Endpoint**: `GET /api/templates/:id`

**Response**:
```typescript
{
  success: true,
  data: {
    id: string;
    title: string;
    category: TemplateCategory;
    thumbnail: string;
    isPremium: boolean;
    tags: string[];
    language: string;
    dimensions: { width: number; height: number };
    elements: TemplateElement[];
  }
}
```

**Usage**:
```typescript
const template = await api.getTemplateById('template-123');
```

### 3. Get Featured Templates

**Endpoint**: `GET /api/templates/featured`

**Query Parameters**:
- `limit` (number): Number of templates to return (default: 6)

**Response**:
```typescript
{
  success: true,
  data: Template[]
}
```

**Usage**:
```typescript
const featuredTemplates = await api.getFeaturedTemplates(6);
```

## Design Project APIs

### 1. Get My Designs

**Endpoint**: `GET /api/designs`

**Query Parameters**:
- `page` (number): Page number
- `limit` (number): Items per page

**Response**:
```typescript
{
  success: true,
  data: {
    designs: DesignProject[];
    total: number;
  }
}
```

**Usage**:
```typescript
const response = await api.getMyDesigns(1, 20);
```

**Store Integration** (src/store/useDesignStore.ts:19):
```typescript
fetchDesigns: async () => {
  const response = await api.getMyDesigns(1, 100);
  set({ designs: response.designs });
}
```

### 2. Get Design By ID

**Endpoint**: `GET /api/designs/:id`

**Response**:
```typescript
{
  success: true,
  data: {
    id: string;
    title: string;
    thumbnail: string;
    templateId: string;
    elements: TemplateElement[];
    dimensions: { width: number; height: number };
    createdAt: string;
    updatedAt: string;
  }
}
```

**Usage**:
```typescript
const design = await api.getDesignById('design-123');
```

### 3. Save Design

**Endpoint**: `POST /api/designs`

**Request**:
```typescript
{
  title: string;
  templateId?: string;
  elements: TemplateElement[];
  dimensions: { width: number; height: number };
  thumbnail?: string;
}
```

**Response**: Returns saved DesignProject

**Usage**:
```typescript
const design = await api.saveDesign({
  title: 'My Festival Poster',
  templateId: 'template-123',
  elements: [...],
  dimensions: { width: 1080, height: 1080 }
});
```

### 4. Update Design

**Endpoint**: `PUT /api/designs/:id`

**Request**: Same as save design (partial update supported)

**Usage**:
```typescript
const updatedDesign = await api.updateDesign('design-123', {
  title: 'Updated Title',
  elements: [...]
});
```

### 5. Delete Design

**Endpoint**: `DELETE /api/designs/:id`

**Usage**:
```typescript
await api.deleteDesign('design-123');
```

### 6. Export Design

**Endpoint**: `POST /api/designs/:id/export`

**Request**:
```typescript
{
  format: 'png' | 'jpg' | 'pdf';
  quality: number; // 1-100
}
```

**Response**:
```typescript
{
  success: true,
  data: {
    url: string; // Download URL for exported file
  }
}
```

**Usage**:
```typescript
const exportUrl = await api.exportDesign('design-123', 'png', 100);
// Use react-native-fs to download the file
```

## Payment APIs (Razorpay Integration)

### 1. Create Payment Order

**Endpoint**: `POST /api/payment/create-order`

**Request**:
```typescript
{
  planId: string; // 'premium-yearly'
}
```

**Response**:
```typescript
{
  success: true,
  data: {
    orderId: string;      // Razorpay order ID
    amount: number;       // Amount in paise (34900 for ₹349)
    currency: string;     // 'INR'
  }
}
```

**Usage**:
```typescript
const order = await api.createPaymentOrder('premium-yearly');
// Pass orderId to Razorpay SDK
```

### 2. Verify Payment

**Endpoint**: `POST /api/payment/verify`

**Request**:
```typescript
{
  orderId: string;
  paymentId: string;
  signature: string;
}
```

**Response**:
```typescript
{
  success: true,
  data: {
    success: boolean;
    user: User; // Updated user with isPremium: true
  }
}
```

**Usage**:
```typescript
const result = await api.verifyPayment(orderId, paymentId, signature);
if (result.success) {
  // Update local user state
  useAuthStore.getState().updateUser(result.user);
}
```

## Business Profile APIs

### 1. Get Business Profile

**Endpoint**: `GET /api/profile/business`

**Response**:
```typescript
{
  success: true,
  data: {
    id: string;
    businessName: string;
    logo?: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
  } | null
}
```

**Usage**:
```typescript
const profile = await api.getBusinessProfile();
```

### 2. Save Business Profile

**Endpoint**: `POST /api/profile/business`

**Request**:
```typescript
{
  businessName: string;
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
}
```

**Response**: Returns saved BusinessProfile

**Usage**:
```typescript
const profile = await api.saveBusinessProfile({
  businessName: 'Clipzo Graphics',
  phone: '+91-9876543210',
  email: 'contact@clipzo.com'
});
```

## Error Handling

### Standard Error Response

All API errors return:
```typescript
{
  success: false,
  error: string;
  message?: string;
}
```

### Common HTTP Status Codes

- `200 OK`: Success
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required or token expired
- `403 Forbidden`: Premium feature, upgrade required
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

### Error Handling Pattern

```typescript
try {
  const result = await api.someMethod();
  // Handle success
} catch (error) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      // Redirect to login
      // Interceptor already clears tokens
    } else if (error.response?.status === 403) {
      // Show upgrade prompt
      Alert.alert('Premium Feature', 'Upgrade to Premium to use this feature');
    } else {
      // Show generic error
      Alert.alert('Error', error.response?.data?.error || 'Something went wrong');
    }
  } else {
    console.error('Unexpected error:', error);
  }
}
```

## Request Interceptors

### Add Auth Token

All requests automatically include the JWT token from AsyncStorage:

```typescript
this.client.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);
```

**Location**: src/services/api.ts:46

### Handle 401 Unauthorized

When a 401 is received, auth data is automatically cleared:

```typescript
this.client.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
    }
    return Promise.reject(error);
  },
);
```

**Location**: src/services/api.ts:60

## Best Practices

### 1. Always Use Stores for API Calls

Don't call the API directly from components. Use Zustand stores:

**Bad**:
```typescript
// In component
const templates = await api.getTemplates();
```

**Good**:
```typescript
// In component
const { templates, fetchTemplates } = useTemplateStore();
useEffect(() => {
  fetchTemplates();
}, []);
```

### 2. Show Loading States

```typescript
const { isLoading, templates } = useTemplateStore();

if (isLoading) {
  return <ActivityIndicator />;
}
```

### 3. Handle Errors Gracefully

```typescript
try {
  await saveDesign(design);
  Alert.alert('Success', 'Design saved!');
} catch (error) {
  Alert.alert('Error', 'Failed to save design');
}
```

### 4. Implement Caching

```typescript
fetchTemplates: async () => {
  try {
    const response = await api.getTemplates();
    set({ templates: response.templates });
    // Cache for offline access
    await get().cacheTemplates();
  } catch (error) {
    // Load from cache on error
    await get().loadCachedTemplates();
  }
}
```

**Location**: src/store/useTemplateStore.ts:99

### 5. Use Optimistic Updates

```typescript
deleteDesign: async (id: string) => {
  // Optimistic update
  set({ designs: get().designs.filter(d => d.id !== id) });
  try {
    await api.deleteDesign(id);
  } catch (error) {
    // Revert on error
    await get().fetchDesigns();
    throw error;
  }
}
```

## Testing API Integration

### 1. Health Check

```typescript
const health = await api.healthCheck();
console.log(health); // { status: 'ok' }
```

### 2. Test Authentication Flow

```typescript
// Register
const user1 = await api.register('Test User', 'test@example.com', 'password123');

// Login
const user2 = await api.login('test@example.com', 'password123');

// Get current user
const user3 = await api.getCurrentUser();

// Logout
await api.logout();
```

### 3. Test Template Fetching

```typescript
// Get all templates
const all = await api.getTemplates(1, 20);

// Filter by category
const festival = await api.getTemplates(1, 20, 'festival');

// Search
const searchResults = await api.getTemplates(1, 20, undefined, 'diwali');

// Get featured
const featured = await api.getFeaturedTemplates(6);
```

### 4. Test Design CRUD

```typescript
// Create
const design = await api.saveDesign({
  title: 'Test Design',
  elements: [],
  dimensions: { width: 1080, height: 1080 }
});

// Read
const retrieved = await api.getDesignById(design.id);

// Update
const updated = await api.updateDesign(design.id, { title: 'Updated' });

// Delete
await api.deleteDesign(design.id);
```

## Environment Configuration

### Development
```typescript
// src/constants/index.ts
export const API_BASE_URL = __DEV__
  ? 'http://localhost:5000'  // Local development
  : 'https://clipzolanding-1022196473572.us-central1.run.app'; // Production
```

### Production
```typescript
export const API_BASE_URL = 'https://clipzolanding-1022196473572.us-central1.run.app';
```

## Troubleshooting

### Issue: Network Request Failed

**Cause**: Cannot reach backend
**Solution**:
1. Check backend is deployed and running
2. Verify URL in `src/constants/index.ts`
3. Check device/emulator internet connection
4. For Android emulator, use `10.0.2.2` for localhost

### Issue: 401 Unauthorized

**Cause**: Invalid or expired token
**Solution**:
1. Check token is being saved correctly
2. Verify token format (should be JWT)
3. Check backend token expiration settings
4. Clear AsyncStorage and re-login

### Issue: Timeout Errors

**Cause**: Slow network or backend
**Solution**:
1. Increase timeout in api.ts (default 30s)
2. Implement retry logic
3. Show appropriate loading states

### Issue: CORS Errors (Web Only)

**Cause**: Backend not allowing requests
**Solution**: This is a mobile app, CORS doesn't apply. If testing on web, configure backend CORS.

---

## Additional Resources

- **Axios Documentation**: https://axios-http.com/
- **React Query** (alternative): https://tanstack.com/query/latest
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage/

---

**Last Updated**: December 2024
**API Version**: v1
**Base URL**: https://clipzolanding-1022196473572.us-central1.run.app
