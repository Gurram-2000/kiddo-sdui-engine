# Kiddo SDUI Engine - Production-Ready Implementation

A highly optimized, production-ready Server-Driven UI (SDUI) engine for React Native built for the Kiddo Q-commerce platform. This implementation demonstrates enterprise-grade patterns for dynamic UI rendering, performance optimization, and live campaign management.

## 🎯 Architecture Overview

### Core Components

```
kiddo-sdui-engine/
├── src/
│   ├── types/                  # TypeScript strict type definitions
│   │   ├── schema.ts          # Core SDUI schemas
│   │   ├── actions.ts         # Action type definitions
│   │   └── index.ts
│   ├── components/            # Atomic UI components
│   │   ├── ProductCard.tsx    # Individual product card (memoized)
│   │   ├── BannerHero.tsx     # Full-width promotional banner
│   │   ├── ProductGrid.tsx    # 2x2 grid layout
│   │   ├── DynamicCollection.tsx # Horizontal scrolling carousel
│   │   └── FullScreenOverlay.tsx # Campaign overlay
│   ├── registry/              # Component factory pattern
│   │   └── ComponentRegistry.ts
│   ├── engine/                # Core rendering engine
│   │   ├── SDUIRenderer.tsx   # Main payload renderer
│   │   ├── ActionDispatcher.ts # Centralized action handler
│   │   └── ThemeContext.tsx   # OTA theming provider
│   ├── state/                 # Zustand stores (local state collocation)
│   │   ├── CartStore.ts       # Cart state (no global re-renders)
│   │   └── CampaignStore.ts   # Campaign management
│   ├── payloads/              # Mock JSON configurations
│   │   ├── defaultPayload.ts
│   │   ├── backToSchoolPayload.ts
│   │   ├── summerPlayhousePayload.ts
│   │   ├── mysteryGiftPayload.ts
│   │   └── index.ts
│   ├── utils/                 # Utilities
│   │   ├── logger.ts          # Centralized logging
│   │   └── cache.ts           # Media cache pipeline
│   └── hooks/                 # Custom React hooks
├── app/
│   └── App.tsx               # Root component
├── package.json
├── tsconfig.json
├── app.json                   # Expo configuration
├── babel.config.js
└── index.js
```

## ✨ Key Features

### 1. **Factory Pattern Component Registry**
- Dynamically register and resolve components
- Graceful degradation for unknown component types
- Scalable, maintainable component architecture
- No brittle switch statements

### 2. **Dynamic Collections (Nested Lists)**
- Horizontal FlatList completely nested inside vertical FlatList
- Optimized rendering with `removeClippedSubviews` and `maxToRenderPerBatch`
- Preserves scroll momentum and prevents memory leaks
- Uses `scrollEventThrottle={16}` for smooth 60fps performance

### 3. **Action Dispatcher**
- Centralized handling of all user interactions
- Decouples components from business logic
- Type-safe action contracts
- Extensible handler system

### 4. **Local State Collocation with Zustand**
- Cart operations don't trigger global re-renders
- Individual product card updates are isolated
- Global interface doesn't re-render
- Enables performance at scale (30+ components)

### 5. **Over-The-Air (OTA) Theming**
- Runtime theme injection via React Context
- Dynamic color palette switching
- Campaign-specific theme overrides
- No app binary updates required

### 6. **Defensive Resilience**
- Graceful error handling
- Unknown component types silently drop
- Corrupted metadata won't crash the app
- Surrounding UI tree remains stable

## 🚀 Live Campaigns

### Campaign Architectures Included

#### 1. Back to School Mega-Sale
- **Theme**: Bright yellow & primary blue
- **Components**: Lunchboxes carousel, stationery grid
- **Customization**: Dynamic color injection, icon animation

#### 2. Summer Playhouse Festival
- **Theme**: Ocean blue palette
- **Components**: Water toys carousel, Petting Zoo event booking
- **Customization**: Event-specific UI blocks, animated overlays

#### 3. Mystery Gift Carnival
- **Theme**: Carnival red & gold accents
- **Components**: Mystery boxes, interactive games, referral bonuses
- **Overlay**: Confetti animation with `pointerEvents="none"`

## 📊 Performance Optimizations

### React.memo Boundaries
- Components only re-render on specific prop changes
- Custom comparison functions for complex props

### Virtual List Optimization
- FlatList/FlashList configuration for 60fps
- `removeClippedSubviews` for memory efficiency
- `maxToRenderPerBatch` for frame rate consistency

### Key Extractor Strategy
- Strict identity mapping prevents layout thrashing
- Prevents unnecessary re-renders

### Memory Management
- Zustand stores don't bloat with payload data
- Cache pipeline for remote media files
- Lazy component registration on mount

## 🔒 TypeScript Strict Mode

All code is written in **strict mode**:
- `strict: true` in tsconfig.json
- `noImplicitAny: true`
- `noUnusedLocals: true`
- `noFallthroughCasesInSwitch: true`

## 📱 Setup & Running

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`

### Installation
```bash
cd kiddo-sdui-engine
npm install
```

### Running
```bash
npm run dev        # Expo dev server
npm run android    # Android emulator
npm run ios        # iOS simulator
npm run web        # Web browser
npm run build      # TypeScript compilation
```

## 🏗️ Adding Components

1. Create component in `src/components/`
2. Register in `SDUIRenderer.tsx`
3. Add type to `src/types/schema.ts`

## 📊 State Management

- **Cart**: Zustand store (no global re-renders)
- **Campaigns**: Zustand store with theme management
- **Themes**: React Context (OTA injection)