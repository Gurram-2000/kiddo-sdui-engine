import { ReactNode } from 'react';

/**
 * Core SDUI Component Types
 * Strictly typed schema for all structural UI blocks
 */

export enum ComponentType {
  BANNER_HERO = 'BANNER_HERO',
  PRODUCT_GRID_2X2 = 'PRODUCT_GRID_2X2',
  DYNAMIC_COLLECTION = 'DYNAMIC_COLLECTION',
  FULL_SCREEN_OVERLAY = 'FULL_SCREEN_OVERLAY',
  PRODUCT_CARD = 'PRODUCT_CARD',
}

export interface Action {
  type: string;
  payload?: Record<string, any>;
}

export interface Theme {
  primary: string;
  secondary?: string;
  background: string;
  text?: string;
  accent?: string;
  [key: string]: string | undefined;
}

export interface BannerHeroConfig {
  type: ComponentType.BANNER_HERO;
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
  action?: Action;
  height?: number;
  backgroundColor?: string;
}

export interface ProductCardConfig {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  discount?: number;
  badge?: string;
  action?: Action;
  inStock?: boolean;
}

export interface ProductGridConfig {
  type: ComponentType.PRODUCT_GRID_2X2;
  id: string;
  columns?: number;
  products: ProductCardConfig[];
  spacing?: number;
  action?: Action;
}

export interface DynamicCollectionConfig {
  type: ComponentType.DYNAMIC_COLLECTION;
  id: string;
  title: string;
  theme?: string;
  products: ProductCardConfig[];
  scrollDirection?: 'horizontal' | 'vertical';
  itemWidth?: number;
  action?: Action;
}

export interface FullScreenOverlayConfig {
  type: ComponentType.FULL_SCREEN_OVERLAY;
  id: string;
  animation_url?: string;
  backgroundColor?: string;
  opacity?: number;
  pointerEvents?: 'none' | 'auto';
}

export type ComponentConfig =
  | BannerHeroConfig
  | ProductGridConfig
  | DynamicCollectionConfig
  | FullScreenOverlayConfig;

export interface LayoutPayload {
  id: string;
  campaign?: string;
  theme: Theme;
  components: ComponentConfig[];
  metadata?: {
    version: string;
    timestamp?: number;
    cacheDuration?: number;
  };
}

export interface Campaign {
  id: string;
  name: string;
  theme: Theme;
  payload: LayoutPayload;
  active: boolean;
}

/**
 * Component Render Props
 */
export interface ComponentRenderProps<T extends ComponentConfig> {
  config: T;
  theme: Theme;
  onAction: (action: Action) => void;
}
