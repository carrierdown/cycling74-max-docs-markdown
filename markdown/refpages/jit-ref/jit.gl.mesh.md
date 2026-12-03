# jit.gl.mesh

**Module:** jit · **Category:** Jitter OpenGL

> Generate GL geometry from matrices

Creates a geometric surface from a `jit.matrix` connected to the left-most inlet containing spatial coordinates. Additional geometry can be specified by attaching other `jit.matrix` or `jit.gl.buffer` objects to the other inlets.

Matrices feed into inlets represent (from left to right): vertex, texcoord, normal, color, specular (unused), edgeflag (unused), tangent, bitangent (unused), and index data. Inlets marked unused are legacy from the gl2 engine and will ignore matrix input when used in glcore. Any inlet (including those marked unused) can be bound to a `jit.gl.buffer` object via the `jit_gl_buffer` message. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0** (matrix): vertex array
- **1** (matrix): texcoord array
- **2** (matrix): normal array
- **3** (matrix): color array
- **4** (matrix): specular unused in glcore
- **5** (matrix): edgeflag unused in glcore
- **6** (matrix): tangent array
- **7** (matrix): bitangent unused in glcore
- **8** (matrix): index array

## Outlets

- **0**: disabled
- **1**: dumpout

## Messages

### `(drag)`

Drag and drop a Jitter material file

TEXT_HERE

### `color_matrix`

Set color values

Specifies a matrix of color values. This must be the same size as the matrix specified by the `vertex_matrix` message, and can be a 3 or 4 plane matrix.

### `index_matrix`

Specify a matrix of indices

The word `index_matrix`, followed by a symbol, specifies a matrix of indices. It can be any size, but it must have 1 plane and be an integer matrix.

### `jit_gl_buffer`

Bind a `jit.gl.buffer` object to this mesh

Bind a `jit.gl.buffer` object to this mesh. When bound, the buffer data is used by the mesh when rendering. The mesh inlet determines how the data is used (e.g. as color data or normal data), but this can be overridden by the `jit.gl.buffer` `type` attribute.

### `normal_matrix`

Specifies a matrix of normal values

The word `normal_matrix`, followed by a symbol, specifies a matrix of normal values. This must be the same size as the matrix specified by the `vertex_matrix` message. It must be a 3 plane matrix.

### `reset`

Reset to default state

Reset all parameters to the default state and clear any stored mesh data.

### `tangent_matrix`

Specifies a matrix of tangent values

The word `tangent_matrix`, followed by a symbol, specifies a matrix of tangent values. This must be the same size as the matrix specified by the `vertex_matrix` message. It must be a 3 plane matrix.

### `texcoord_matrix`

Specifies a matrix of texture coordinates

The word `texcoord_matrix`, followed by a symbol, specifies a matrix of texture coordinate values. This must be the same size as the matrix specified by the `vertex_matrix` message. It can be a 2, 3, or 4 plane matrix.

### `vertex_attr_matrix`

Specify a matrix of arbitrary per-vertex data.

The word `vertex_attr_matrix`, followed by a symbol, specifies a matrix of arbitrary per-vertex data

### `vertex_matrix`

Specify a matrix of vertex values

The word `vertex_matrix`, followed by a symbol, specifies a matrix of vertex values. It can be 3 or 4 planes.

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

### auto_colors `(int, get/set)`

*Auto Colors*

Automatic calculation of colors

Enables or disables the calculation of vertex colors (default = 0).

### auto_normals `(int, get/set)`

*Auto Normals*

Automatic calculation of normal directions

Enables or disables the calculation of normal directions used for calculating lighting (default = 1).

### auto_tangents `(int, get/set)`

*Auto Tangents*

Automatic calculation of tangent directions

Enables or disables the calculation of tangent directions (only available if texcoords and normals exist) (default = 0).

### color_mode `(symbol, get/set)`

*Color Mode*

Vertex colors mode

The mode to use for the calculating vertex colors. (default = position) Supported modes are:

Values:
- `vertex` — TEXT_HERE
- `position` — TEXT_HERE
- `texcoord` — TEXT_HERE
- `normal` — TEXT_HERE
- `tangent` — TEXT_HERE

### draw_mode `(symbol, get/set)`

*Draw Mode*

Geometry rendering mode

The mode to use for rendering the geometry. (default = tri_grid) Supported modes are:

Values:
- `tri_grid` — TEXT_HERE
- `quad_grid` — TEXT_HERE
- `points` — TEXT_HERE
- `lines` — TEXT_HERE
- `line_strip` — TEXT_HERE
- `line_loop` — TEXT_HERE
- `triangles` — TEXT_HERE
- `tri_fan` — TEXT_HERE
- `tri_strip` — TEXT_HERE
- `quads` — TEXT_HERE
- `quad_strip` — TEXT_HERE
- `polygon` — TEXT_HERE
- `lines_adjacency` — TEXT_HERE
- `line_strip_adjacency` — TEXT_HERE
- `triangles_adjacency` — TEXT_HERE
- `triangle_strip_adjacency` — TEXT_HERE

### input_type `(int, get/set)`

TEXT_HERE

### instances `(int, get/set)`

TEXT_HERE

### smooth_tangents `(int, get/set)`

*Smooth Tangents*

Enable smooth tangent calculations

Enables smooth tangents calculations when `auto_tangents` is enabled (default = 0). When on, tangent generation enables a secondary smoothing process, which can improve the look of tangent based effects (e.g. `jit.gl.pbr` heightmap) at the cost of extra processing.

### tf_name `(symbol, get/set)`

*Transform Feedback Object Name*

Transform feedback object name

When set to the `name` of an existing `jit.gl.tf` object, this mesh will be bound to that object and used to render the transform feedback processs.

### usebvh `(int, get/set)`

*Use BVH*

Enable BVH-based picking

Enable BVH-based picking (default = 1). When enabled, jit.gl.mesh builds a bounding volume hierarchy from its geometry so that mouse picking hits the actual triangles of the mesh. When disabled, no BVH is built and picking falls back to bounding box testing, faster and less precise. Set this to 0 for meshes where a per-triangle hit isn't meaningful, e.g. an unstructured collection of triangles, or where the geometry changes continuously and you would rather not pay to rebuild the hierarchy. Meshes drawn with a point or line draw_mode have no surface to intersect and use bounding box picking automatically.

## See Also

- [jitter/graphics_processing](jitter/graphics_processing.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.isosurf](jit.gl.isosurf.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.multiple](jit.gl.multiple.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.text](jit.gl.text.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.pbr](jit.gl.pbr.md)
- [jit.gl.tf](jit.gl.tf.md)
- [jit.gl.buffer](jit.gl.buffer.md)
- [jit.geom.shape](jit.geom.shape.md)
- [jit.geom.tomesh](jit.geom.tomesh.md)
- [jit.geom.tomatrix](jit.geom.tomatrix.md)
