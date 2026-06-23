import React, { memo } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { FullScreenOverlayConfig } from '@types/schema';

interface FullScreenOverlayProps {
  config: FullScreenOverlayConfig;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  content: {
    width: screenWidth,
    height: screenHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const FullScreenOverlayComponent = memo<FullScreenOverlayProps>(
  ({ config }) => {
    const backgroundColor = config.backgroundColor || 'rgba(0, 0, 0, 0)';
    const opacity = config.opacity ?? 1;
    const pointerEvents = config.pointerEvents || 'none';

    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor,
            opacity,
            pointerEvents: pointerEvents as any,
          },
        ]}
      >
        <View style={styles.content}>
          {/* Placeholder for Lottie animation or WebP overlay */}
          <ActivityIndicator size="large" color="#FF9933" />
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.config.id === nextProps.config.id &&
      prevProps.config.animation_url === nextProps.config.animation_url
    );
  }
);

FullScreenOverlayComponent.displayName = 'FullScreenOverlay';

export default FullScreenOverlayComponent;
