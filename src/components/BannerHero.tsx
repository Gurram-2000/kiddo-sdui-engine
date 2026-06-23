import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { BannerHeroConfig, Action, Theme } from '@types/schema';

interface BannerHeroProps {
  config: BannerHeroConfig;
  theme: Theme;
  onAction: (action: Action) => void;
}

const { width: screenWidth } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
    justifyContent: 'flex-end',
  },
  image: {
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    justifyContent: 'flex-end',
  },
  content: {
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

const BannerHeroComponent = memo<BannerHeroProps>(
  ({ config, theme, onAction }) => {
    const handleBannerPress = () => {
      if (config.action) {
        onAction(config.action);
      }
    };

    const height = config.height || 240;
    const backgroundColor = config.backgroundColor || theme.background;

    return (
      <View style={[styles.container, { backgroundColor }]}>
        <TouchableOpacity
          activeOpacity={config.action ? 0.7 : 1}
          onPress={handleBannerPress}
          style={[styles.imageContainer, { height }]}
        >
          <Image
            source={{ uri: config.imageUrl }}
            style={[styles.image, { height }]}
            resizeMode="cover"
          />

          {(config.title || config.subtitle) && (
            <View
              style={[
                styles.overlay,
                {
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                },
              ]}
            >
              <View style={styles.content}>
                {config.title && (
                  <Text
                    style={[
                      styles.title,
                      {
                        color: '#fff',
                      },
                    ]}
                    numberOfLines={2}
                  >
                    {config.title}
                  </Text>
                )}
                {config.subtitle && (
                  <Text
                    style={[
                      styles.subtitle,
                      {
                        color: '#fff',
                      },
                    ]}
                    numberOfLines={2}
                  >
                    {config.subtitle}
                  </Text>
                )}
              </View>
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.config.id === nextProps.config.id &&
      prevProps.config.imageUrl === nextProps.config.imageUrl &&
      prevProps.theme.primary === nextProps.theme.primary
    );
  }
);

BannerHeroComponent.displayName = 'BannerHero';

export default BannerHeroComponent;
