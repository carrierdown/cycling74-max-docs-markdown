# jit.gl.graph

**Module:** jit · **Category:** Jitter OpenGL

> Graph floats into 3D space

Renders one-dimensional floating point data as a three-dimensional shape.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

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

### circpoints `(int, get/set)`

*Circ Points*

Circumference points

The number of circumference points to render for each cylindrical slice. For example, a value of 1 will render a line, a value of 2 will render a planar area, a value of 3 will render the geometry using triangular prisms, etc.

### radial `(int, get/set)`

*Radial*

Radial mode

Toggles radial mode enable/disable. When enabled, the incoming data is visualized about the circumference of a circle.

### radialphase `(float, get/set)`

*Radial Phase*

Phase offset

Sets a phase offset when radial mode is enabled.

### radialradius `(float, get/set)`

*Radial Radius*

Radius

Sets the radius when radial mode is enabled

## See Also

- [jit.buffer~](jit.buffer~.md)
- [jit.catch~](jit.catch~.md)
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
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
- [jit.graph](jit.graph.md)
- [jit.plot](jit.plot.md)
