# @getsoren/react-utils

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

> A comprehensive collection of modern React utilities and custom hooks to accelerate your development workflow.

## 📦 Installation

```bash
# bun
bun add @getsoren/react-utils

# npm
npm install @getsoren/react-utils

# yarn
yarn add @getsoren/react-utils

# pnpm
pnpm add @getsoren/react-utils
```

## 🚀 Quick Start

```typescript
import { useInputState, capitalize, phoneNumberAdapter } from '@getsoren/react-utils';

function App() {
  const [email, onEmailChange] = useInputState('');
  const [phone, onPhoneChange] = useInputState('');

  return (
    <form>
      <input 
        type="email" 
        value={email} 
        onChange={onEmailChange}
        placeholder={capitalize('email address')}
      />
      <input 
        type="tel" 
        value={phoneNumberAdapter(phone)} 
        onChange={onPhoneChange}
        placeholder="Phone number"
      />
    </form>
  );
}
```

## 📚 API Documentation

### 🎣 Hooks

#### `useLocalStorage(key, initialValue?, options?)`
Manages data persistence in localStorage with automatic synchronization.

```typescript
const [user, setUser, removeUser] = useLocalStorage('user', { name: '', email: '' });

// With custom options
const [data, setData] = useLocalStorage('data', [], {
  serializer: JSON.stringify,
  deserializer: JSON.parse
});
```

**Parameters:**
- `key`: localStorage key
- `initialValue`: Initial value (optional)
- `options`: Serialization options (optional)

**Returns:** `[value, setValue, removeValue]`

---

#### `useSessionStorage(key, initialValue?, options?)`
Same API as `useLocalStorage`, but backed by sessionStorage: the value survives component unmounts and page reloads, and is cleared when the tab is closed. Perfect for drafts and other per-tab transient state.

```typescript
const [draft, setDraft, removeDraft] = useSessionStorage('form-draft', { title: '' });

// Persist as the user types…
setDraft({ title: 'My title' });

// …and clear it once submitted
removeDraft();
```

**Parameters:**
- `key`: sessionStorage key
- `initialValue`: Initial value (optional)
- `options`: Serialization options (optional)

**Returns:** `[value, setValue, removeValue]`

---

#### `useInputState(initialValue)`
Simplifies input state management with automatic event handling.

```typescript
const [name, onNameChange] = useInputState('');
const [isChecked, onCheckChange] = useInputState(false);

<input type="text" value={name} onChange={onNameChange} />
<input type="checkbox" checked={isChecked} onChange={onCheckChange} />
```

---

#### `useDebounce(value, delayOrOptions)`
Delays execution of a value to prevent excessive calls.

```typescript
// Simple usage
const debouncedSearchTerm = useDebounce(searchTerm, 500);

// With callback
const debouncedValue = useDebounce(inputValue, {
  delay: 300,
  onDebounce: (value) => console.log('Debounced:', value)
});
```

---

#### `useDebouncedFn(callback, delay?)`
Creates a debounced version of a callback function.

```typescript
const debouncedSearch = useDebouncedFn((query: string) => {
  fetchSearchResults(query);
}, 500);

// Will only execute after user stops typing for 500ms
debouncedSearch(inputValue);
```

**Parameters:**
- `callback`: The function to debounce
- `delay`: Delay in milliseconds (default: `300`)

**Returns:** A debounced version of the callback

---

#### `useToggle(initialState?)`
Manages boolean state with toggle functionality.

```typescript
const [isOpen, toggle, setIsOpen] = useToggle(false);

<button onClick={toggle}>
  {isOpen ? 'Close' : 'Open'}
</button>
```

---

#### `useWindowSize()`
Tracks window dimensions in real-time.

```typescript
const { width, height } = useWindowSize();

return (
  <div>
    Size: {width}x{height}
  </div>
);
```

---

#### `useInView(ref, options?)`
Detects if an element is visible in the viewport.

```typescript
const ref = useRef(null);
const isInView = useInView(ref, {
  threshold: 0.5,
  triggerOnce: true
});

<div ref={ref}>
  {isInView ? 'Visible!' : 'Not visible'}
</div>
```

---

#### `useScrollIntoView(ref, options?)`
Scrolls an element into view each time `enabled` turns true: on mount by default, or once a condition holds.

```typescript
// A link such as /orders/42?documents lands on the documents, once the page has its final height
const cardRef = useRef<HTMLDivElement>(null);

useScrollIntoView(cardRef, { enabled: hasDocumentsParam && !isLoading });

<Card ref={cardRef}>...</Card>
```

**Parameters:**
- `ref`: The ref of the element to scroll to
- `options.enabled`: Scrolls each time it turns `true` (default: `true`). Keep it `false` until the data that sizes the page is loaded: scrolled to earlier, the element is pushed out of view when the page grows
- `options.behavior`, `options.block`, `options.inline`: The `ScrollIntoViewOptions` (default: `behavior: 'smooth'`, `block: 'start'`)

---

#### `useDocumentTitle(title)`
Manages document title declaratively.

```typescript
const { setTitle, title } = useDocumentTitle('My App');

// Change title dynamically
setTitle('New Page');
```

---

#### `useHasCamera()`
Tells whether the device can take a photo from a file input: a touch device (phone, tablet) with a camera. A computer's webcam does not count, since browsers ignore `capture` there.

```typescript
const hasCamera = useHasCamera();

{hasCamera && <input type="file" accept="image/*" capture="environment" />}
```

---

#### `useEventListener(eventName, handler, element?, options?)`
Adds event listeners with automatic cleanup.

```typescript
const buttonRef = useRef(null);

useEventListener('click', () => console.log('Clicked!'), buttonRef);
useEventListener('keydown', handleKeyDown); // window by default
```

---

#### `useScript(src, options?)`
Loads external scripts declaratively.

```typescript
const status = useScript('https://example.com/script.js', {
  position: 'body-end',
  enable: true
});

// status: 'idle' | 'loading' | 'ready' | 'error'
```

---

#### `useIntersectionObserver(elementRef, options)`
Advanced intersection observer hook for complex visibility detection.

```typescript
const elementRef = useRef(null);
const entry = useIntersectionObserver(elementRef, {
  threshold: 0.1,
  freezeOnceVisible: true
});

const isVisible = entry?.isIntersecting;
```

---

#### `useIsMounted()`
Returns a function to check if component is still mounted.

```typescript
const isMounted = useIsMounted();

useEffect(() => {
  fetchData().then(data => {
    if (isMounted()) {
      setData(data);
    }
  });
}, []);
```

---

#### `useIsomorphicLayoutEffect(effect, deps?)`
SSR-safe version of `useLayoutEffect` that falls back to `useEffect` on the server.

```typescript
useIsomorphicLayoutEffect(() => {
  // Runs synchronously after DOM mutations on client
  // Falls back to useEffect on server
  measureElement();
}, [dependency]);
```

---

#### `useAudio(src, options?)`
Manages audio playback with full control over play, pause, volume, and progress tracking.

```typescript
const [time, setTime] = useState(0);
const [duration, setDuration] = useState(0);

const { isPlaying, volume, play, pause, toggle, stop, setVolume } = useAudio('/audio/song.mp3', {
  volume: 0.8,
  loop: true,
  autoPlay: false,
  onTimeUpdate: setTime,
  onLoadedMetadata: setDuration,
});

<button onClick={toggle}>{isPlaying ? 'Pause' : 'Play'}</button>
<span>{time}s / {duration}s</span>
<input type="range" min={0} max={1} step={0.1} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
```

**Parameters:**
- `src`: Audio source URL
- `options.volume`: Initial volume from 0 to 1 (default: `1`)
- `options.loop`: Loop playback (default: `false`)
- `options.autoPlay`: Auto-play on load (default: `false`)
- `options.onTimeUpdate`: Callback fired with current playback time in seconds
- `options.onLoadedMetadata`: Callback fired with total duration in seconds when metadata is loaded

**Returns:** `{ isPlaying, volume, error, play, pause, toggle, stop, setVolume }`

### 🛠️ Utilities

#### Type Validation

```typescript
import { isArray, isObject, isString, isNumber, isBoolean, isFunction, isRef } from '@getsoren/react-utils';

if (isArray(data)) {
  // TypeScript knows data is an array
  console.log(data.length);
}

if (isObject(value)) {
  // TypeScript knows value is an object
  console.log(Object.keys(value));
}
```

#### Object Manipulation

```typescript
import { removeObjectProperty, isDeepEqualObject, getObjectValue } from '@getsoren/react-utils';

// Remove property without mutation
const newObj = removeObjectProperty(originalObj, 'propertyToRemove');

// Deep comparison of objects
const areEqual = isDeepEqualObject(obj1, obj2);

// Get nested value with dot notation
const obj = { car: { color: { black: 'dark' } } };
getObjectValue(obj, 'car.color.black');              // "dark"
getObjectValue(obj, 'car.color.red', 'not found');   // "not found"
```

#### String Manipulation

```typescript
import { capitalize, capitalizeName, capitalizeWords, capitalizeFirstLetter } from '@getsoren/react-utils';

capitalize('hello world');     // "Hello world"
capitalizeWords('hello world'); // "Hello World"
capitalizeWords('MAC_NAOURS LE-GRAÇAY', { separators: ['_', '-'] }); // "Mac_Naours Le-Graçay"
capitalizeWords('09MAG370_ERREUR', { keepWordsWithDigits: true, separators: ['_'] }); // "09MAG370_Erreur"
capitalizeFirstLetter('pEMP 12m');        // "PEMP 12m" — the rest kept as written, unlike capitalize
capitalizeName('KILOUTOU - QUETIGNY [avec chauffeur]'); // "Kiloutou - Quetigny [avec chauffeur]" — notes and mixed case kept
capitalizeName('PELLE 7-14T');                          // "Pelle 7-14T" — words with a digit kept
capitalizeName('PEMP', { keepSingleWord: true });       // "PEMP" — may be an acronym
```

#### Number Conversion

```typescript
import { roundToHundredths, toNumberOrZero } from '@getsoren/react-utils';

toNumberOrZero('42');    // 42
toNumberOrZero('abc');   // 0
toNumberOrZero(null);    // 0
toNumberOrZero(true);    // 0 (booleans return 0)
roundToHundredths(106.255); // 106.26 — an amount to the cent
```

#### Files

```typescript
import { fileInputHandler, fileKeyOf, isDocumentFile, isPdfName } from '@getsoren/react-utils';

isPdfName('bon.PDF');        // true — by its extension, whatever its case
isDocumentFile(file);        // an image or a PDF, by its type or else its name
fileKeyOf(file);             // "bon.pdf:1024:1700000000000" — the same each time the same file is picked
<input type="file" onChange={fileInputHandler((files) => upload(files))} />; // emptied after, to pick the same files again
```

#### Decimal Input

A decimal field holds its number with a point and shows it as the user's language writes it.

```typescript
import { formatDecimal, getDecimalSeparator, toDecimalInput } from '@getsoren/react-utils';

// What the field keeps of what is typed: digits and one separator, a typed comma held as a point
toDecimalInput('12,5');        // "12.5"
toDecimalInput('12,345', 2);   // "12.34" — two decimals at most
toDecimalInput('1 200 €');     // "1200"

// What the field shows: the held or stored number, written as the language does
formatDecimal('12.5', 'fr');   // "12,5"
formatDecimal('12.', 'fr');    // "12," — while it is typed too
formatDecimal('12.5', 'en');   // "12.5"
formatDecimal('n/a', 'fr');    // "n/a" — any other text is kept as it is

getDecimalSeparator('fr');     // ","
getDecimalSeparator('en');     // "."

<input
  inputMode="decimal"
  value={formatDecimal(amount, language)}
  onChange={({ target }) => setAmount(toDecimalInput(target.value, 2))}
/>
```

#### GPS Coordinates
```typescript
import { isOnlyGpsCoordinates, mayHoldGpsCoordinates, parseGpsCoordinates } from '@getsoren/react-utils';

// Degrees, minutes and seconds, as maps copy them
parseGpsCoordinates(`48°51'24.1"N 2°21'07.9"E`); // { lat: 48.8566944, lng: 2.3521944 }

// Decimal degrees
parseGpsCoordinates('48.856694, 2.352194'); // { lat: 48.856694, lng: 2.352194 }
parseGpsCoordinates('48,856694 2,352194'); // { lat: 48.856694, lng: 2.352194 }

// Anything else, minutes or seconds that run over, or a point that is not on the map
parseGpsCoordinates('10 Rue de Rivoli, Paris'); // null

// Nothing but coordinates, even half typed or badly written: no address to suggest for them
isOnlyGpsCoordinates('43°19');                         // true
isOnlyGpsCoordinates('43.321306, 5.375944 Marseille'); // false

// Coordinates somewhere in the text, with a wide doubt: not to be left to an address search
mayHoldGpsCoordinates('43.321306, 5.375944 Marseille'); // true
mayHoldGpsCoordinates('10 Rue de Rivoli, Paris');       // false
```

#### Platform Detection

```typescript
import { isMac } from '@getsoren/react-utils';

// Detects macOS at runtime (SSR-safe: returns false on the server)
const shortcut = isMac() ? '⌘ + K' : 'Ctrl + K';
```

**Returns:** `boolean` — `true` when running on macOS, `false` otherwise.

#### Scrolling

```typescript
import { revealBelow, scrollParentOf, scrollToMiddle } from '@getsoren/react-utils';

// The nearest ancestor whose content scrolls (overflow-y auto or scroll), null when only the page does
const pane = scrollParentOf(row);

// Centres a field in its scrolling pane; unlike scrollIntoView, a dialog's frame around it never moves
scrollToMiddle(input);

// Scrolls the pane just enough for a 320 px menu opened under the button to show in the window
revealBelow(button, 320);
```

All three scroll smoothly and do nothing when only the page scrolls.

### 🔄 Adapters

#### `phoneNumberAdapter(phoneNumber, options?)`
Formats phone numbers according to international standards.

```typescript
// Supported formats
phoneNumberAdapter('0123456789');              // "01 23 45 67 89" (France)
phoneNumberAdapter('441234567890');            // "1234 567 890" (UK)
phoneNumberAdapter('1234567890');              // "(123) 456-7890" (US)

// With international prefix
phoneNumberAdapter('33123456789', { addPrefix: true });  // "+33 01 23 45 67 89"

// Custom separator
phoneNumberAdapter('0123456789', { separator: '-' });    // "01-23-45-67-89"
```

**Supported Countries:**
| Code | Country | Format |
|------|---------|--------|
| 33 | France | 01 23 45 67 89 |
| 44 | United Kingdom | 1234 567 890 |
| 49 | Germany | 0151 234 56789 |
| 34 | Spain | 987 654 321 |
| 1 | United States | (123) 456-7890 |

---

#### `priceAdapter(value, options?)`
Formats prices according to locales and currencies.

```typescript
priceAdapter(1000);                           // "1 000 €"
priceAdapter(1000.50);                        // "1 000,50 €"
priceAdapter(500, { local: 'en-US' });       // "€500"
priceAdapter('-');                            // "-€"
priceAdapter(null);                           // "0 €"
```

**Options:**
- `local`: Locale string (default: 'fr-FR')
- `currency`: Currency code (default: 'EUR')
- `style`: Number format style (default: 'currency')

---

#### `formatCreditCardNumber(number, maxLength?)`
Formats credit card numbers with proper spacing.

```typescript
formatCreditCardNumber('1234567890123456');   // "1234 5678 9012 3456"
formatCreditCardNumber('1234567890123456', 15); // "1234 5678 9012 3"
formatCreditCardNumber(1234567890123456);     // "1234 5678 9012 3456"
```

---

#### `addressToString(address)`
Converts an address object to a formatted string.

```typescript
const address = {
  streetNumber: 82,
  route: 'Chemin de cafon 2',
  postalCode: '83720',
  city: 'Trans en provence',
  country: 'France'
};

addressToString(address); // "82 Chemin de cafon 2, 83720 Trans en provence, France"

// Partial addresses work too
addressToString({ city: 'Paris', country: 'France' }); // "Paris, France"
```

---

#### `getInitials(name, capitalize?)`
Extracts initials from a name.

```typescript
// With a string
getInitials('John Doe');                                    // "JD"

// With first and last name
getInitials({ firstName: 'John', lastName: 'Doe' });        // "JD"

// With full name
getInitials({ fullName: 'John Doe Smith' });               // "JD"

// With forced capitalization
getInitials({ firstName: 'john', lastName: 'doe' }, true); // "JD"
getInitials({ firstName: 'john', lastName: 'doe' }, false); // "jd"
```

## 🎨 Usage Examples

### Complete Contact Form

```typescript
import React from 'react';
import {
  useInputState,
  useToggle,
  phoneNumberAdapter,
  capitalize,
  formatCreditCardNumber
} from '@getsoren/react-utils';

function ContactForm() {
  const [name, onNameChange] = useInputState('');
  const [email, onEmailChange] = useInputState('');
  const [phone, onPhoneChange] = useInputState('');
  const [cardNumber, onCardChange] = useInputState('');
  const [acceptTerms, toggleTerms] = useToggle(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      name: capitalize(name),
      email,
      phone: phoneNumberAdapter(phone, { addPrefix: true }),
      cardNumber: formatCreditCardNumber(cardNumber)
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Full name"
        value={name}
        onChange={onNameChange}
      />
      
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={onEmailChange}
      />
      
      <input
        type="tel"
        placeholder="Phone"
        value={phoneNumberAdapter(phone)}
        onChange={onPhoneChange}
      />
      
      <input
        placeholder="Card number"
        value={formatCreditCardNumber(cardNumber)}
        onChange={onCardChange}
        maxLength={19}
      />
      
      <label>
        <input
          type="checkbox"
          checked={acceptTerms}
          onChange={toggleTerms}
        />
        I accept the terms
      </label>
      
      <button type="submit" disabled={!acceptTerms}>
        Submit
      </button>
    </form>
  );
}
```

### Search Hook with Debounce

```typescript
import React, { useEffect, useState } from 'react';
import { useDebounce, useInputState } from '@getsoren/react-utils';

function SearchComponent() {
  const [query, onQueryChange] = useInputState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const debouncedQuery = useDebounce(query, {
    delay: 300,
    onDebounce: () => setLoading(true)
  });

  useEffect(() => {
    if (debouncedQuery) {
      // Simulate API call
      fetch(`/api/search?q=${debouncedQuery}`)
        .then(res => res.json())
        .then(data => {
          setResults(data);
          setLoading(false);
        });
    } else {
      setResults([]);
      setLoading(false);
    }
  }, [debouncedQuery]);

  return (
    <div>
      <input
        placeholder="Search..."
        value={query}
        onChange={onQueryChange}
      />
      
      {loading && <div>Searching...</div>}
      
      <ul>
        {results.map(item => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Visibility Detection

```typescript
import React, { useRef } from 'react';
import { useInView, useIntersectionObserver } from '@getsoren/react-utils';

function VisibilityExample() {
  const simpleRef = useRef(null);
  const advancedRef = useRef(null);
  
  // Simple visibility detection
  const isSimpleInView = useInView(simpleRef, {
    threshold: 0.5,
    triggerOnce: true
  });
  
  // Advanced intersection observer
  const entry = useIntersectionObserver(advancedRef, {
    threshold: [0, 0.25, 0.5, 0.75, 1],
    rootMargin: '50px'
  });

  return (
    <div>
      <div ref={simpleRef} style={{ height: '100px', marginTop: '1000px' }}>
        {isSimpleInView ? '✅ Simple: Visible' : '❌ Simple: Hidden'}
      </div>
      
      <div ref={advancedRef} style={{ height: '100px', marginTop: '1000px' }}>
        Advanced: {entry?.intersectionRatio.toFixed(2) || 0}% visible
      </div>
    </div>
  );
}
```

## 🧪 Testing

The library is fully tested with Vitest. To run tests:

```bash
# Unit tests
bun run test

# Coverage report
bun run coverage

# Lint code
bun run lint
```

## 🛡️ TypeScript Support

All utilities and hooks are fully typed with TypeScript. Types are automatically inferred:

```typescript
const [count, setCount] = useLocalStorage('count', 0); // count is number
const [user, setUser] = useLocalStorage('user', { name: '', age: 0 }); // user is typed

// Type guards work perfectly
if (isArray(data)) {
  data.map(item => item); // TypeScript knows data is an array
}

if (isString(value)) {
  value.toUpperCase(); // TypeScript knows value is a string
}
```

## 📋 Requirements

- React ≥ 18.0.0
- React DOM ≥ 18.0.0
- TypeScript support included

## 🌟 Features

- ✅ **Fully typed** with TypeScript
- ✅ **Tree-shakeable** - Import only what you need
- ✅ **SSR compatible** - Works with Next.js, Gatsby, etc.
- ✅ **Lightweight** - Minimal bundle impact
- ✅ **Well tested** - Comprehensive test suite
- ✅ **Modern** - Uses latest React patterns
- ✅ **Performance focused** - Optimized hooks and utilities

## 🤝 Contributing

Contributions are welcome! Please check our [contributing guide](CONTRIBUTING.md).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.

## 🏷️ Keywords

- React
- React Hooks
- Utilities
- TypeScript
- Performance
- Developer Experience
- Form Handling
- State Management

## 📞 Support

- 🐛 [Report a bug](https://github.com/getsoren/react-utils/issues)
- 💡 [Request a feature](https://github.com/getsoren/react-utils/issues)
- 📖 [Documentation](https://github.com/getsoren/react-utils#readme)
- 💬 [Discussions](https://github.com/getsoren/react-utils/discussions)

## 🚀 What's Next?

We're constantly improving! Upcoming features:
- 🔄 More form utilities
- 📱 Mobile-specific hooks
- 🎨 Animation helpers
- 📊 Data manipulation utilities

---

Built with ❤️ by [Mickaël Austoni](https://github.com/MickaelAustoni)
