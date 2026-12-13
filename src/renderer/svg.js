// Copyright 2025 Softwell S.r.l. - SPDX-License-Identifier: Apache-2.0
/** Static SVG text renderer. No browser or DOM dependency. */
import { XmlRenderer } from './xml.js';

const KEBAB_ATTRS = new Set([
    'alignment_baseline', 'baseline_shift', 'clip_path', 'clip_rule',
    'color_interpolation', 'color_interpolation_filters', 'dominant_baseline',
    'fill_opacity', 'fill_rule', 'flood_color', 'flood_opacity',
    'font_family', 'font_size', 'font_size_adjust', 'font_stretch',
    'font_style', 'font_variant', 'font_weight', 'glyph_orientation_horizontal',
    'glyph_orientation_vertical', 'image_rendering', 'letter_spacing',
    'lighting_color', 'marker_end', 'marker_mid', 'marker_start',
    'overline_position', 'overline_thickness', 'paint_order',
    'pointer_events', 'shape_rendering', 'stop_color', 'stop_opacity',
    'strikethrough_position', 'strikethrough_thickness', 'stroke_dasharray',
    'stroke_dashoffset', 'stroke_linecap', 'stroke_linejoin',
    'stroke_miterlimit', 'stroke_opacity', 'stroke_width',
    'text_anchor', 'text_decoration', 'text_rendering',
    'underline_position', 'underline_thickness', 'unicode_bidi',
    'word_spacing', 'writing_mode',
]);

// Maps to _VOID_TAGS in genro_builders/contrib/svg/svg_renderer.py.
// Only elements with no children and no text content: the renderer writes no
// content for them. metadata, title and desc hold text; feDiffuseLighting and
// feSpecularLighting hold a light source.
const VOID_TAGS = new Set([
    'animate', 'animateMotion', 'animateTransform', 'circle',
    'ellipse', 'feBlend', 'feColorMatrix', 'feComposite',
    'feConvolveMatrix', 'feDisplacementMap',
    'feDistantLight', 'feDropShadow', 'feFlood', 'feGaussianBlur',
    'feImage', 'feMergeNode', 'feMorphology', 'feOffset',
    'fePointLight', 'feSpotLight', 'feTile',
    'feTurbulence', 'image', 'line', 'path', 'polygon',
    'polyline', 'rect', 'set', 'stop', 'use',
]);

/** SVG writes kebab attribute names at serialization, also on a boundary node. */
export class SvgRenderer extends XmlRenderer {
    static mode = 'svg';

    /** Void tags use the self-closing form `<rect ... />`, also when `xml` is false. */
    renderedItem(node, item, runtimeAttrs, { tag, pretty = false, depthOffset = 0 } = {}) {
        if (VOID_TAGS.has(tag)) {
            const attrs = this._formatAttrs(runtimeAttrs);
            const indent = pretty ? '  '.repeat(this._nodeDepth(node, depthOffset)) : '';
            const newline = pretty ? '\n' : '';
            return `${indent}<${tag}${attrs} />${newline}`;
        }
        return super.renderedItem(node, item, runtimeAttrs, { tag, pretty, depthOffset });
    }

    _formatAttrs(attrs) {
        const parts = [];
        for (const [rawName, value] of Object.entries(attrs || {})) {
            let name = rawName;
            if (KEBAB_ATTRS.has(name)) {
                name = name.replaceAll('_', '-');
            } else if (name.startsWith('xmlns_')) {
                // `xmlns_<prefix>` is the author form of a namespace
                // declaration, as in XmlRenderer: it surfaces as `xmlns:<prefix>`.
                name = `xmlns:${name.slice('xmlns_'.length)}`;
            }
            let rendered;
            if (value === true) {
                rendered = 'true';
            } else if (value === false) {
                rendered = 'false';
            } else {
                rendered = this._escapeAttr(value);
            }
            parts.push(` ${name}="${rendered}"`);
        }
        return parts.join('');
    }
}
