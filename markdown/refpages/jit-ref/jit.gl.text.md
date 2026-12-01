# jit.gl.text

**Module:** jit · **Category:** Jitter OpenGL

> Render text in a GL context

Draws text in the named drawing context. The text is drawn as 2D, 3D, or outline, depending on the `mode` attribute. The text can be sent as a symbol, a list of symbols, or as a `jit.matrix` containing char data. When a `jit.matrix` is used, each row of the matrix is interpreted as one line of text.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `append text-to-append`

Appends to the stored text

Appends the specified symbol or list to the stored text string.

### `clear`

Clear the text

Clear the text and reset all parameters to the default state.

### `face face-variant`

Set the font face

Specifies the face variant of the current font. One or more face variants may be specified. The Supported font faces are `normal`, `bold`, `italic`.

### `font fontname size`

Set the drawing font

Specifies the font in which to draw.

### `size`

Set the font size in points

TEXT_HERE

### `style`

Set the font face

Equivalent to `face`.

### `text text`

Replace the stored text

Replace the current text string with a symbol or list of symbols.

## Jitter Messages

### `bang`

### `anim_grow`

### `anim_move`

### `anim_reset`

### `anim_turn`

### `draw`

### `drawimmediate`

### `drawraw`

### `export_geometry`

### `export_material`

### `exportattrs`

### `exportsummary`

### `get_shader`

### `getattributes`

### `getstate`

### `import_material`

### `importattrs`

### `jit_gl_texture`

### `jit_matrix`

### `summary`

### `update_node`

## Attributes

### align `(int, get/set)`

*Align*

Text alignment mode

Text alignment mode (default = 0 (left))

Values:
- `left` — TEXT_HERE
- `center` — TEXT_HERE
- `right` — TEXT_HERE
- `justify` — TEXT_HERE

### concat_geometry `(int, get/set)`

*Concat Geometry *

Concatenate glyph geometry into a single draw call

Concatenate individual glyph geometry into a single draw call (default = 1). Unless there is a compatibility issue this should be left enabled for efficiency.

### depth `(float, get/set)`

*Depth*

3D depth

The depth (z extent) of the 3D geometry relative to the height of the font (default = 0.) If a depth of 0 is used, no extruded character sides are generated, which will draw much faster. Only valid if `mode` is 3d.

### floatchomp `(int, get/set)`

*Float Chomp*

Floating-point precision rounding

Toggles floating-point precision rounding.

### floatplaces `(int, get/set)`

*Float Places*

Floating-point precision

When float point precision rounding is enabled set via the `floatchomp` attribute, this value sets the precision of the number.

### fontname `(symbol, get/set)`

*Font Name*

Font Name

Set the name of the font type used.

### fontsize `(int, get/set)`

*Font Size*

Set the font size in pixels

Set the font size in pixels (default = 9). Only valid if `mode` is 2d.

### leadscale `(float, get/set)`

*Leading Scale*

Text leading

The leading between multiple rows of text as a multiple of the standard leading. (default = 1.)

### line_length `(float, get/set)`

*Line Length*

The line length

The line length specified in gl-units for `mode` 3d and outline, and in pixels for 2d. Lines of text extending beyond this value will wrap to the next line. The default value of -1 specifies no line length, and therefore no wrapping.

### mode `(symbol, get/set)`

*Mode*

Defines how text is drawn

Defines how the rendered text is drawn (default = 2d).

Values:
- `2d` — TEXT_HERE
- `3d` — TEXT_HERE
- `outline` — TEXT_HERE

### plane `(int, get/set)`

*Plane*

Matrix text plane

The plane of a multi-plane char input matrix which will be interpreted as text. (default = 0)

### precision `(float, get/set)`

*Precision*

Quadratic curve precision

Sets the precision of the quadratic curve calculation [0 ->inf], The default is 1.0

### screenmode `(int, get/set)`

*Screen Mode*

Screen mode

If screenmode = 1, some 3D transformations are skipped so that pixel-accurate text can be drawn. The origin of the text on screen is determined by the usual projection of the object's position, but the text remains the same size. Rotation is only applied around the z axis. Screenmode is useful for making fixed-size labels which follow objects in space. With screenmode off, the text is transformed in space in the usual way for an OB3D-group object. (default = 1) Only valid if `mode` is 2d.

### slant `(int, get/set)`

*Slant*

Text slant

Text slant (default = normal)

Values:
- `normal` — TEXT_HERE
- `italic` — TEXT_HERE

### tracking `(float, get/set)`

*Tracking*

Tracking (intra-character spacing)

The tracking (intra-character spacing) as a multiple of the standard tracking for the face. (default = 1.)

### weight `(int, get/set)`

*Weight*

Text weight

Text weight (default = normal)

Values:
- `normal` — TEXT_HERE
- `bold` — TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
