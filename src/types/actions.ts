/**
 * Action Types and Handlers
 * Centralized dispatcher for all interactive events
 */

export enum ActionType {
  ADD_TO_CART = 'ADD_TO_CART',
  REMOVE_FROM_CART = 'REMOVE_FROM_CART',
  DEEP_LINK = 'DEEP_LINK',
  OPEN_CAMPAIGN = 'OPEN_CAMPAIGN',
  APPLY_COUPON = 'APPLY_COUPON',
  VIEW_PRODUCT = 'VIEW_PRODUCT',
  TRACK_EVENT = 'TRACK_EVENT',
  APPLY_MYSTERY_GIFT_COUPON = 'APPLY_MYSTERY_GIFT_COUPON',
}

export interface AddToCartAction {
  type: ActionType.ADD_TO_CART;
  payload: {
    id: string;
    name?: string;
    price?: number;
    quantity?: number;
  };
}

export interface RemoveFromCartAction {
  type: ActionType.REMOVE_FROM_CART;
  payload: {
    id: string;
  };
}

export interface DeepLinkAction {
  type: ActionType.DEEP_LINK;
  payload: {
    url: string;
    params?: Record<string, any>;
  };
}

export interface ViewProductAction {
  type: ActionType.VIEW_PRODUCT;
  payload: {
    id: string;
    name?: string;
  };
}

export interface TrackEventAction {
  type: ActionType.TRACK_EVENT;
  payload: {
    event: string;
    properties?: Record<string, any>;
  };
}

export interface ApplyCouponAction {
  type: ActionType.APPLY_COUPON;
  payload: {
    couponCode: string;
    campaignId?: string;
  };
}

export interface ApplyMysteryGiftCouponAction {
  type: ActionType.APPLY_MYSTERY_GIFT_COUPON;
  payload: {
    campaignId?: string;
    userId?: string;
  };
}

export type ActionPayload =
  | AddToCartAction
  | RemoveFromCartAction
  | DeepLinkAction
  | ViewProductAction
  | TrackEventAction
  | ApplyCouponAction
  | ApplyMysteryGiftCouponAction;

export type ActionHandler = (payload: ActionPayload) => void | Promise<void>;
