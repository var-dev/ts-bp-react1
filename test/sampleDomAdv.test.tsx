import { afterEach, beforeEach, describe, it } from "node:test";
import * as assert from 'node:assert/strict';

import "./domSetup"; // must be imported before render/screen
import * as React from "react";
import { render, screen, cleanup } from "@testing-library/react";

import { App } from "../src/sampleApp";

beforeEach( () => {
  // reuse the document created by `test/setup.ts` (so `screen` stays bound correctly)
  globalThis.document.body.innerHTML = '<p>Hello world</p>';
})
afterEach(()=>{
  cleanup();
  // clear the body but keep the global document provided by test/setup.ts
  globalThis.document.body.innerHTML = ' ';
})

describe('tests using render and screen', ()=>{
  it('does simple render, no dependency on globalThis', async ()=>{
    const { getByLabelText } = render(<div aria-label="aLabel">Test Render</div>);
    assert.equal(getByLabelText('aLabel').textContent, 'Test Render');
  })

  it("uses screen, requires globalThis", async () => {
    render(<App />);
    assert.ok(screen.getByText("Hello"));
  });
  
})


