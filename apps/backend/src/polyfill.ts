import { Buffer } from 'buffer';

// Polyfill SlowBuffer for Node 22+ compatibility (Fixes buffer-equal-constant-time / jwa issue)
if (typeof (global as any).SlowBuffer === 'undefined') {
    (global as any).SlowBuffer = Buffer; // Fallback to Buffer
}
