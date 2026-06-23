import { LayoutPayload, ComponentType } from '@types/schema';

/**
 * Summer Playhouse Festival Campaign
 * Theme: Cool, fluid ocean blue color palette
 */
export const summerPlayhousePayload: LayoutPayload = {
  id: 'summer-playhouse-campaign',
  campaign: 'summer-playhouse',
  theme: {
    primary: '#00BCD4',
    secondary: '#0288D1',
    background: '#E0F7FA',
    text: '#00838F',
    accent: '#00ACC1',
  },
  components: [
    {
      type: ComponentType.BANNER_HERO,
      id: 'hero-summer-playhouse',
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300',
      title: 'Summer Playhouse',
      subtitle: 'Beach & Water Fun Festival',
      height: 240,
      action: {
        type: 'TRACK_EVENT',
        payload: { event: 'banner_view', campaign: 'summer-playhouse' },
      },
    },
    {
      type: ComponentType.DYNAMIC_COLLECTION,
      id: 'collection-water-toys',
      title: 'Water Splash & Beach Toys',
      products: [
        {
          id: 'product-w1',
          name: 'Inflatable Water Gun',
          price: 399,
          imageUrl:
            'https://images.unsplash.com/photo-1578183200529-e88bda09b46b?w=200&h=200',
          discount: 20,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-w1', name: 'Water Gun', price: 320 },
          },
        },
        {
          id: 'product-w2',
          name: 'Beach Ball Set',
          price: 299,
          imageUrl:
            'https://images.unsplash.com/photo-1578183200529-e88bda09b46b?w=200&h=200',
          discount: 15,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-w2', name: 'Beach Ball', price: 254 },
          },
        },
        {
          id: 'product-w3',
          name: 'Swimming Pool Float',
          price: 699,
          imageUrl:
            'https://images.unsplash.com/photo-1578183200529-e88bda09b46b?w=200&h=200',
          discount: 30,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-w3', name: 'Pool Float', price: 490 },
          },
        },
        {
          id: 'product-w4',
          name: 'Sand Mold & Bucket Set',
          price: 249,
          imageUrl:
            'https://images.unsplash.com/photo-1578183200529-e88bda09b46b?w=200&h=200',
          discount: 10,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-w4', name: 'Sand Set', price: 224 },
          },
        },
      ],
    },
    {
      type: ComponentType.PRODUCT_GRID_2X2,
      id: 'grid-petting-zoo',
      products: [
        {
          id: 'product-pz1',
          name: 'Petting Zoo Tickets - 1 Adult',
          price: 499,
          imageUrl:
            'https://images.unsplash.com/photo-1444926714806-8a3529e16c16?w=200&h=200',
          badge: 'Special Event',
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'PETTING_ADULT', campaignId: 'summer-playhouse' },
          },
        },
        {
          id: 'product-pz2',
          name: 'Petting Zoo Tickets - 1 Child',
          price: 349,
          imageUrl:
            'https://images.unsplash.com/photo-1444926714806-8a3529e16c16?w=200&h=200',
          badge: 'Special Event',
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'PETTING_CHILD', campaignId: 'summer-playhouse' },
          },
        },
        {
          id: 'product-pz3',
          name: 'Family Package (2A + 2C)',
          price: 1299,
          imageUrl:
            'https://images.unsplash.com/photo-1444926714806-8a3529e16c16?w=200&h=200',
          badge: 'Best Value',
          discount: 15,
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'FAMILY_PACKAGE', campaignId: 'summer-playhouse' },
          },
        },
        {
          id: 'product-pz4',
          name: 'Group Booking (10+ people)',
          price: 4499,
          imageUrl:
            'https://images.unsplash.com/photo-1444926714806-8a3529e16c16?w=200&h=200',
          badge: 'Groups Only',
          discount: 25,
          inStock: true,
          action: {
            type: 'APPLY_COUPON',
            payload: { couponCode: 'GROUP_BOOKING', campaignId: 'summer-playhouse' },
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
