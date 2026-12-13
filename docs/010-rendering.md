# 010 · Rendering and presentation

Document ID: **GBJ-010**.

<a id="gbj-010-005"></a>

## 005 · Traversal and delivery

`RendererBase` resolves runtime values, dispatches each node to its dialect,
handles tag metadata, recurses and calls `renderedItem`. Concrete renderers own
output representation. Object renderers also own composition and `finalize`.
`preprocess` is an identity hook by default. Reactivity and DOM patching belong
to Gramlot, not this traversal.

| Builder API | Meaning |
| --- | --- |
| `getRenderer(mode)` | Select renderer_mode, using the dialect default when omitted. |
| `materialize(mode, opts)` | Walk and store fragments in materialized[mode], without delivery. |
| `render({mode,target,...opts})` | Materialize and finalize the result. |
| `setRenderTarget(target, mode)` | Register a destination for a mode. |

A string renderer returns text without a destination or delivers it to a function,
`.write()` or `.full()` object. A destination may supply `renderOpts`; explicit
render options take precedence. `target:false` bypasses a registered destination
for string rendering; it is invalid for object renderers. File-path destinations
are not implemented. There is no required TargetWrapper base class in JS.

<a id="gbj-010-010"></a>

## 010 · HTML, SVG and XML

`HtmlBuilder` defaults to HTML, `SvgBuilder` to SVG; every builder has XML mode.
HTML handles escaped text/attributes, raw script/style content, boolean attributes,
pretty output and the HTML5 void elements (`VOID_TAGS`). `xml:false`
selects HTML-style void spelling; the default uses a trailing slash.

`includeDatapath:true` adds stable IDs and pointer metadata without creating live
bindings. An authored ID wins. CSS kwargs and style macros belong to HtmlRenderer;
explicit kwargs beat matching declarations in `style`. `html_` escapes HTML
adaptation where a literal native attribute is needed. Keyword escapes follow
Python spelling so exported grammars remain usable.

SVG extends XmlRenderer and specializes attribute spelling. XML empty elements use
paired tags. `docHeader:true` prepends an XML declaration; a string supplies an
explicit header. `pretty` and `depthOffset` control indentation. HTML/SVG nesting
uses registered dialects and the foreignObject/XHTML boundary.

<a id="gbj-010-015"></a>

## 015 · No value formatting

The builders never format a value. `format`, `mask`, `locale` and `places` on a
Source node are plain attributes: the renderer writes them and does not change
the text. `dtype` is a retained attribute and is not written. A `mask` or
`format` on a Data node has no effect on the render. The application formats
values.

```javascript
const page = new HtmlBuilder();
page.data.setItem('price', 1234.5);
page.root.div('^price', {format:'#,##0.00', locale:'it-IT', mask:'€ %s'});
// page.render(): <div format="#,##0.00" locale="it-IT" mask="€ %s">1234.5</div>
```


## Explicit pointer suffixes and raw HTML

Attributes use explicit `^path:{}px` templates or `^path:=!{}` expressions.
Ordinary `${name}` text remains literal and consumes no helper attributes.
Static expressions return null; a consuming runtime supplies its compiler hook.

Node values never interpolate template tokens; Data pointers and resolvers still
resolve normally. This preserves JavaScript template literals in script content.

For HTML output, a node value ending in `::HTML` emits raw markup and drops the
suffix. Ordinary text remains escaped. This marker does not enable templates,
does not sanitize markup and does not change attribute escaping. For example,
`<b>${name}</b>::HTML` emits `<b>${name}</b>` literally.

See the [pointer suffix and dtype migration guide](035-pointer-suffixes.md).
