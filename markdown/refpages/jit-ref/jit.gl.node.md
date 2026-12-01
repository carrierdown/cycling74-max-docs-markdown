# jit.gl.node

**Module:** jit · **Category:** Jitter OpenGL

> Create hierarchical rendering groups

Use `jit.gl.node` to construct hierarchical rendering groups. `jit.gl.node` creates sub-contexts of child objects that can be modified, rendered, and captured together as a functional group.

Child objects can be added to a jit.gl.node sub-context in one of the following ways: The jit.gl.node `name` attribute is provided as the child object argument, or as the child object `drawto` attribute. Any objects connected to the jit.gl.node middle outlet are added to the sub-context. Child objects are implicitly added to a jit.gl.node in the same patcher, if not already bound to another context. Jit.gl.node can overwrite standard OB3D attributes of its child objects. For example setting `poly_mode` on the jit.gl.node will overwrite the current value of `poly_mode` on every child object. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: texture output if capture enabled
- **1**: connect to 3d objects to draw to this gl.node
- **2**: dumpout

## Messages

### `draw`

Draw the node

TEXT_HERE

### `getscene_dict attribute mode?`

Outputs a dictionary of scene elements

Outputs a dictionary of scene elements out the dumpout prepended by the symbol "scene_dict". The optional argument specifies the attribute mode. If no argument is supplied only the spatial transform attributes are included. If the arg *all_attrs* is supplied all object attributes are included. If the arg *modified_attrs* is supplied any attributes with modified state are included.

### `sendoutput message values?`

Send messages to the internal texture objects used for `capture` output

TEXT_HERE

## Jitter Messages

### `bang`

### `anim_grow`

### `anim_move`

### `anim_reset`

### `anim_turn`

### `drawimmediate`

### `drawraw`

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

### adapt `(int, get/set)`

*Adapt*

Adapt texture dims to window size

Adapt the capture texture dimensions to the context window size (default = 1).

### capture `(int, get/set)`

*Capture*

Capture to internal texture

Capture to the internal texture (default = 0). Possible Values: 0 = disabled. Rendering is performed according to the parent context, which can be another jit.gl.node or a jit.gl.render object. 1 = enabled. Rendering is captured to a texture and the texture name is output out the left outlet. > 1 = outputs multiple render targets (mrt) to the left outlet in the format " `jit_gl_texture <texture_name> <texture_name>`".

### dim `(int, size 2, get/set)`

*Dim*

Capture texture dimensions

Capture texture dimensions, used when `adapt`= 0 (default = 256 256).

### erase_color `(float, size 4, get/set)`

*Erase Color*

Background color

Background color of viewport and capture texture (default = 0.2 0.2 0.2 1.). Not compatible with non-automatic mode objects.

### fsaa `(int, get/set)`

*FSAA*

Full screen anti-alias

Enable full screen anti-aliasing on the texture targets when `capture` is enabled (default = 0)

### out_name `(symbol, get/set)`

*Out Name*

Capture texture name

TEXT_HERE

### out_names `(symbol, size 32, get)`

*Out Names*

Capture texture names

Capture texture name list. The list length is equal to the number of `capture` targets enabled.

### type `(symbol, get/set)`

*Type*

Capture texture type

Capture texture type (default = auto)

Values:
- `auto` — 8bit unsigned byte
- `char` — 8bit unsigned byte
- `long` — 32bit integer
- `half` — 16bit float
- `float` — 32bit float
- `float16` — 16bit float
- `float32` — 32bit float

## See Also

- [jit.gl.gridshape](jit.gl.gridshape.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.multiple](jit.gl.multiple.md)
