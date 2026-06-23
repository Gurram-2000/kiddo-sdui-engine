import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Campaign, LayoutPayload, Theme } from '@types/schema';

/**
 * Campaign Store
 * Manages live campaigns and their theme configurations
 * Enables dynamic campaign switching without app binary updates
 */

interface CampaignState {
  campaigns: Campaign[];
  activeCampaignId: string | null;
  currentPayload: LayoutPayload | null;
  currentTheme: Theme;

  // Actions
  addCampaign: (campaign: Campaign) => void;
  removeCampaign: (campaignId: string) => void;
  setActiveCampaign: (campaignId: string) => void;
  getCurrentCampaign: () => Campaign | undefined;
  updateCampaignTheme: (campaignId: string, theme: Theme) => void;
}

export const useCampaignStore = create<CampaignState>()(
  devtools(
    (set, get) => ({
      campaigns: [],
      activeCampaignId: null,
      currentPayload: null,
      currentTheme: {
        primary: '#FF9933',
        secondary: '#FF6B6B',
        background: '#FFF5E6',
        text: '#000000',
        accent: '#4CAF50',
      },

      addCampaign: (campaign) => {
        set((state) => {
          // Prevent duplicates
          if (state.campaigns.some((c) => c.id === campaign.id)) {
            return state;
          }
          return {
            campaigns: [...state.campaigns, campaign],
          };
        });
      },

      removeCampaign: (campaignId) => {
        set((state) => {
          const newCampaigns = state.campaigns.filter((c) => c.id !== campaignId);
          const newActiveCampaignId =
            state.activeCampaignId === campaignId ? null : state.activeCampaignId;

          return {
            campaigns: newCampaigns,
            activeCampaignId: newActiveCampaignId,
          };
        });
      },

      setActiveCampaign: (campaignId) => {
        set((state) => {
          const campaign = state.campaigns.find((c) => c.id === campaignId);
          if (!campaign) {
            console.warn(
              `[CampaignStore] Campaign not found: ${campaignId}`
            );
            return state;
          }

          return {
            activeCampaignId: campaignId,
            currentPayload: campaign.payload,
            currentTheme: campaign.theme,
          };
        });
      },

      getCurrentCampaign: () => {
        const state = get();
        if (!state.activeCampaignId) return undefined;
        return state.campaigns.find((c) => c.id === state.activeCampaignId);
      },

      updateCampaignTheme: (campaignId, theme) => {
        set((state) => {
          const campaign = state.campaigns.find((c) => c.id === campaignId);
          if (!campaign) return state;

          campaign.theme = theme;

          // Update current theme if this is the active campaign
          if (state.activeCampaignId === campaignId) {
            return {
              campaigns: [...state.campaigns],
              currentTheme: theme,
            };
          }

          return {
            campaigns: [...state.campaigns],
          };
        });
      },
    }),
    {
      name: 'campaign-store',
    }
  )
);
