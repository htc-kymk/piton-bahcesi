import { createRequire } from 'node:module';

globalThis.Sk = createRequire(import.meta.url)('skulpt');
