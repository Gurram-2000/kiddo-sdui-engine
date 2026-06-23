import { ComponentType, ComponentConfig } from '@types/schema';
import { FC } from 'react';

/**
 * Component Registry
 * Factory Pattern implementation for dynamic component resolution
 * Enables graceful handling of unknown component types
 */

export interface ComponentRendererProps {
  config: ComponentConfig;
  theme: any;
  onAction: (action: any) => void;
}

export type ComponentRenderer = FC<ComponentRendererProps>;

class ComponentRegistry {
  private registry: Map<string, ComponentRenderer> = new Map();

  /**
   * Register a component renderer for a specific type
   */
  register(type: string, renderer: ComponentRenderer): void {
    if (this.registry.has(type)) {
      console.warn(`[ComponentRegistry] Overwriting registered component: ${type}`);
    }
    this.registry.set(type, renderer);
  }

  /**
   * Register multiple components at once
   */
  registerBulk(renderers: Record<string, ComponentRenderer>): void {
    Object.entries(renderers).forEach(([type, renderer]) => {
      this.register(type, renderer);
    });
  }

  /**
   * Get a registered component renderer
   * Returns null if not found (graceful degradation)
   */
  get(type: string): ComponentRenderer | null {
    return this.registry.get(type) || null;
  }

  /**
   * Check if a component type is registered
   */
  isRegistered(type: string): boolean {
    return this.registry.has(type);
  }

  /**
   * Get all registered component types
   */
  getRegisteredTypes(): string[] {
    return Array.from(this.registry.keys());
  }

  /**
   * Clear all registrations (for testing)
   */
  clear(): void {
    this.registry.clear();
  }
}

export default new ComponentRegistry();
