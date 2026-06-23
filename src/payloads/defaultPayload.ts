import { LayoutPayload, ComponentType } from '@types/schema';

/**
 * Default Home Page Payload
 * Displayed when no campaign is active
 */
export const defaultPayload: LayoutPayload = {
  id: 'default-homepage',
  campaign: 'default',
  theme: {
    primary: '#FF9933',
    secondary: '#FF6B6B',
    background: '#FFF5E6',
    text: '#000000',
    accent: '#4CAF50',
  },
  components: [
    {
      type: ComponentType.BANNER_HERO,
      id: 'hero-main',
      imageUrl:
        'https://images.unsplash.com/photo-1551963014-7ee88ad26fe3?w=500&h=300',
      title: 'Welcome to Kiddo',
      subtitle: 'Essentials for Your Baby - Delivered in Minutes',
      height: 260,
      action: {
        type: 'TRACK_EVENT',
        payload: { event: 'banner_view', campaign: 'default' },
      },
    },
    {
      type: ComponentType.DYNAMIC_COLLECTION,
      id: 'collection-featured',
      title: 'Featured Products',
      products: [
        {
          id: 'featured-1',
          name: 'Baby Formula Pack',
          price: 749,
          imageUrl:
            'https://images.unsplash.com/photo-1567409909661-12fa4aa26ce6?w=200&h=200',
          discount: 15,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'featured-1', name: 'Baby Formula', price: 636 },
          },
        },
        {
          id: 'featured-2',
          name: 'Diaper Pack (new born)',
          price: 599,
          imageUrl:
            'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200',
          discount: 20,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'featured-2', name: 'Diapers', price: 479 },
          },
        },
        {
          id: 'featured-3',
          name: 'Baby Wipes - 1000 pcs',
          price: 349,
          imageUrl:
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200',
          discount: 10,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'featured-3', name: 'Baby Wipes', price: 314 },
          },
        },
        {
          id: 'featured-4',
          name: 'Baby Oil - 200ml',
          price: 199,
          imageUrl:
            'https://images.unsplash.com/photo-1600857062241-98e5dba7214d?w=200&h=200',
          discount: 0,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'featured-4', name: 'Baby Oil', price: 199 },
          },
        },
      ],
    },
    {
      type: ComponentType.PRODUCT_GRID_2X2,
      id: 'grid-bestsellers',
      products: [
        {
          id: 'bestseller-1',
          name: 'Feeding Bottle Set',
          price: 899,
          imageUrl:
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200',
          discount: 12,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'bestseller-1', name: 'Bottle Set', price: 791 },
          },
        },
        {
          id: 'bestseller-2',
          name: 'Soft Baby Clothes Bundle',
          price: 1299,
          imageUrl:
            'https://images.unsplash.com/photo-1595777707802-221b02a948fe?w=200&h=200',
          discount: 25,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'bestseller-2', name: 'Clothes Bundle', price: 974 },
          },
        },
        {
          id: 'bestseller-3',
          name: 'Baby Safety Gates',
          price: 1599,
          imageUrl:
            'https://images.unsplash.com/photo-1522731498435-94bc4c325b47?w=200&h=200',
          discount: 18,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'bestseller-3', name: 'Safety Gates', price: 1311 },
          },
        },
        {
          id: 'bestseller-4',
          name: 'Stroller Organizer',
          price: 449,
          imageUrl:
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200',
          discount: 22,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'bestseller-4', name: 'Organizer', price: 350 },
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
