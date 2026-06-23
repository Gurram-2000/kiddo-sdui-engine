import { LayoutPayload, ComponentType } from '@types/schema';

/**
 * Back to School Mega-Sale Campaign
 * Theme: Intense, high-contrast bright yellow and primary blue
 */
export const backToSchoolPayload: LayoutPayload = {
  id: 'back-to-school-campaign',
  campaign: 'back-to-school',
  theme: {
    primary: '#1E88E5',
    secondary: '#FFC107',
    background: '#FFF9C4',
    text: '#1A237E',
    accent: '#FF6F00',
  },
  components: [
    {
      type: ComponentType.BANNER_HERO,
      id: 'hero-back-to-school',
      imageUrl:
        'https://images.unsplash.com/photo-1427504494785-cdac41688b4b?w=500&h=300',
      title: 'Back to School',
      subtitle: 'Mega Sale - Up to 50% Off',
      height: 240,
      action: {
        type: 'TRACK_EVENT',
        payload: { event: 'banner_view', campaign: 'back-to-school' },
      },
    },
    {
      type: ComponentType.DYNAMIC_COLLECTION,
      id: 'collection-lunchboxes',
      title: 'Lunchboxes & Bags',
      products: [
        {
          id: 'product-1',
          name: 'Premium Stainless Steel Lunchbox',
          price: 599,
          imageUrl:
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200',
          discount: 25,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-1', name: 'Lunchbox', price: 450 },
          },
        },
        {
          id: 'product-2',
          name: 'Ergonomic School Backpack',
          price: 1299,
          imageUrl:
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200',
          discount: 30,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-2', name: 'Backpack', price: 900 },
          },
        },
        {
          id: 'product-3',
          name: 'Waterproof School Bag',
          price: 749,
          imageUrl:
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200',
          discount: 20,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-3', name: 'School Bag', price: 600 },
          },
        },
        {
          id: 'product-4',
          name: 'Lunch Container Set',
          price: 399,
          imageUrl:
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200',
          discount: 15,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-4', name: 'Container Set', price: 340 },
          },
        },
      ],
    },
    {
      type: ComponentType.PRODUCT_GRID_2X2,
      id: 'grid-stationery',
      products: [
        {
          id: 'product-5',
          name: 'Pencil Set (12 colors)',
          price: 149,
          imageUrl:
            'https://images.unsplash.com/photo-1595521624873-665076bef32e?w=200&h=200',
          discount: 10,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-5', name: 'Pencil Set', price: 134 },
          },
        },
        {
          id: 'product-6',
          name: 'Notebook Set (5 books)',
          price: 299,
          imageUrl:
            'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=200&h=200',
          discount: 20,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-6', name: 'Notebook Set', price: 240 },
          },
        },
        {
          id: 'product-7',
          name: 'Whiteboard & Markers',
          price: 199,
          imageUrl:
            'https://images.unsplash.com/photo-1595521624873-665076bef32e?w=200&h=200',
          discount: 0,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-7', name: 'Whiteboard', price: 199 },
          },
        },
        {
          id: 'product-8',
          name: 'Geometry Box',
          price: 249,
          imageUrl:
            'https://images.unsplash.com/photo-1595521624873-665076bef32e?w=200&h=200',
          discount: 25,
          inStock: true,
          action: {
            type: 'ADD_TO_CART',
            payload: { id: 'product-8', name: 'Geometry Box', price: 187 },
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
