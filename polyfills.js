// Polyfill for import.meta in React Native
import { polyfillGlobal } from 'react-native/Libraries/Utilities/PolyfillFunctions';

// Define import.meta globally
if (typeof global !== 'undefined') {
    // Create a global import.meta object
    Object.defineProperty(global, 'import', {
        value: {
            meta: {
                env: process.env,
                url: 'file:///',
            },
        },
        writable: false,
        configurable: false,
    });
}

// Alternative approach - define import.meta directly
if (typeof global !== 'undefined' && !global.import) {
    global.import = {
        meta: {
            env: process.env,
            url: 'file:///',
        },
    };
}
