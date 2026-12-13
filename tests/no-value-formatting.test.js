// Copyright 2025 Softwell S.r.l. - SPDX-License-Identifier: Apache-2.0
// Cases of genro-org/genro-builders-js#30. Each expected value is the output of
// genro-builders (Python) main at fe9015b for the same input.
import assert from 'node:assert/strict';
import test from 'node:test';
import { HtmlBuilder } from '../src/index.js';

test('format, mask and locale on a Source node are plain attributes', () => {
    const page = new HtmlBuilder();
    page.data.setItem('price', 1234.5);
    page.root.div('^price', { format: '#,##0.00', mask: '€ %s', locale: 'it-IT' });
    assert.equal(page.render(), '<div format="#,##0.00" mask="€ %s" locale="it-IT">1234.5</div>');
});

test('a mask or format on a Data node has no effect on the render', () => {
    class Page extends HtmlBuilder {
        main(root) {
            root.dataSetter({ destination: 'price', value: 1234.5, mask: '€ %s', format: '#,##0.00' });
            root.div('^price');
            root.div('x', { title: '^price' });
        }
    }
    const page = new Page();
    page.create();
    assert.equal(page.render(), '<div>1234.5</div><div title="1234.5">x</div>');
});
