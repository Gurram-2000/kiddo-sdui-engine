import React, { memo, useCallback, useMemo } from 'react';
import { View, FlatList, Text, StyleSheet, Dimensions } from 'react-native';
import { DynamicCollectionConfig, Action, Theme } from '@types/schema';
import ProductCard from './ProductCard';

interface DynamicCollectionProps {
  config: DynamicCollectionConfig;
  theme: Theme;
  onAction: (action: Action) => void;
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  headerContainer: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  scrollContainer: {
    overflow: 'hidden',
  },
  listContentContainerStyle: {
    paddingHorizontal: 12,
    gap: 8,
  },
});

const { width: screenWidth } = Dimensions.get('window');

const DynamicCollectionComponent = memo<DynamicCollectionProps>(
  ({ config, theme, onAction }) => {
    const itemWidth = config.itemWidth || screenWidth * 0.4;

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

    const renderProduct = useCallback(
      ({ item }: any) => (
        <View style={{ width: itemWidth }}>
          <ProductCard
            product={item}
            theme={theme}
            onAction={handleProductAction}
            width={itemWidth - 8}
          />
        </View>
      ),
      [itemWidth, theme, handleProductAction]
    );

    const keyExtractor = useCallback((item: any, index: number) => {
      return item.id || `collection-product-${index}`;
    }, []);

    const memoizedData = useMemo(() => config.products, [config.products]);

    return (
      <View style={styles.container}>
        {config.title && (
          <Text
            style={[
              styles.title,
              {
                color: theme.text || '#000',
              },
            ]}
          >
            {config.title}
          </Text>
        )}

        <View style={styles.scrollContainer}>
          <FlatList
            data={memoizedData}
            renderItem={renderProduct}
            keyExtractor={keyExtractor}
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            removeClippedSubviews
            maxToRenderPerBatch={5}
            updateCellsBatchingPeriod={50}
            initialNumToRender={3}
            scrollIndicatorInsets={{ right: 1 }}
            contentContainerStyle={styles.listContentContainerStyle}
            decelerationRate={0.95}
          />
        </View>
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

DynamicCollectionComponent.displayName = 'DynamicCollection';

export default DynamicCollectionComponent;
