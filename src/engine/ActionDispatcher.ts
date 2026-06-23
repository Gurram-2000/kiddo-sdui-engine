import { ActionPayload, ActionType } from '@types/actions';

/**
 * Action Dispatcher
 * Centralized handler for all interactive events
 * Decouples components from business logic
 */

export interface ActionContext {
  onAddToCart?: (payload: any) => void;
  onRemoveFromCart?: (payload: any) => void;
  onDeepLink?: (payload: any) => void;
  onViewProduct?: (payload: any) => void;
  onTrackEvent?: (payload: any) => void;
  onApplyCoupon?: (payload: any) => void;
  onApplyMysteryGift?: (payload: any) => void;
}

class ActionDispatcher {
  private context: ActionContext = {};

  /**
   * Initialize dispatcher with action handlers
   */
  initialize(context: ActionContext): void {
    this.context = { ...context };
  }

  /**
   * Dispatch an action to the appropriate handler
   */
  dispatch(action: ActionPayload): void {
    try {
      switch (action.type) {
        case ActionType.ADD_TO_CART:
          this.handleAddToCart(action.payload);
          break;

        case ActionType.REMOVE_FROM_CART:
          this.handleRemoveFromCart(action.payload);
          break;

        case ActionType.DEEP_LINK:
          this.handleDeepLink(action.payload);
          break;

        case ActionType.VIEW_PRODUCT:
          this.handleViewProduct(action.payload);
          break;

        case ActionType.TRACK_EVENT:
          this.handleTrackEvent(action.payload);
          break;

        case ActionType.APPLY_COUPON:
          this.handleApplyCoupon(action.payload);
          break;

        case ActionType.APPLY_MYSTERY_GIFT_COUPON:
          this.handleApplyMysteryGift(action.payload);
          break;

        default:
          console.warn(
            `[ActionDispatcher] Unknown action type: ${(action as any).type}`
          );
      }
    } catch (error) {
      console.error('[ActionDispatcher] Error dispatching action:', error);
    }
  }

  private handleAddToCart(payload: any): void {
    if (this.context.onAddToCart) {
      this.context.onAddToCart(payload);
    } else {
      console.log('[ActionDispatcher] Add to cart:', payload);
    }
  }

  private handleRemoveFromCart(payload: any): void {
    if (this.context.onRemoveFromCart) {
      this.context.onRemoveFromCart(payload);
    } else {
      console.log('[ActionDispatcher] Remove from cart:', payload);
    }
  }

  private handleDeepLink(payload: any): void {
    if (this.context.onDeepLink) {
      this.context.onDeepLink(payload);
    } else {
      console.log('[ActionDispatcher] Deep link:', payload);
    }
  }

  private handleViewProduct(payload: any): void {
    if (this.context.onViewProduct) {
      this.context.onViewProduct(payload);
    } else {
      console.log('[ActionDispatcher] View product:', payload);
    }
  }

  private handleTrackEvent(payload: any): void {
    if (this.context.onTrackEvent) {
      this.context.onTrackEvent(payload);
    } else {
      console.log('[ActionDispatcher] Track event:', payload);
    }
  }

  private handleApplyCoupon(payload: any): void {
    if (this.context.onApplyCoupon) {
      this.context.onApplyCoupon(payload);
    } else {
      console.log('[ActionDispatcher] Apply coupon:', payload);
    }
  }

  private handleApplyMysteryGift(payload: any): void {
    if (this.context.onApplyMysteryGift) {
      this.context.onApplyMysteryGift(payload);
    } else {
      console.log('[ActionDispatcher] Apply mystery gift:', payload);
    }
  }

  /**
   * Update a specific action handler
   */
  setHandler(
    actionType: ActionType,
    handler: (payload: any) => void
  ): void {
    switch (actionType) {
      case ActionType.ADD_TO_CART:
        this.context.onAddToCart = handler;
        break;
      case ActionType.REMOVE_FROM_CART:
        this.context.onRemoveFromCart = handler;
        break;
      case ActionType.DEEP_LINK:
        this.context.onDeepLink = handler;
        break;
      case ActionType.VIEW_PRODUCT:
        this.context.onViewProduct = handler;
        break;
      case ActionType.TRACK_EVENT:
        this.context.onTrackEvent = handler;
        break;
      case ActionType.APPLY_COUPON:
        this.context.onApplyCoupon = handler;
        break;
      case ActionType.APPLY_MYSTERY_GIFT_COUPON:
        this.context.onApplyMysteryGift = handler;
        break;
    }
  }
}

export default new ActionDispatcher();
