# jit.gl.isosurf

**Module:** jit · **Category:** Jitter OpenGL

> Generate a GL based surface extraction

Creates a geometric surface from a volumetric density field. The polygonization occurs at locations where the density values intersect the edges of cells inside a subdivided cartesian grid.

The subdivided grid can be made of either cubes or tetrahedrons, each of which will produce different types of geometric artifacts which may result in a surface which is comparatively better or worse depending on the volume dataset being used. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0** (disabled): matrix output if enabled
- **1** (disabled): dumpout

## Messages

### `(drag)`

Accepts a jitmtl material file and applies it to the shape.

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

### autocolor `(symbol, get/set)`

*Autocolor*

Autocolor mode

The autocolor mode for calculating vertex colors (default = normal) Supported modes are: none normal (normal direction) sample (density values)

Values:
- `none` — TEXT_HERE
- `normal` — TEXT_HERE
- `sample` — TEXT_HERE

### autonormals `(int, get/set)`

*Autonormals*

Automatically generate normals

Enables or disables the calculation of normal directions used for calculating lighting (default = 1).

### dim `(int, size 3, get/set)`

*Dim*

Grid dimensions

The dimensions of the subdivided grid (default = 20 20 20)

### epsilon `(float, get/set)`

*Epsilon*

Epsilon value

The epsilon value used for determining the delta for sampling normal directions. (default = 0.12)

### isolevel `(float, get/set)`

*Isolevel*

Density threshold

The density threshold for constructing the surface. (default = 1.0)

### mode `(symbol, get/set)`

*Mode*

The mode of subdivision (default = cubes)

The mode of subdivision (default = cubes) Supported modes are: cubes tetra

Values:
- `cubes` — TEXT_HERE
- `tetra` — TEXT_HERE

### trianglecount `(int, get)`

The number of triangles in the surface mesh

The number of triangles in the surface mesh. This attribute is useful when drawing with `matrixoutput` enabled. See the jit.gl.isosurf-matrixoutput example patch for a demonstration.

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.handle](jit.gl.handle.md)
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
