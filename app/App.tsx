import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { ThemeProvider } from '@src/engine/ThemeContext';
import SDUIRenderer from '@src/engine/SDUIRenderer';
import ActionDispatcher from '@src/engine/ActionDispatcher';
import { useCampaignStore } from '@src/state/CampaignStore';
import { useCartStore } from '@src/state/CartStore';
import {
  defaultPayload,
  backToSchoolPayload,
  summerPlayhousePayload,
  mysteryGiftPayload,
} from '@payloads/index';
import { ActionPayload, ActionType } from '@types/actions';
import Logger from '@src/utils/logger';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5E6',
  },
  safeArea: {
    flex: 1,
  },
});

/**
 * Root App Component
 * Orchestrates the SDUI engine with state management and theming
 */
const App: React.FC = () => {
  const { campaigns, setActiveCampaign, addCampaign, currentPayload, currentTheme } =
    useCampaignStore();
  const { addItem } = useCartStore();

  /**
   * Initialize campaigns on app mount
   */
  useEffect(() => {
    try {
      // Register all campaigns
      addCampaign({
        id: 'default',
        name: 'Default Homepage',
        theme: defaultPayload.theme,
        payload: defaultPayload,
        active: true,
      });

      addCampaign({
        id: 'back-to-school',
        name: 'Back to School Mega-Sale',
        theme: backToSchoolPayload.theme,
        payload: backToSchoolPayload,
        active: false,
      });

      addCampaign({
        id: 'summer-playhouse',
        name: 'Summer Playhouse Festival',
        theme: summerPlayhousePayload.theme,
        payload: summerPlayhousePayload,
        active: false,
      });

      addCampaign({
        id: 'mystery-gift-carnival',
        name: 'Mystery Gift Carnival',
        theme: mysteryGiftPayload.theme,
        payload: mysteryGiftPayload,
        active: false,
      });

      // Set default campaign as active
      setActiveCampaign('default');

      Logger.info('[App] Campaigns initialized');
    } catch (error) {
      Logger.error('[App] Failed to initialize campaigns:', error);
    }
  }, [addCampaign, setActiveCampaign]);

  /**
   * Initialize action dispatcher
   */
  useEffect(() => {
    ActionDispatcher.initialize({
      onAddToCart: (payload) => {
        try {
          Logger.info('[App] Add to cart:', payload);
          addItem({
            id: payload.id,
            name: payload.name || 'Unknown Product',
            price: payload.price || 0,
            imageUrl: '',
          });
        } catch (error) {
          Logger.error('[App] Add to cart error:', error);
        }
      },
      onDeepLink: (payload) => {
        Logger.info('[App] Deep link:', payload);
        // Implementation for navigation
      },
      onTrackEvent: (payload) => {
        Logger.debug('[App] Track event:', payload);
        // Implementation for analytics
      },
      onApplyCoupon: (payload) => {
        Logger.info('[App] Apply coupon:', payload);
        // Implementation for coupon logic
      },
      onViewProduct: (payload) => {
        Logger.info('[App] View product:', payload);
        // Implementation for product view tracking
      },
      onApplyMysteryGift: (payload) => {
        Logger.info('[App] Apply mystery gift:', payload);
        // Implementation for mystery gift logic
      },
    });
  }, [addItem]);

  /**
   * Handle action dispatch from components
   */
  const handleAction = useCallback((action: ActionPayload) => {
    ActionDispatcher.dispatch(action);
  }, []);

  // Render nothing while campaigns are being loaded
  if (!currentPayload || !currentTheme) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.safeArea} />
      </SafeAreaView>
    );
  }

  return (
    <ThemeProvider initialTheme={currentTheme}>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={currentTheme.background}
          translucent={false}
        />
        <View style={styles.safeArea}>
          <SDUIRenderer payload={currentPayload} onAction={handleAction} />
        </View>
      </SafeAreaView>
    </ThemeProvider>
  );
};

export default App;
