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

// Polyfill для Buffer, если нужно
import { Buffer } from 'buffer';
if (typeof global !== 'undefined') {
    global.Buffer = Buffer;
}

// Polyfill для process, если нужно
if (typeof global !== 'undefined' && !global.process) {
    global.process = require('process/browser');
}
