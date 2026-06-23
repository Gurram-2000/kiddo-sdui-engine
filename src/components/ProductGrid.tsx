import React, { memo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { ProductGridConfig, Action, Theme } from '@types/schema';
import ProductCard from './ProductCard';

interface ProductGridProps {
  config: ProductGridConfig;
  theme: Theme;
  onAction: (action: Action) => void;
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    marginBottom: 8,
  },
});

const ProductGridComponent = memo<ProductGridProps>(
  ({ config, theme, onAction }) => {
    const columns = config.columns || 2;
    const itemWidth = (100 / columns) as any;
    const spacing = config.spacing || 8;

    const handleProductAction = useCallback(
      (action: Action) => {
        if (config.action) {
          onAction(config.action);
        } else {
          onAction(action);
        }
      },
      [config.action, onAction]
    );

    const renderProducts = () => {
      return config.products.map((product, index) => (
        <View
          key={product.id || `product-${index}`}
          style={[
            styles.gridItem,
            {
              width: `${itemWidth}%`,
              paddingHorizontal: spacing / 2,
            },
          ]}
        >
          <ProductCard
            product={product}
            theme={theme}
            onAction={handleProductAction}
          />
        </View>
      ));
    };

    return (
      <View style={[styles.container, { marginHorizontal: -spacing / 2 }]}>
        <View style={styles.grid}>{renderProducts()}</View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.config.id === nextProps.config.id &&
      prevProps.config.products.length === nextProps.config.products.length &&
      prevProps.theme.primary === nextProps.theme.primary
    );
  }
);

ProductGridComponent.displayName = 'ProductGrid';

export default ProductGridComponent;
