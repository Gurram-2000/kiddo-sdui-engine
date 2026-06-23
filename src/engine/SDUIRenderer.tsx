import React, { memo, useCallback } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  ListRenderItem,
  Dimensions,
} from 'react-native';
import { LayoutPayload, ComponentConfig, Action } from '@types/schema';
import ComponentRegistry from '@src/registry/ComponentRegistry';
import BannerHero from '@src/components/BannerHero';
import ProductGrid from '@src/components/ProductGrid';
import DynamicCollection from '@src/components/DynamicCollection';
import FullScreenOverlay from '@src/components/FullScreenOverlay';

interface SDUIRendererProps {
  payload: LayoutPayload;
  onAction: (action: Action) => void;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 8,
  },
  errorContainer: {
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 12,
    backgroundColor: '#FFE0B2',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
    borderRadius: 4,
  },
  errorText: {
    fontSize: 12,
    color: '#E65100',
  },
});

/**
 * SDUI Renderer
 * Core engine that dynamically renders components from JSON payload
 * Implements Factory Pattern for component resolution
 * Gracefully handles unknown component types
 */
const SDUIRendererComponent = memo<SDUIRendererProps>(
  ({ payload, onAction }) => {
    // Register components on mount
    React.useEffect(() => {
      ComponentRegistry.registerBulk({
        BANNER_HERO: (props) => (
          <BannerHero
            config={props.config as any}
            theme={props.theme}
            onAction={props.onAction}
          />
        ),
        PRODUCT_GRID_2X2: (props) => (
          <ProductGrid
            config={props.config as any}
            theme={props.theme}
            onAction={props.onAction}
          />
        ),
        DYNAMIC_COLLECTION: (props) => (
          <DynamicCollection
            config={props.config as any}
            theme={props.theme}
            onAction={props.onAction}
          />
        ),
        FULL_SCREEN_OVERLAY: (props) => (
          <FullScreenOverlay config={props.config as any} />
        ),
      });
    }, []);

    const handleAction = useCallback(
      (action: Action) => {
        onAction(action);
      },
      [onAction]
    );

    /**
     * Render a single component from the payload
     * Implements graceful degradation for unknown component types
     */
    const renderComponent: ListRenderItem<ComponentConfig> = useCallback(
      ({ item, index }) => {
        try {
          const componentType = item.type as string;

          // Defensive check: component is registered
          if (!ComponentRegistry.isRegistered(componentType)) {
            console.warn(
              `[SDUIRenderer] Unknown component type: ${componentType} at index ${index}`
            );
            return (
              <View key={item.id} style={styles.errorContainer}>
                <View />
              </View>
            );
          }

          const Renderer = ComponentRegistry.get(componentType);
          if (!Renderer) return null;

          return (
            <Renderer
              key={item.id}
              config={item}
              theme={payload.theme}
              onAction={handleAction}
            />
          );
        } catch (error) {
          console.error(`[SDUIRenderer] Error rendering component at index ${index}:`, error);
          return (
            <View key={`error-${index}`} style={styles.errorContainer}>
              <View />
            </View>
          );
        }
      },
      [payload.theme, handleAction]
    );

    const keyExtractor = useCallback(
      (item: ComponentConfig, index: number) => {
        return item.id || `component-${index}`;
      },
      []
    );

    return (
      <View style={styles.container}>
        <FlatList
          data={payload.components}
          renderItem={renderComponent}
          keyExtractor={keyExtractor}
          scrollEventThrottle={16}
          removeClippedSubviews
          maxToRenderPerBatch={3}
          updateCellsBatchingPeriod={50}
          initialNumToRender={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={true}
          decelerationRate={0.98}
        />
      </View>
    );
  },
  (prevProps, nextProps) => {
    // Custom memo comparison
    return (
      prevProps.payload.id === nextProps.payload.id &&
      prevProps.payload.components.length === nextProps.payload.components.length
    );
  }
);

SDUIRendererComponent.displayName = 'SDUIRenderer';

export default SDUIRendererComponent;
