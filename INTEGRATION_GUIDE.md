# Integration Guide

## Backend API Integration

### Fetching Payloads from Server

**Step 1**: Create an API service

```typescript
// src/services/PayloadService.ts
import Logger from '@src/utils/logger';
import Cache from '@src/utils/cache';
import { LayoutPayload } from '@types/schema';

class PayloadService {
  private apiBaseUrl = 'https://api.kiddo.com';

  async fetchPayload(campaignId: string): Promise<LayoutPayload> {
    try {
      // Check cache first
      const cached = Cache.get<LayoutPayload>(`payload:${campaignId}`);
      if (cached) {
        Logger.debug('[PayloadService] Cache hit for campaign:', campaignId);
        return cached;
      }

      const response = await fetch(
        `${this.apiBaseUrl}/campaigns/${campaignId}/payload`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch payload: ${response.status}`);
      }

      const payload: LayoutPayload = await response.json();

      // Validate payload structure
      this.validatePayload(payload);

      // Cache for 1 hour
      Cache.set(`payload:${campaignId}`, payload, 3600000);

      Logger.info('[PayloadService] Fetched payload:', campaignId);
      return payload;
    } catch (error) {
      Logger.error('[PayloadService] Error fetching payload:', error);
      throw error;
    }
  }

  private validatePayload(payload: LayoutPayload): void {
    if (!payload.id || !payload.components || !payload.theme) {
      throw new Error('Invalid payload structure');
    }
  }
}

export default new PayloadService();
```

**Step 2**: Integrate into CampaignStore

```typescript
// In app/App.tsx
import PayloadService from '@src/services/PayloadService';

useEffect(() => {
  const fetchCampaigns = async () => {
    try {
      const payload = await PayloadService.fetchPayload('back-to-school');
      addCampaign({
        id: 'back-to-school',
        name: 'Back to School',
        theme: payload.theme,
        payload,
        active: false,
      });
    } catch (error) {
      Logger.error('Failed to fetch campaign:', error);
      // Fallback to default payload
      addCampaign({
        id: 'back-to-school',
        name: 'Back to School',
        theme: backToSchoolPayload.theme,
        payload: backToSchoolPayload,
        active: false,
      });
    }
  };

  fetchCampaigns();
}, [addCampaign]);
```

---

## Analytics Integration

### Track User Events

**Step 1**: Create Analytics Service

```typescript
// src/services/AnalyticsService.ts
interface AnalyticsEvent {
  eventName: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

class AnalyticsService {
  private apiBaseUrl = 'https://analytics.kiddo.com';

  async trackEvent(event: AnalyticsEvent): Promise<void> {
    try {
      await fetch(`${this.apiBaseUrl}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...event,
          timestamp: event.timestamp || Date.now(),
          sessionId: this.getSessionId(),
        }),
      });
    } catch (error) {
      Logger.error('[Analytics] Failed to track event:', error);
    }
  }

  private getSessionId(): string {
    // Implementation to get/create session ID
    return 'session-id';
  }
}

export default new AnalyticsService();
```

**Step 2**: Connect to Action Dispatcher

```typescript
// In app/App.tsx
import AnalyticsService from '@src/services/AnalyticsService';

ActionDispatcher.initialize({
  onAddToCart: async (payload) => {
    addItem(payload);
    await AnalyticsService.trackEvent({
      eventName: 'add_to_cart',
      properties: {
        product_id: payload.id,
        product_name: payload.name,
        price: payload.price,
      },
    });
  },
  onTrackEvent: async (payload) => {
    await AnalyticsService.trackEvent({
      eventName: payload.event,
      properties: payload.properties,
    });
  },
});
```

---

## Deep Linking

### Handle Deep Links from Campaigns

**Step 1**: Create Navigation Service

```typescript
// src/services/DeepLinkService.ts
interface DeepLinkConfig {
  url: string;
  params?: Record<string, any>;
}

class DeepLinkService {
  async handleDeepLink(config: DeepLinkConfig): Promise<void> {
    try {
      const { url, params } = config;

      // Parse URL
      const urlObj = new URL(url);

      // Route to appropriate screen
      switch (urlObj.pathname) {
        case '/category':
          this.navigateToCategory(params?.id);
          break;
        case '/product':
          this.navigateToProduct(params?.id);
          break;
        case '/search':
          this.navigateToSearch(params?.query);
          break;
        default:
          Logger.warn('[DeepLink] Unknown route:', url);
      }
    } catch (error) {
      Logger.error('[DeepLink] Error handling deep link:', error);
    }
  }

  private navigateToCategory(categoryId?: string): void {
    // Navigation implementation
  }

  private navigateToProduct(productId?: string): void {
    // Navigation implementation
  }

  private navigateToSearch(query?: string): void {
    // Navigation implementation
  }
}

export default new DeepLinkService();
```

**Step 2**: Connect to Action Dispatcher

```typescript
// In app/App.tsx
import DeepLinkService from '@src/services/DeepLinkService';

ActionDispatcher.initialize({
  onDeepLink: async (payload) => {
    await DeepLinkService.handleDeepLink(payload);
  },
});
```

---

## Coupons & Promotions

### Apply Coupon Code

**Step 1**: Create Coupon Service

```typescript
// src/services/CouponService.ts
interface CouponResponse {
  code: string;
  discountAmount: number;
  discountPercentage: number;
  isValid: boolean;
  message?: string;
}

class CouponService {
  private apiBaseUrl = 'https://api.kiddo.com';

  async validateCoupon(couponCode: string): Promise<CouponResponse> {
    try {
      const response = await fetch(
        `${this.apiBaseUrl}/coupons/${couponCode}/validate`,
        { method: 'GET' }
      );

      if (!response.ok) {
        return {
          code: couponCode,
          discountAmount: 0,
          discountPercentage: 0,
          isValid: false,
          message: 'Coupon not found',
        };
      }

      const data: CouponResponse = await response.json();
      Logger.info('[CouponService] Coupon validated:', couponCode);
      return data;
    } catch (error) {
      Logger.error('[CouponService] Error validating coupon:', error);
      throw error;
    }
  }

  async applyCoupon(
    couponCode: string,
    cartTotal: number
  ): Promise<{ discountedTotal: number; discountAmount: number }> {
    const coupon = await this.validateCoupon(couponCode);

    if (!coupon.isValid) {
      throw new Error(coupon.message || 'Invalid coupon');
    }

    const discountAmount =
      coupon.discountPercentage > 0
        ? (cartTotal * coupon.discountPercentage) / 100
        : coupon.discountAmount;

    return {
      discountedTotal: Math.max(0, cartTotal - discountAmount),
      discountAmount,
    };
  }
}

export default new CouponService();
```

**Step 2**: Connect to Action Dispatcher

```typescript
// In app/App.tsx
import CouponService from '@src/services/CouponService';

ActionDispatcher.initialize({
  onApplyCoupon: async (payload) => {
    try {
      const { discountedTotal, discountAmount } = await CouponService.applyCoupon(
        payload.couponCode,
        useCartStore().totalPrice
      );

      Logger.info(`Coupon applied: ${discountAmount} discount`);
      // Update UI with discounted price
    } catch (error) {
      Logger.error('Coupon application failed:', error);
      // Show error to user
    }
  },
});
```

---

## User Authentication

### Integrate With Auth System

**Step 1**: Create Auth Service

```typescript
// src/services/AuthService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  token: string;
}

class AuthService {
  private apiBaseUrl = 'https://api.kiddo.com';

  async login(email: string, password: string): Promise<User> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const user: User = await response.json();
      await AsyncStorage.setItem('user', JSON.stringify(user));
      Logger.info('[Auth] User logged in:', email);
      return user;
    } catch (error) {
      Logger.error('[Auth] Login error:', error);
      throw error;
    }
  }

  async getUser(): Promise<User | null> {
    try {
      const userJson = await AsyncStorage.getItem('user');
      return userJson ? JSON.parse(userJson) : null;
    } catch (error) {
      Logger.error('[Auth] Error getting user:', error);
      return null;
    }
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem('user');
    Logger.info('[Auth] User logged out');
  }

  getAuthHeader(): Record<string, string> {
    // Used in API calls
    return { 'Authorization': `Bearer ${this.getToken()}` };
  }

  private getToken(): string {
    // Implementation to get stored token
    return '';
  }
}

export default new AuthService();
```

**Step 2**: Initialize Auth on App Start

```typescript
// In app/App.tsx
import AuthService from '@src/services/AuthService';

useEffect(() => {
  const initAuth = async () => {
    const user = await AuthService.getUser();
    if (user) {
      Logger.info('User already logged in:', user.email);
      // Set user in global state
    }
  };

  initAuth();
}, []);
```

---

## Image Caching & Optimization

### Cache Network Images

**Step 1**: Create Image Cache Service

```typescript
// src/services/ImageCacheService.ts
import { Image } from 'react-native';

class ImageCacheService {
  private prefetchedUrls: Set<string> = new Set();

  async prefetchImage(url: string): Promise<void> {
    try {
      if (this.prefetchedUrls.has(url)) {
        return; // Already prefetched
      }

      await Image.prefetch(url);
      this.prefetchedUrls.add(url);
      Logger.debug('[ImageCache] Prefetched:', url);
    } catch (error) {
      Logger.warn('[ImageCache] Failed to prefetch image:', error);
    }
  }

  async prefetchImages(urls: string[]): Promise<void> {
    await Promise.all(urls.map((url) => this.prefetchImage(url)));
  }

  // Preload all images in a payload
  async prefetchPayloadImages(payload: LayoutPayload): Promise<void> {
    const imageUrls: string[] = [];

    payload.components.forEach((component) => {
      if ('imageUrl' in component && component.imageUrl) {
        imageUrls.push(component.imageUrl);
      }
      if ('products' in component && component.products) {
        component.products.forEach((product) => {
          if (product.imageUrl) {
            imageUrls.push(product.imageUrl);
          }
        });
      }
    });

    await this.prefetchImages(imageUrls);
  }
}

export default new ImageCacheService();
```

**Step 2**: Use in Campaign Store

```typescript
// In useCampaignStore
import ImageCacheService from '@src/services/ImageCacheService';

setActiveCampaign: (campaignId) => {
  set((state) => {
    const campaign = state.campaigns.find((c) => c.id === campaignId);
    if (campaign) {
      // Prefetch images in background
      ImageCacheService.prefetchPayloadImages(campaign.payload);
    }
    return { /* ... */ };
  });
}
```

---

## Push Notifications

### Campaign Notifications

**Step 1**: Set Up Notifications

```typescript
// src/services/NotificationService.ts
import * as Notifications from 'expo-notifications';

class NotificationService {
  async initializeNotifications(): Promise<void> {
    // Set notification handler
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });

    // Get device token
    const token = await Notifications.getDevicePushTokenAsync();
    Logger.info('[Notifications] Device token:', token);
  }

  async handleCampaignNotification(campaignId: string): Promise<void> {
    // Listen for notifications about campaigns
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const { campaignId } = response.notification.request.content.data;
        // Switch to campaign
        useCampaignStore().setActiveCampaign(campaignId);
      }
    );

    return () => subscription.remove();
  }
}

export default new NotificationService();
```

---

## Error Handling & Fallbacks

### Comprehensive Error Handling

**Step 1**: Create Error Handler

```typescript
// src/services/ErrorHandler.ts
enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

class ErrorHandler {
  async handleError(
    error: Error,
    context: string,
    severity: ErrorSeverity = ErrorSeverity.MEDIUM
  ): Promise<void> {
    Logger.error(`[${context}] ${error.message}`, error);

    // Report to backend
    await this.reportError(error, context, severity);

    // Show user-friendly message
    this.showErrorNotification(context);
  }

  private async reportError(
    error: Error,
    context: string,
    severity: ErrorSeverity
  ): Promise<void> {
    try {
      await fetch('https://api.kiddo.com/errors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: error.message,
          stack: error.stack,
          context,
          severity,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      Logger.error('Failed to report error:', err);
    }
  }

  private showErrorNotification(context: string): void {
    // Show toast or alert to user
    Logger.warn(`Error occurred: ${context}`);
  }
}

export default new ErrorHandler();
```

---

## Testing Integration Points

### Mock API Responses

```typescript
// __tests__/mocks/apiMocks.ts
import MockAdapter from 'axios-mock-adapter';

const mockApi = new MockAdapter(axios);

// Mock payload endpoint
mockApi.onGet('/campaigns/back-to-school/payload').reply(200, {
  id: 'back-to-school',
  campaign: 'back-to-school',
  theme: { /* ... */ },
  components: [ /* ... */ ],
});

// Mock coupon endpoint
mockApi.onGet('/coupons/SAVE20/validate').reply(200, {
  code: 'SAVE20',
  isValid: true,
  discountPercentage: 20,
});
```

---

## Deployment Checklist

- [ ] API endpoints configured for production
- [ ] Analytics service integrated and tested
- [ ] Error reporting working
- [ ] Image caching optimized
- [ ] Authentication flow complete
- [ ] Coupon system tested
- [ ] Push notifications set up
- [ ] Fallback payloads in place
- [ ] Performance tested on low-end devices
- [ ] Security review completed

---

## Environment Configuration

```typescript
// src/config/env.ts
export const config = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.kiddo.com',
  ANALYTICS_URL: process.env.EXPO_PUBLIC_ANALYTICS_URL || 'https://analytics.kiddo.com',
  CACHE_TTL: 3600000, // 1 hour
  MAX_RETRY_ATTEMPTS: 3,
  TIMEOUT_MS: 30000,
};
```

---

This guide provides production-ready integration patterns. Adapt as needed for your backend infrastructure.
