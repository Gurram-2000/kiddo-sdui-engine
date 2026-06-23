import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { ProductCardConfig, Action, Theme } from '@types/schema';

interface ProductCardProps {
  product: ProductCardConfig;
  theme: Theme;
  onAction: (action: Action) => void;
  width?: number;
}

const { width: screenWidth } = Dimensions.get('window');

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  imageContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#f0f0f0',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    zIndex: 10,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 18,
  },
  priceContainer: {
    marginBottom: 12,
    gap: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  discount: {
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  stockStatus: {
    fontSize: 11,
    marginTop: 4,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

const ProductCardComponent = memo<ProductCardProps>(
  ({ product, theme, onAction, width }) => {
    const cardWidth = width || (screenWidth - 24) / 2;

    const handleAddToCart = () => {
      if (product.action) {
        onAction(product.action);
      }
    };

    const isOutOfStock = product.inStock === false;
    const hasDiscount = product.discount && product.discount > 0;
    const discountedPrice = hasDiscount
      ? product.price * (1 - product.discount / 100)
      : product.price;

    const containerStyle = {
      ...styles.card,
      width: cardWidth,
      backgroundColor: '#fff',
      borderColor: theme.primary,
      borderWidth: 0.5,
    };

    const badgeStyle = hasDiscount
      ? {
          ...styles.badge,
          backgroundColor: '#FF6B6B',
        }
      : null;

    const buttonStyle = {
      ...styles.button,
      backgroundColor: isOutOfStock ? '#ccc' : theme.primary,
    };

    const buttonTextStyle = {
      ...styles.buttonText,
      color: '#fff',
    };

    return (
      <View style={containerStyle}>
        {/* Image Container */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          {product.badge && !hasDiscount && (
            <View
              style={{
                ...styles.badge,
                backgroundColor: theme.accent || '#FF6B6B',
              }}
            >
              <Text
                style={{
                  ...styles.badgeText,
                  color: '#fff',
                }}
              >
                {product.badge}
              </Text>
            </View>
          )}
          {hasDiscount && (
            <View style={badgeStyle}>
              <Text
                style={{
                  ...styles.badgeText,
                  color: '#fff',
                }}
              >
                {product.discount}% OFF
              </Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text numberOfLines={2} style={{ ...styles.name, color: theme.text || '#000' }}>
            {product.name}
          </Text>

          {/* Price Section */}
          <View style={styles.priceContainer}>
            <View style={styles.priceRow}>
              <Text
                style={{
                  ...styles.price,
                  color: theme.primary,
                }}
              >
                ₹{discountedPrice.toFixed(0)}
              </Text>
              {hasDiscount && (
                <Text
                  style={{
                    ...styles.originalPrice,
                    color: theme.text || '#666',
                  }}
                >
                  ₹{product.price.toFixed(0)}
                </Text>
              )}
            </View>

            {/* Stock Status */}
            {isOutOfStock && (
              <Text
                style={{
                  ...styles.stockStatus,
                  color: '#FF6B6B',
                }}
              >
                Out of Stock
              </Text>
            )}
          </View>

          {/* Add to Cart Button */}
          <TouchableOpacity
            style={[buttonStyle, isOutOfStock && styles.disabledButton]}
            disabled={isOutOfStock}
            onPress={handleAddToCart}
          >
            <Text style={buttonTextStyle}>
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    // Custom memo comparison for performance
    return (
      prevProps.product.id === nextProps.product.id &&
      prevProps.theme.primary === nextProps.theme.primary &&
      prevProps.width === nextProps.width
    );
  }
);

ProductCardComponent.displayName = 'ProductCard';

export default ProductCardComponent;
