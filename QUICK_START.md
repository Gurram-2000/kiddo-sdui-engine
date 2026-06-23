# Quick Start Guide - Kiddo SDUI Engine

## 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

This launches the Expo dev server on your terminal. You'll see a QR code.

### 3. Run on Your Device
- **iOS Simulator**: Press `i`
- **Android Emulator**: Press `a`
- **Web Browser**: Press `w`
- **On Physical Device**: Scan QR code with Expo Go app

## Key Files to Know

### Entry Points
- `index.js` - Registers root component
- `app/App.tsx` - Main application component

### Core Logic
- `src/engine/SDUIRenderer.tsx` - Renders JSON payloads
- `src/registry/ComponentRegistry.ts` - Component factory
- `src/engine/ActionDispatcher.ts` - Action handling

### State Management
- `src/state/CartStore.ts` - Cart management (Zustand)
- `src/state/CampaignStore.ts` - Campaign switching

### Components
- `src/components/ProductCard.tsx` - Product item
- `src/components/DynamicCollection.tsx` - Horizontal carousel
- `src/components/ProductGrid.tsx` - 2x2 grid

## Common Tasks

### Switch Campaign
```typescript
import { useCampaignStore } from '@src/state/CampaignStore';

const { setActiveCampaign } = useCampaignStore();

// Switch to Back to School campaign
setActiveCampaign('back-to-school');

// Or Summer Playhouse
setActiveCampaign('summer-playhouse');

// Or Mystery Gift Carnival
setActiveCampaign('mystery-gift-carnival');
```

### Add Product to Cart
```typescript
import { useCartStore } from '@src/state/CartStore';

const { addItem } = useCartStore();

addItem({
  id: 'product-123',
  name: 'Product Name',
  price: 599,
  imageUrl: 'https://...',
});
```

### Handle Custom Action
```typescript
import ActionDispatcher from '@src/engine/ActionDispatcher';

ActionDispatcher.setHandler(
  ActionType.ADD_TO_CART,
  (payload) => {
    console.log('User added to cart:', payload);
    // Your custom logic here
  }
);
```

### Create New Campaign
```typescript
import { useCampaignStore } from '@src/state/CampaignStore';
import { Campaign } from '@types/schema';

const { addCampaign, setActiveCampaign } = useCampaignStore();

const newCampaign: Campaign = {
  id: 'my-campaign',
  name: 'My Custom Campaign',
  theme: {
    primary: '#FF6B6B',
    background: '#FFF0F0',
    text: '#000000',
  },
  payload: {
    id: 'my-campaign-payload',
    campaign: 'my-campaign',
    theme: { /* ... */ },
    components: [ /* ... */ ],
  },
  active: false,
};

addCampaign(newCampaign);
setActiveCampaign('my-campaign');
```

## Testing Components Locally

### Test a Specific Campaign
Edit `app/App.tsx` and change the initial campaign:
```typescript
// Set initial campaign to test
setActiveCampaign('back-to-school');
```

### View All Campaigns
```typescript
const { campaigns } = useCampaignStore();
console.log('Available campaigns:', campaigns.map(c => c.name));
```

### Monitor Cart Changes
```typescript
import { useCartStore } from '@src/state/CartStore';

const { items, totalPrice } = useCartStore();
console.log('Cart:', { items, totalPrice });
```

## Debugging Tips

### Enable Debug Logging
Edit `src/utils/logger.ts`:
```typescript
private isDevelopment = true; // Set to see debug logs
```

### Monitor State Changes
Use React DevTools:
```bash
npm install react-devtools
# In another terminal
react-devtools
```

### Check Component Registry
```typescript
import ComponentRegistry from '@src/registry/ComponentRegistry';

console.log('Registered components:', ComponentRegistry.getRegisteredTypes());
```

## Performance Testing

### Measure Frame Rate
Open Expo dev menu (press `m` or shake device) and enable "Performance Monitor"

### Profile Components
Use React Profiler:
```bash
# Import in your component
import { Profiler } from 'react';

<Profiler id="MyComponent" onRender={(id, phase, actualDuration) => {
  console.log(`${id} (${phase}) took ${actualDuration}ms`);
}}>
  {/* Your component */}
</Profiler>
```

### Monitor Memory
Check Expo dev menu → "Performance" for memory usage

## Troubleshooting

### "Cannot find module '@src/...'"
Make sure `babel.config.js` has module resolver configured with correct paths.

### Components not rendering
1. Check `ComponentRegistry.isRegistered()` for your component type
2. Verify component is exported correctly
3. Check browser console for errors

### Actions not firing
1. Check `ActionDispatcher` is initialized in `App.tsx`
2. Verify action type matches enum in `src/types/actions.ts`
3. Log action dispatch with `Logger.debug()`

### Performance slow
1. Check `React.memo` is applied to components
2. Verify `keyExtractor` returns unique IDs
3. Monitor with Expo performance profiler
4. Check for unnecessary re-renders

## Building for Production

### For iOS
```bash
eas build --platform ios
```

### For Android
```bash
eas build --platform android
```

### Web
```bash
expo export --platform web
```

## Next Steps

1. **Integrate with Backend**: Replace mock payloads with real API calls
2. **Add Analytics**: Implement tracking in `ActionDispatcher`
3. **Customize Themes**: Modify campaign themes in payload files
4. **Add More Components**: Follow component creation pattern
5. **Implement Animations**: Add Lottie animations to overlays

## Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

---

Need help? Check the main [README.md](README.md) for detailed documentation.
