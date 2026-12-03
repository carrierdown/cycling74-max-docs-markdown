# jit.gl.multiple

**Module:** jit · **Category:** Jitter OpenGL

> Create multiple object instances

Uses several jit.matrix objects to repeatedly draw an instance of a jit.gl object like `jit.gl.mesh` or `jit.gl.gridshape`. It attaches to a named instance of a jit.gl (OB3D) object provided by the targetname attribute.

Parameters that can be set include position, rotate, rotatexyz, scale, color, texcoord, and texture. All of these parameters take float32 matrices except texture which takes a char specifying the texture from a list. Parameter matrices can be of differing dim sizes, and will wrap to the dimensions of the matrix specified by the dimparam attribute. For transformation attributes (position, rotate, rotatexyz, and scale), the order parameters are listed in the `glparams` attribute determines the order transformations are applied. The standard jit.gl transformation order is position, rotate, scale. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy. There is an optional second argument which specifies the number of inlets corresponding to the number of arguments in the `glparams` attribute. If this second argument is not present, the default number of inlets is two. Those inlets will be for position and scale if the `glparams` attribute is not specified. If there are `glparams`, it defaults to the first two specified params.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0** (matrix): position array
- **1** (matrix): scale array

## Outlets

- **0**: bind gl objects
- **1**: dumpout

## Messages

### `(drag)`

Drag and drop a Jitter material file

TEXT_HERE

### `color_matrix matrix name`

Set the color parameter

Specifies a named matrix to use for the color parameter if it's in the glparams list. Must be a 4-plane float32 matrix in RGBA format.

### `position_matrix matrix name`

Set the position parameter

Specifies a named matrix to use for the position parameter if it's in the glparams list. Must be a 3-plane float32 matrix.

### `rotate_matrix matrix name`

Set the rotation parameter

Specifies a named matrix to use for the rotate (angle-axis) parameter if it's in the glparams list. Must be a 4-plane float32 matrix.

### `rotatexyz_matrix matrix name`

Set the rotatexyz matrix

Specifies a named matrix to use for the rotatexyz parameter if it's in the glparams list. Must be a 3-plane float32 matrix.

### `scale_matrix matrix name`

Set the scale parameter

Specifies a named matrix to use for the scale parameter if it's in the glparams list. Must be a 3-plane float32 matrix.

### `texcoord_matrix matrix name`

Set the texcoord parameter

Specifies a named matrix to use for the texcoord parameter if it's in the glparams list. Must be a 4-plane float32 matrix. The texcoord glparam provides per-instance UV remapping for texture atlas sampling. Each instance receives a vec4 (u_start, v_start, u_end, v_end) that remaps texture coordinates from the default 0–1 range to a sub-region.

### `texture_matrix matrix name`

Set the texture parameter

Specifies a named matrix to use for the texture parameter if it's in the glparams list. Must be a char matrix.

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

### dimparam `(symbol, get/set)`

*Dim Param*

Wrapping input parameter

The name of the input parameter to wrap all other input matrices to.

### glparams `(symbol, size 10, get/set)`

*GL Params*

Inlet OB3D attributes

The list of OB3D attributes corresponding to object inlets that are modifiable by passing in a matrix. Valid attributes are position, rotate (angle-axis), rotatexyz, scale, color, texture.

### targetmode `(int, get/set)`

*Target Mode*

Draw mode

Flag for draw mode. 1 = draw_raw, 0 = draw.

### targetname `(symbol, get/set)`

*Target Name*

Attached jit.gl object

The name of the jit.gl object to attach to and draw multiple times.

### texture `(symbol, size 256, get/set)`

*Texture*

Available textures

The list of textures that could potentially be bound to the OB3D object. The specific texture can be specified by passing in a char matrix where the values of the matrix index into the texture list.

## See Also

- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.model](jit.gl.model.md)
- [jit.gl.nurbs](jit.gl.nurbs.md)
- [jit.gl.plato](jit.gl.plato.md)
- [jit.gl.text](jit.gl.text.md)
- [jit.gl.mesh](jit.gl.mesh.md)
- [jit.gl.node](jit.gl.node.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.shader](jit.gl.shader.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.pbr](jit.gl.pbr.md)
- [jit.phys.multiple](jit.phys.multiple.md)
