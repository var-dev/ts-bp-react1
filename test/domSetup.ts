import { JSDOM } from 'jsdom';

// Provide a minimal global document at module load time so libraries
// that bind to `document` at import time (like @testing-library/react)
// have a valid global document to attach to.
const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.window = dom.window as any;
globalThis.document = dom.window.document;