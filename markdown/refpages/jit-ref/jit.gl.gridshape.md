# jit.gl.gridshape

**Module:** jit · **Category:** Jitter OpenGL

> Generate simple geometric shapes as a grid

Creates one of several simple shapes (sphere, torus, cylinder, opencyclinder, cube, opencube, plane, circle) laid out on a connected grid. These shapes may be either rendered directly, or sent out the leftmost outlet as a matrix of values.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `(drag)`

Apply material to the shape

Accepts a jitmtl material file and applies it to the shape.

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

### `rebuild_geometry`

### `summary`

### `update_node`

## Attributes

### dim `(int, size 2, get/set)`

*Dim*

Grid dimensions

The dimensions of the grid (default = 20 20)

### gridmode `(int, get/set)`

*Grid Mode*

Grid render mode

Grid render mode (default = 0 (quadrilateral grid)) 0 = quad_grid (quadrilateral grid) 1 = tri_grid (triangular grid)

Values:
- `quadgrid` — TEXT_HERE
- `trigrid` — TEXT_HERE

### rad_minor `(float, get/set)`

*Radius Minor*

Minor radius of a torus

The minor radius of a torus, if one is rendered or sent out as a matrix. (default = 0.25)

### shape `(symbol, get/set)`

*Shape*

Shape

The shape to be used (default = sphere) Supported shapes are:

Values:
- `sphere` — TEXT_HERE
- `torus` — TEXT_HERE
- `cylinder` — TEXT_HERE
- `opencylinder` — TEXT_HERE
- `cube` — TEXT_HERE
- `opencube` — TEXT_HERE
- `plane` — TEXT_HERE
- `circle` — TEXT_HERE
- `cone` — TEXT_HERE
- `capsule` — TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.multiple](jit.gl.multiple.md)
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
