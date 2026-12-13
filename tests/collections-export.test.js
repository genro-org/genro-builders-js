// Copyright 2025 Softwell S.r.l. - SPDX-License-Identifier: Apache-2.0
// The committed collections must be the export of the pinned Python grammar.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('..', import.meta.url).pathname;
const python = process.env.GENRO_BUILDERS_PYTHON || 'python3';
const pinned = readFileSync(join(root, 'scripts/requirements.txt'), 'utf8')
    .match(/^genro-builders==(\S+)$/m)[1];

function installedVersion() {
    try {
        return execFileSync(python, ['-c',
            "import importlib.metadata as m; print(m.version('genro-builders'))"],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
        return null;
    }
}

const installed = installedVersion();
// CI installs the pinned version. A local run without it is skipped, not passed.
const skip = !process.env.CI && installed !== pinned
    && `requires genro-builders ${pinned} in ${python} (set GENRO_BUILDERS_PYTHON)`;

test('committed collections equal a new export of the Python grammar', { skip }, () => {
    assert.equal(installed, pinned, `genro-builders ${pinned} is required in ${python}`);
    const destination = mkdtempSync(join(tmpdir(), 'collections-'));
    try {
        execFileSync(python, [join(root, 'scripts/export_collections.py'), destination]);
        // svg.json is not compared until genro-org/genro-builders#66 is released.
        for (const name of ['base.json', 'html5.json']) {
            const exported = readFileSync(join(destination, name), 'utf8');
            const committed = readFileSync(join(root, 'src/collections', name), 'utf8');
            assert.equal(committed, exported, `src/collections/${name} is not the Python export`);
        }
    } finally {
        rmSync(destination, { recursive: true, force: true });
    }
});
