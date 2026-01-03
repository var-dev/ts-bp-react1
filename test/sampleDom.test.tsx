import { describe, it, } from "node:test";
import * as assert from "node:assert/strict";

import { JSDOM } from "jsdom";
import * as React from "react";

import {App, Appointment} from "../src/sampleApp";



describe('more jsdom tests', ()=>{
  it('find text', async ()=>{
    const {document} = new JSDOM(`<!DOCTYPE html><p>Hello world</p>`).window;
    assert.equal(document.querySelector('p')!.textContent, 'Hello world');
  })
})

describe("it renders simple app", ()=>{
  it('render customer first name', async ()=>{
    const dom = new JSDOM("<!doctype html><html><body></body></html>");
    globalThis.window = dom.window as any;
    globalThis.document = dom.window.document;

    const { render } = await import("@testing-library/react")
    render(<Appointment customer={'qwe'} />)

    assert.strictEqual(document.body.textContent, "qwe")
  })
})
