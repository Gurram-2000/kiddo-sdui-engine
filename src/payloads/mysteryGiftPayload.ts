import { LayoutPayload, ComponentType } from '@types/schema';

/**
 * Mystery Gift Carnival Campaign
 * Theme: Explicit carnival red festival theme
 */
export const mysteryGiftPayload: LayoutPayload = {
  id: 'mystery-gift-carnival-campaign',
  campaign: 'mystery-gift-carnival',
  theme: {
    primary: '#E53935',
    secondary: '#C62828',
    background: '#FFEBEE',
    text: '#B71C1C',
    accent: '#FDD835',
  },
  components: [
    {
      type: ComponentType.BANNER_HERO,
      id: 'hero-mystery-carnival',
      imageUrl:
        'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&h=300',
      title: 'Mystery Gift',
      subtitle: 'Carnival - Surprise Discounts!',
      height: 240,
      action: {
        type: 'TRACK_EVENT',
        payload: { event: 'banner_view', campaign: 'mystery-gift-carnival' },
      },
    },
    {
      type: ComponentType.FULL_SCREEN_OVERLAY,
      id: 'overlay-confetti',
      animation_url: 'https://assets.example.com/confetti_carnival.json',
      backgroundColor: 'rgba(255, 69, 0, 0.05)',
      opacity: 0.8,
      pointerEvents: 'none',
    },
    {
      type: ComponentType.DYNAMIC_COLLECTION,
      id: 'collection-mystery-products',
      title: 'Mystery Gift Products',
      products: [
        {
          id: 'product-mg1',
          name: 'Mystery Box - Premium',
          price: 1999,
          imageUrl:
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=200&h=200',
          badge: '🎁 Mystery',
          discount: 40,
          inStock: true,
          action: {
            type: 'APPLY_MYSTERY_GIFT_COUPON',
            payload: { campaignId: 'mystery-gift-carnival' },
          },
        },
        {
          id: 'product-mg2',
          name: 'Mystery Box - Standard',
          price: 999,
          imageUrl:
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=200&h=200',
          badge: '🎁 Mystery',
          discount: 35,
          inStock: true,
          action: {
            type: 'APPLY_MYSTERY_GIFT_COUPON',
            payload: { campaignId: 'mystery-gift-carnival' },
          },
        },
        {
          id: 'product-mg3',
          name: 'Mystery Box - Budget',
          price: 499,
          imageUrl:
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=200&h=200',
          badge: '🎁 Mystery',
          discount: 30,
          inStock: true,
          action: {
            type: 'APPLY_MYSTERY_GIFT_COUPON',
            payload: { campaignId: 'mystery-gift-carnival' },
          },
        },
        {
          id: 'product-mg4',
          name: 'Mystery Bundle (3+1)',
          price: 2499,
          imageUrl:
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=200&h=200',
          badge: '🎁 Best Deal',
          discount: 50,
          inStock: true,
          action: {
            type: 'APPLY_MYSTERY_GIFT_COUPON',
            payload: { campaignId: 'mystery-gift-carnival' },
          },
        },
      ],
    },
    {
      type: ComponentType.PRODUCT_GRID_2X2,
      id: 'grid-carnival-specials',
      products: [
        {
          id: 'product-cs1',
          name: 'Spin the Wheel - Win Coupon',
          price: 0,
          imageUrl:
            'https://images.unsplash.com/photo-1556742212-5b321f3c261d?w=200&h=200',
          badge: 'FREE',
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'SPIN_WHEEL', campaignId: 'mystery-gift-carnival' },
          },
        },
        {
          id: 'product-cs2',
          name: 'Lucky Draw Entry',
          price: 0,
          imageUrl:
            'https://images.unsplash.com/photo-1556742212-5b321f3c261d?w=200&h=200',
          badge: 'FREE',
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'LUCKY_DRAW', campaignId: 'mystery-gift-carnival' },
          },
        },
        {
          id: 'product-cs3',
          name: 'Carnival Flash Sale',
          price: 599,
          imageUrl:
            'https://images.unsplash.com/photo-1556742212-5b321f3c261d?w=200&h=200',
          badge: '⚡ Flash',
          discount: 60,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-cs3', name: 'Carnival Sale Item', price: 240 },
          },
        },
        {
          id: 'product-cs4',
          name: 'Referral Bonus - Get ₹500',
          price: 0,
          imageUrl:
            'https://images.unsplash.com/photo-1556742212-5b321f3c261d?w=200&h=200',
          badge: 'Refer',
          inStock: true,
          action: {
            type: 'TRACK_EVENT',
            payload: {
              event: 'referral_click',
              campaign: 'mystery-gift-carnival',
            },
          },
        },
      ],
    },
  ],
  metadata: {
    version: '1.0.0',
    timestamp: Date.now(),
    cacheDuration: 3600,
  },
};
