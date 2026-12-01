# jit.gl.plato

**Module:** jit · **Category:** Jitter OpenGL

> Generate platonic solids

Produces one of five platonic solids: tetrahedron, cube, octahedron, dodecahedron, or icosahedron.

The `shape` attribute selects which of the five platonic solids are drawn: tetrahedron, cube, octahedron, dodecahedron, or icosahedron. As with most objects in the OB3D group, setting `matrixoutput` to 1 enables drawing via messages out the object's left outlet. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `(drag)`

Drag and drop a Jitter material file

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

### `summary`

### `update_node`

## Attributes

### shape `(int, get/set)`

*Shape*

Platonic shape

The Platonic solid to be drawn (default = 1 (tetrahedron)) The solid may by specified by name. The allowable names are `tetrahedron`, `cube`, `octahedron`, `dodecahedron`, or `icosahedron`. The solid may alternately be specified by number: 1 = tetrahedron 2 = cube 3 = octahedron 4 = dodecahedron 5 = icosahedron

Values:
- `none` — TEXT_HERE
- `tetra` — TEXT_HERE
- `hexa` — TEXT_HERE
- `octa` — TEXT_HERE
- `dodeca` — TEXT_HERE
- `icosa` — TEXT_HERE

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.text2d](jit.gl.text2d.md)
- [jit.gl.text3d](jit.gl.text3d.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.volume](jit.gl.volume.md)
