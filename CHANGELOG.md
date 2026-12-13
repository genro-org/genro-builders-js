# Changelog

## 0.8.0 — 2026-12-13

Python reference: genro-builders main at fe9015b.

- BREAKING: The builders never format a value. `format`, `mask`, `locale` and
  `places` on a Source node are written as attributes, and the text is the raw
  value. `dtype` is not written. Applications must format values themselves.
- BREAKING: `svgAttributes` and `DATA_ELEMENT_FIELDS` are no longer exported.
  `SvgRenderer` writes kebab attribute names when it serializes attributes.
- BREAKING: `META_ATTRS` is the Python `_meta_attrs` set. `form`, `formId` and
  `updateOn` are written as attributes.
- BREAKING: `dataSetter` copies every attribute except `destination`, `value`
  and `META_ATTRS` onto the datum. `_`-prefixed attributes such as `_wdg` are
  copied; `nodeId` and `datapath` are not.
- Data-element bindings remove only the schema fields of the element tag, read
  from the grammar. For `dataFormula`, `value` is now a binding.
- HTML void elements come from the `VOID_TAGS` list, as in Python. A grammar
  `_meta.void` no longer changes how an element closes. The HTML5 void elements
  have no `_meta` in the Source.
- SVG void elements are self-closing (`<rect ... />`). `metadata`,
  `feDiffuseLighting` and `feSpecularLighting` keep their content.
- The `<svg>` node inside HTML gets kebab attribute names.

## 0.7.1 — 2026-12-11

- Allow `SourceBagNode.setRelativeData` to retain explicit null attributes through
  `removeNullAttributes: false`. By default, writes still remove null attributes.

## 0.7.0 — 2026-10-20

- BREAKING: Source identity uses `nodeId` in both Python and JavaScript. Update
  declarations, attribute reads/writes and named metadata templates together.
- Preserve identity lookup, duplicate detection, symbolic paths and the separation
  from DOM `id`; identity metadata is not rendered into markup.
- No `node_id` alias or serialized-Source conversion. Regenerate saved Source
  and upgrade producing/consuming applications together.
- Keep `node_label`, `node_position`, `target_id` and language-specific method
  names unchanged. Require the verified TYTX 0.16.3 release.

## 0.6.0 — 2026-10-17

- Support portable TYTX dtype annotations, retaining registered type identity,
  strict scalar validation and nullability through nested signatures.
- Add explicit pointer suffix templates (`:`) and typed expression slots (`:=`).
  Static output leaves expressions inert; JS consumers provide the compiler hook.
- BREAKING: ordinary `${name}` attribute text stays literal and no longer consumes
  helper attributes. Migrate `width="${w}px", w="^width"` to `width="^width:{}px"`.
- Expose suffix dependency discovery; preserve referenced attributes and authored
  Source. Strip suffixes from lookup/subscription paths and retain symbolic
  attribute selectors. Grammar collection-key templates stay supported.
- Gramlot adoption, compiler integration and downstream publication remain a
  separate consumer task. See the pointer-suffix migration guide.


## 0.5.2 — 2026-10-14

- Correct JSR dependency specifiers to verified caret ranges (Bag ^0.11.0,
  TYTX ^0.16.2), with explicit owner approval limited to JSR. Its publisher
  rejects both `>=` and wildcard constraints. npm keeps minimum-only ranges.
- Supersede the partially published 0.5.1: npm succeeded, JSR rejected its config.
  No runtime changes.

## 0.5.1 — 2026-10-14

- Require Bag >=0.11.0 for recursive population and current Python/JavaScript
  TYTX interchange, preventing a nested Bag 0.10 copy and duplicate X registration.
- Use minimum-only first-party dependency ranges in npm and JSR (TYTX >=0.16.2).
- Remove the dependency lock and refresh setup/CI installation instructions.
- Verified with all 150 Builder tests and the consuming Gramlot suites:
  580 JavaScript tests, 139 Python tests plus 254 subtests, and eight Chromium
  runtime checks. No Builder runtime changes.

## 0.5.0 — 2026-10-13

- Add the shared `CustomTypes` registry, direct JS registration, and grammar 1.2
  catalogs with named parameter references; keep accepting 1.1 documents.
- Reject conflicting catalog names during atomic grammar composition.
- Validate registered constraints before Source pointer resolution/discovery and
  during explicit Source validation, including serialized Source.
- Test against current stable Genro dependencies (TYTX ^0.16.2).

## 0.4.2 — 2026-10-04

- Hand-written type declarations with JSDoc in `src/index.d.ts`, referenced
  from `src/index.js` with `@ts-self-types`. No runtime change.
- Bag dependency raised to `^0.10.3`, the first version with its own type
  declarations.

## 0.4.1 — 2026-10-01

- Published on npm as `@genrojs/builders`, alongside JSR `@genro/builders`;
  `publish.yml` releases a version tag to both registries.
- Bag and TYTX are imported as `@genrojs/bag` (`^0.10.1`) and `@genrojs/tytx`
  (`^0.16.1`); `jsr.json` maps them to `jsr:@genro/bag` and `jsr:@genro/tytx`.
  The `@jsr/genro__*` aliases and the `.npmrc` registry line are gone.
- Repository URLs point to `genro-org/genro-builders-js`.

## 0.4.0 — 2026-09-29

- Contract change: a document applied after another (`defineGrammar` on a
  subclass, `loadGrammar` without `replace`) replaces, entirely, every element
  and abstract entry it names; it no longer merges parameters, `sub_tags`,
  `parent_tags`, `inherits_from` or other keys with the earlier entry. Entries
  not named are inherited unchanged. `grammar` metadata still merges. (#10)
- The datastore has a stable root, as the Source: a private wrapper
  `_dataroot` with the content node `_root_` (`DATA_ROOT`, exported).
  `builder.data` stays the content Bag, so author paths do not change.
  Sub-builders share the content and the wrapper; the builder exposes no
  subscription. Same structure as genro-builders 0.27.0. (#11)

## 0.3.1 — 2026-09-28

- Depend on @genro/bag ^0.10.0.

## 0.3.0 — 2026-09-28

- A builder declares the SourceBag class of its Source in the static attribute
  `_sourceClass` (default `SourceBag`), as genro-builders `_source_class`. It
  is used for `_sourceroot`, `source` and the component expansion root.
- A scalar node promoted to a branch gets the class of its parent bag, as in
  Python; before, the promotion always created a `SourceBag`.

## 0.2.1 — 2026-09-28

- Exempt Bag and TYTX from the JSR minimum dependency age by exact name; the
  wildcard patterns do not match them. First JSR publication of the 0.2 line.

## 0.2.0 — 2026-09-28

- Contract change: SourceBag has no SOURCE suffix. A Source travels as `::X`
  with `__cls: "SourceBag"` on the root and on branches whose class differs
  from the parent's, as in genro-builders 0.24.0.
- Depend on Bag 0.9.0 and TYTX 0.16.0 from JSR; publish as `@genro/builders`.
- Keep `${name}` literal in the attributes of data elements.
- Commit `package-lock.json` and run the test suite in CI on Node 22.

## 0.1.3 — 2026-09-21 (local, unreleased)

- Restrict template interpolation to attributes and support backslash-escaped tokens.
- Preserve node-value templates and restore terminal ::HTML raw markup in HTML output.
- Match Python 0.23.4 for this contract.

## 0.1.2 — 2026-09-21 (local, unreleased)

- Compose JSON grammars through Collection with additive updates and null preservation.
- Preserve executable component declarations during grammar updates.
- Remove recipes and extra generic hooks absent from the Python builder.
- Document the shared collection contract and remaining Python differences.

## 0.1.1 — 2026-09-21 (local, unreleased)

- Consolidate JSON grammar authoring, typed Source transport and static HTML/SVG/XML.
- Correct fixed tuple validation and direct Date authoring.
- Resolve static templates and synchronous direct resolvers; carry Data _wdg attributes.
- Add includeDatapath and format/mask scalar HTML presentation from the existing PoC.
- Review responsibility boundaries, comments and known Python differences.
- Add a Sphinx developer manual; eliminate the temporary-file-dependent grammar test.

First recorded local version review; no published 0.1.0 history is asserted.

## Local correction, version unchanged (2026-09-21)

Removed generic recipes and additional convenience/lifecycle/renderer hooks absent
from Python. Exported the base grammar from Python and rejected unsupported
Callable generic descriptors. See GBJ-025 for the source responsibility audit.
This supersedes architectural closure implied by the earlier local review.
