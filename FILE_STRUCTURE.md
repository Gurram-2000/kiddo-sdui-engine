# Project File Structure & Purpose

## 📁 Directory Structure

```
kiddo-sdui-engine/
│
├── 📄 Root Configuration Files
│   ├── package.json           # NPM dependencies and scripts
│   ├── tsconfig.json          # TypeScript strict configuration
│   ├── babel.config.js        # Babel transpiler config with path aliases
│   ├── app.json               # Expo app configuration
│   ├── index.js               # App entry point
│   ├── .gitignore             # Git ignore rules
│   └── .eslintignore          # ESLint ignore rules
│
├── 📚 Documentation
│   ├── README.md              # Main documentation (architecture overview)
│   ├── QUICK_START.md         # 5-minute setup guide
│   ├── ARCHITECTURE.md        # Design patterns & decisions
│   ├── INTEGRATION_GUIDE.md   # Backend integration examples
│   └── FILE_STRUCTURE.md      # This file
│
├── 🎯 App Entry Point
│   └── app/
│       └── App.tsx            # Root component (state setup, initialization)
│
└── 🚀 Source Code (src/)
    │
    ├── types/                 # TypeScript type definitions
    │   ├── schema.ts         # Core SDUI component schemas
    │   ├── actions.ts        # Action type definitions & dispatch contracts
    │   └── index.ts          # Type exports
    │
    ├── components/            # React components (atomic & composed)
    │   ├── ProductCard.tsx    # Single product item (memoized)
    │   ├── BannerHero.tsx     # Full-width hero banner
    │   ├── ProductGrid.tsx    # 2x2 grid layout
    │   ├── DynamicCollection.tsx # Horizontal scrolling carousel (nested FlatList)
    │   └── FullScreenOverlay.tsx # Campaign overlay layer
    │
    ├── registry/              # Component factory pattern
    │   └── ComponentRegistry.ts # Dynamic component resolution
    │
    ├── engine/                # Core SDUI rendering engine
    │   ├── SDUIRenderer.tsx   # Main renderer (processes JSON → components)
    │   ├── ActionDispatcher.ts # Centralized action handler
    │   └── ThemeContext.tsx   # React Context for OTA theming
    │
    ├── state/                 # State management (Zustand stores)
    │   ├── CartStore.ts       # Cart state (no global re-renders)
    │   └── CampaignStore.ts   # Campaign & theme management
    │
    ├── payloads/              # Mock JSON configurations
    │   ├── defaultPayload.ts         # Default homepage
    │   ├── backToSchoolPayload.ts    # Back to School campaign
    │   ├── summerPlayhousePayload.ts # Summer Festival campaign
    │   ├── mysteryGiftPayload.ts     # Mystery Gift Carnival campaign
    │   └── index.ts                  # Payload exports
    │
    ├── utils/                 # Utility functions
    │   ├── logger.ts         # Centralized logging service
    │   └── cache.ts          # In-memory cache for media files
    │
    └── hooks/                 # Custom React hooks (future)
        └── (empty - ready for custom hooks)

```

---

## 📋 File-by-File Guide

### Root Configuration

#### `package.json`
- **Purpose**: NPM package metadata and dependencies
- **Key Scripts**:
  - `npm run dev` - Start Expo dev server
  - `npm run build` - Compile TypeScript
  - `npm run lint` - Type checking
- **Dependencies**:
  - `react` / `react-native` - UI framework
  - `expo` - Native development platform
  - `zustand` - State management
  - `lottie-react-native` - Animations (ready for use)
  - `@shopify/flash-list` - High-performance list rendering

#### `tsconfig.json`
- **Purpose**: TypeScript strict configuration
- **Key Settings**:
  - `strict: true` - Strict type checking
  - Path aliases for clean imports (`@types`, `@components`, etc.)
  - Full type safety enforcement

#### `babel.config.js`
- **Purpose**: Babel transpiler configuration
- **Features**:
  - Module resolver with path aliases
  - Automatic JSX runtime
  - TypeScript support

#### `app.json`
- **Purpose**: Expo app configuration
- **Includes**:
  - App name, slug, version
  - iOS and Android configuration
  - Splash screen and icon setup
  - Orientation preferences

#### `index.js`
- **Purpose**: Application entry point
- **Does**: Registers root App component with Expo

---

### Documentation

#### `README.md`
**The main documentation file**
- Architecture overview
- Feature descriptions
- Setup instructions
- Component development guide
- State management explanation
- Performance optimization details

#### `QUICK_START.md`
**5-minute setup for developers**
- Prerequisites
- Installation
- Running the app
- Common tasks with code examples
- Debugging tips
- Troubleshooting

#### `ARCHITECTURE.md`
**Deep dive into design patterns**
- Factory Pattern (Component Registry)
- Observer Pattern (Zustand)
- Provider Pattern (Theme Context)
- Dispatcher Pattern (Action Handling)
- Memoization Pattern
- Virtualization Pattern
- Error Boundary Pattern
- TypeScript strategy
- Performance characteristics
- Testing strategies

#### `INTEGRATION_GUIDE.md`
**Production integrations**
- Backend API integration
- Analytics tracking
- Deep linking
- Coupon system
- User authentication
- Image caching
- Push notifications
- Error handling
- Testing integration points

---

### App Layer

#### `app/App.tsx`
**Root component - orchestration hub**
- Initializes campaigns from payloads
- Sets up action dispatcher
- Provides theme context
- Connects state stores
- Handles initial setup on mount

**Key Responsibilities**:
1. Load all campaigns
2. Initialize default campaign
3. Set up action handlers
4. Provide theme to component tree
5. Connect navigation (when needed)

---

### Type Definitions (`src/types/`)

#### `schema.ts`
**Core SDUI data structures**
```typescript
- ComponentType (enum) - All component types
- ComponentConfig (union) - Any valid component configuration
- Action (interface) - Action structure
- Theme (interface) - Color palette
- LayoutPayload (interface) - Complete screen configuration
- Campaign (interface) - Campaign with theme + payload
```

**Used by**: Components, renderer, payloads

#### `actions.ts`
**Action definitions and handlers**
```typescript
- ActionType (enum) - All action types
- Action type interfaces (ADD_TO_CART, DEEP_LINK, etc.)
- ActionPayload (union type) - Type-safe action dispatch
- ActionHandler (type) - Handler function signature
```

**Used by**: Components, action dispatcher, payloads

---

### Components (`src/components/`)

#### `ProductCard.tsx`
**Atomic product item component**
- **Props**: `product`, `theme`, `onAction`, `width`
- **Memoization**: Custom comparison prevents unnecessary re-renders
- **Features**:
  - Price display with optional discount
  - Stock status indicator
  - Add to cart button
  - Shadow and styling
- **Performance**: O(1) re-render check, no cascading updates

#### `BannerHero.tsx`
**Full-width promotional banner**
- **Props**: `config`, `theme`, `onAction`
- **Features**:
  - Configurable height
  - Overlay text with semi-transparent background
  - Tap to trigger action
- **Use Cases**: Campaign headers, hero images

#### `ProductGrid.tsx`
**2x2 grid layout for products**
- **Props**: `config`, `theme`, `onAction`
- **Features**:
  - Configurable columns
  - Responsive spacing
  - Wrapped ProductCard components
- **Performance**: Individual cards memoized

#### `DynamicCollection.tsx`
**Horizontal scrolling carousel (CRITICAL)**
- **Props**: `config`, `theme`, `onAction`
- **Features**:
  - Nested horizontal FlatList
  - Optimized rendering
  - Momentum scrolling
  - Responsive item width
- **Performance**:
  - `removeClippedSubviews` prevents memory leaks
  - `maxToRenderPerBatch={5}` for smooth frames
  - `scrollEventThrottle={16}` for 60fps

#### `FullScreenOverlay.tsx`
**Campaign overlay layer**
- **Props**: `config`
- **Features**:
  - Configurable opacity
  - `pointerEvents="none"` for click-through
  - Ready for Lottie animation integration
- **Use Cases**: Confetti, animations, visual effects

---

### Component Registry (`src/registry/`)

#### `ComponentRegistry.ts`
**Factory pattern implementation**
- **Method**: `register(type, renderer)` - Register component
- **Method**: `get(type)` - Get component (returns null if unknown)
- **Method**: `isRegistered(type)` - Check if registered
- **Benefit**: Graceful degradation for unknown types

**Used by**: SDUIRenderer

---

### Engine (`src/engine/`)

#### `SDUIRenderer.tsx`
**Main SDUI rendering engine**
- **Input**: `LayoutPayload` (JSON configuration)
- **Output**: Rendered React component tree
- **Key Features**:
  1. Registers all components on mount
  2. Renders components via ComponentRegistry
  3. Handles unknown types gracefully
  4. Optimized with FlatList virtualization
  5. Error boundaries for resilience

**Rendering Flow**:
1. Receive payload
2. For each component in payload:
   - Look up in registry
   - Render if found
   - Skip if not found (graceful degradation)

#### `ActionDispatcher.ts`
**Centralized action handling**
- **Method**: `initialize(context)` - Set up handlers
- **Method**: `dispatch(action)` - Route to handler
- **Method**: `setHandler(type, handler)` - Add handler

**Design**: Decouples components from business logic

**Handler Types**:
- `onAddToCart` - Add product to cart
- `onRemoveFromCart` - Remove from cart
- `onDeepLink` - Navigate to URL
- `onViewProduct` - Track product view
- `onTrackEvent` - Send analytics
- `onApplyCoupon` - Apply discount code
- `onApplyMysteryGift` - Mystery gift logic

#### `ThemeContext.tsx`
**Over-The-Air (OTA) theming**
- **Provider**: `ThemeProvider` - Wraps component tree
- **Hook**: `useTheme()` - Access current theme
- **Hook**: `useUpdateTheme()` - Update theme

**Features**:
- Runtime color palette switching
- No app restart required
- React Context API
- Type-safe theme structure

---

### State Management (`src/state/`)

#### `CartStore.ts`
**Cart state using Zustand**
- **Type**: Zustand store with devtools
- **State**:
  - `items[]` - Cart items with quantity
  - `totalItems` - Number of items
  - `totalPrice` - Sum of prices
- **Methods**:
  - `addItem()` - Add or increment product
  - `removeItem()` - Remove product
  - `updateQuantity()` - Change quantity
  - `clearCart()` - Empty cart
  - `getItemById()` - Get specific item

**Performance**: Only subscribing components re-render

#### `CampaignStore.ts`
**Campaign and theme management**
- **Type**: Zustand store
- **State**:
  - `campaigns[]` - Registered campaigns
  - `activeCampaignId` - Currently active
  - `currentPayload` - Active campaign's JSON
  - `currentTheme` - Active campaign's theme
- **Methods**:
  - `addCampaign()` - Register campaign
  - `setActiveCampaign()` - Switch campaign
  - `getCurrentCampaign()` - Get active
  - `updateCampaignTheme()` - Update theme

**Trigger**: Setting active campaign updates UI instantly

---

### Payloads (`src/payloads/`)

#### `defaultPayload.ts`
**Default homepage configuration**
- Components: BannerHero, DynamicCollection, ProductGrid
- Theme: Kiddo brand colors (#FF9933)
- Products: Baby essentials, feeding, clothing

#### `backToSchoolPayload.ts`
**Back to School Mega-Sale campaign**
- Theme: Bright yellow + primary blue
- Products: Lunchboxes, stationery, school supplies
- Collections: "Lunchboxes & Bags", school grid

#### `summerPlayhousePayload.ts`
**Summer Playhouse Festival campaign**
- Theme: Ocean blue palette
- Products: Water toys, beach items, event tickets
- Special: Petting Zoo event booking

#### `mysteryGiftPayload.ts`
**Mystery Gift Carnival campaign**
- Theme: Carnival red + gold accents
- Products: Mystery boxes, referral bonuses
- Overlay: Confetti animation (ready for Lottie)
- Actions: Mystery gift coupon application

#### `index.ts`
**Export all payloads**
```typescript
export * from './defaultPayload';
export * from './backToSchoolPayload';
// ... etc
```

**Used by**: App.tsx for initialization

---

### Utilities (`src/utils/`)

#### `logger.ts`
**Centralized logging service**
- **Methods**: `debug()`, `info()`, `warn()`, `error()`
- **Features**:
  - Timestamps on all logs
  - Development mode flag
  - Consistent formatting
  - Easy to redirect to backend

**Used by**: Entire codebase for debugging

#### `cache.ts`
**In-memory cache with TTL**
- **Methods**:
  - `set(key, data, ttl)` - Cache data
  - `get(key)` - Retrieve (null if expired)
  - `has(key)` - Check existence
  - `delete(key)` - Remove entry
  - `clear()` - Clear all
  - `getStats()` - Cache info

**Use Cases**: Caching payloads, images, API responses

---

## 🔄 Data Flow Example

### User Adds Product to Cart

```
1. ProductCard rendered
   ├─ Displays product
   └─ Shows "Add to Cart" button

2. User taps button
   └─ onAction called with action object

3. Component calls onAction()
   └─ Dispatches action through props

4. SDUIRenderer receives action
   └─ Passes to ActionDispatcher

5. ActionDispatcher.dispatch()
   └─ Routes to onAddToCart handler

6. Handler calls useCartStore().addItem()
   └─ Zustand updates cart state

7. CartStore updated
   ├─ totalPrice changes
   ├─ items[] changes
   └─ Only subscribed components re-render

8. NO GLOBAL RE-RENDER ✅
   └─ SDUIRenderer stays stable
   └─ Other products don't re-render
   └─ Performance maintained
```

---

## 🎯 Component Registration Flow

```
App.tsx starts
  ↓
SDUIRenderer mounted
  ↓
useEffect runs (registration)
  ↓
ComponentRegistry.registerBulk()
  ├─ BANNER_HERO → BannerHero component
  ├─ PRODUCT_GRID_2X2 → ProductGrid component
  ├─ DYNAMIC_COLLECTION → DynamicCollection component
  └─ FULL_SCREEN_OVERLAY → FullScreenOverlay component
  ↓
FlatList renders components[]
  ├─ For each component config
  │  ├─ Get type string
  │  ├─ Lookup in registry
  │  ├─ Render component if found
  │  └─ Skip if not found (graceful)
  └─ All rendered as single vertical list
```

---

## 📊 Performance Checkpoints

**Virtual List Optimization**:
- ✅ `removeClippedSubviews` - Remove off-screen views
- ✅ `maxToRenderPerBatch` - Batch rendering
- ✅ `initialNumToRender` - Min initial render
- ✅ `keyExtractor` - Stable keys

**Memoization Boundaries**:
- ✅ ProductCard memoized with custom comparison
- ✅ Dynamic Collection memoized
- ✅ useCallback for handlers

**State Isolation**:
- ✅ Cart updates don't trigger SDUIRenderer re-render
- ✅ Theme changes isolated to ThemeContext subscribers
- ✅ Campaign changes isolated to CampaignStore subscribers

---

## 🚀 Key Files for Understanding

**Start Here**:
1. [README.md](README.md) - Architecture overview
2. [QUICK_START.md](QUICK_START.md) - Get running
3. [app/App.tsx](app/App.tsx) - See how it ties together

**Deep Dive**:
4. [src/engine/SDUIRenderer.tsx](src/engine/SDUIRenderer.tsx) - Main renderer
5. [src/registry/ComponentRegistry.ts](src/registry/ComponentRegistry.ts) - Factory pattern
6. [src/state/CartStore.ts](src/state/CartStore.ts) - State isolation
7. [ARCHITECTURE.md](ARCHITECTURE.md) - Design patterns

**Integration**:
8. [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) - Backend setup

---

This file structure is designed for:
- ✅ **Scalability** - Easy to add new components/campaigns
- ✅ **Maintainability** - Clear separation of concerns
- ✅ **Performance** - Optimized rendering at every level
- ✅ **Type Safety** - Full TypeScript strict mode
- ✅ **Developer Experience** - Well-documented, clear patterns
