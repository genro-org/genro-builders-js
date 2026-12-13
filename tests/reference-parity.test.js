// Copyright 2025 Softwell S.r.l. - SPDX-License-Identifier: Apache-2.0
// Cases of genro-org/genro-builders-js#28. Each expected value is the output of
// genro-builders (Python) for the same input.
import assert from 'node:assert/strict';
import test from 'node:test';
import { HtmlBuilder, SvgBuilder, META_ATTRS } from '../src/index.js';

test('SVG void tags self-close with a space before the slash', () => {
    const image = new SvgBuilder();
    image.root.svg().rect({ x: 1, width: 2 });
    assert.equal(image.render(), '<svg><rect x="1" width="2" /></svg>');
    assert.equal(image.render({ pretty: true }), '<svg>\n  <rect x="1" width="2" />\n</svg>\n');

    const page = new HtmlBuilder();
    page.root.div().svg().rect({ x: 1, width: 2 });
    assert.equal(page.render({ xml: false }), '<div><svg><rect x="1" width="2" /></svg></div>');
});

test('META_ATTRS is the Python _meta_attrs set: form, formId and updateOn reach the markup', () => {
    assert.deepEqual([...META_ATTRS].sort(), ['_anchor', '_meta', 'datapath', 'nodeId', 'ns']);
    const page = new HtmlBuilder();
    page.root.button('b', { form: 'f1', formId: 'x', updateOn: 'y' });
    assert.equal(page.render(), '<button form="f1" formId="x" updateOn="y">b</button>');
});

test('dataSetter copies every attribute except destination, value and META_ATTRS', () => {
    class Page extends HtmlBuilder {
        main(root) {
            root.dataSetter({ destination: 'v', value: 'hi', _wdg: { title: 'T' } });
            root.div('^v');
        }
    }
    const page = new Page();
    page.create();
    assert.equal(page.render(), '<div title="T">hi</div>');

    class Identity extends HtmlBuilder {
        main(root) {
            root.dataSetter({ destination: 'v', value: 'hi', nodeId: 's1' });
            root.span('^v?nodeId');
        }
    }
    const identity = new Identity();
    identity.create();
    assert.equal(identity.render(), '<span></span>');
});

test('data-element bindings strip only the schema fields of the element tag', () => {
    let names = null;
    class Page extends HtmlBuilder {
        main(root) {
            root.dataFormula({
                destination: 'r', value: 3, a: 1,
                func: (bindings) => { names = Object.keys(bindings).sort(); return names; },
            });
        }
    }
    new Page().create();
    assert.deepEqual(names, ['a', 'value']);
});

// genro-org/genro-builders#71 and genro-org/genro-builders-js#31. Expected values
// are the output of genro-builders (Python) main at fe9015b for the same input.
test('SVG elements that take content are not void tags', () => {
    const image = new SvgBuilder();
    const svg = image.root.svg();
    svg.metadata('license');
    svg.filter({ id: 'f' }).feDiffuseLighting({ lighting_color: 'red' }).feDistantLight({ azimuth: 45 });
    svg.filter({ id: 'g' }).feSpecularLighting().fePointLight({ x: 1 });
    svg.rect({ x: 1, focusable: false });
    assert.equal(image.render(),
        '<svg><metadata>license</metadata>'
        + '<filter id="f"><feDiffuseLighting lighting-color="red"><feDistantLight azimuth="45" /></feDiffuseLighting></filter>'
        + '<filter id="g"><feSpecularLighting><fePointLight x="1" /></feSpecularLighting></filter>'
        + '<rect x="1" focusable="false" /></svg>');
});

test('SVG kebab attribute names are written on the svg boundary node', () => {
    const page = new HtmlBuilder();
    page.root.div().svg({ stroke_width: 2, width: 10 });
    assert.equal(page.render(), '<div><svg stroke-width="2" width="10"></svg></div>');
});
