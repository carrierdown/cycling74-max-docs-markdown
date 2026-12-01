# jit.gl.videoplane

**Module:** jit · **Category:** Jitter OpenGL

> Display video in OpenGL

Provides a quick way to show video in OpenGL. Unlike other Jitter OpenGL objects it also has video specific controls.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `sendtexture name message values?`

Send the output texture a message

TEXT_HERE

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

### colormode `(symbol, get/set)`

*Colormode*

Matrix color mode

TEXT_HERE

Values:
- `argb` — TEXT_HERE
- `uyvy` — TEXT_HERE

### dim `(int, size 2, get/set)`

Geometry grid dimensions

TEXT_HERE

### interp `(int, get/set)`

*Interp*

Enable interpolation

TEXT_HERE

### preserve_aspect `(int, get/set)`

*Preserve Aspect Ratio of Input*

Preserve Aspect Ratio of Input

When enabled the videoplane aspect ratio will match the ratio of the incoming matrix or texture. When disabled the videoplane is square. This is done internally before any transforms and does not change the `scale` attribute of the object.

### rect_tex `(int, get/set)`

*Rect Tex*

Enable rectangular textures

TEXT_HERE

### texturename `(symbol, get/set)`

*Texture Name*

Internal texture name

TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.volume](jit.gl.volume.md)
