# jit.gl.cornerpin

**Module:** jit · **Category:** Jitter OpenGL

> Map textures in a window

Provides controls for mapping textures and matrices to an output window by repositioning the image corners. Mouse input is received from the context window allowing for easy manipulation of corner positions.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Messages

### `reset`

Reset corner position attributes

TEXT_HERE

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

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_gl_texture`

### `jit_matrix`

### `rebuild_geometry`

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

### corner_color `(float, size 4, get/set)`

*Corner Color*

Set the corner gui color

Set the corner gui color, used when drawcorners is enabled (default = 1 1 1 1).

### corner_radius `(int, get/set)`

*Corner Radius*

Pixel size of corner GUI

Pixel size of corner GUI (default = 10)

### cornermode `(symbol, get/set)`

*Corner Mode*

Mode to determine corner position

Mode to determine how corner attributes are used to set corner position (default = relative)

Values:
- `relative` — Normalized coords relative to window size
- `absolute` — Absolute window coordinates
- `absolute_texture` — Absolute coordinates based on texture dimensions

### drawcorners `(int, get/set)`

*Draw Corners*

Corner GUI mode

Corner GUI mode (default = 1 - on). Determines if and how the cornerpin GUI is visible.

Values:
- `off` — TEXT_HERE
- `on` — TEXT_HERE
- `on_hover` — Visible when mouse hovers over cornerpin quad
- `on_click` — Visible when mouse clicks on cornerpin quad

### enable_mouse `(int, get/set)`

*Enable Mouse*

Mouse interaction flag

Mouse interaction flag (default = 1)

### hover `(int, get/set)`

*Hover*

Enable/disable mouse hovering

Enable/disable mouse hovering (default = 0), when `drawcorners` mode is 3 (on_hover) or `mousereport` is enabled.

### interp `(int, get/set)`

*Interp*

Enable interpolation

Enable interpolation of input image (default = 1)

### invert_corners `(int, get/set)`

*Invert Corners*

Invert corner values

Invert source and destination corner position values (default = 0). This allows for deskewing an image, without dragging beyond the window bounds.

### lower_left `(float, size 2, get/set)`

*Lower Left*

Lower left corner position

Lower left corner position (default = 0 1)

### lower_right `(float, size 2, get/set)`

*Lower Right*

Lower right corner position

Lower right corner position (default = 1 1)

### mousereport `(int, get/set)`

*Mouse Report*

Enable/disable mouse reporting

Enable/disable mouse reporting out first outlet (default = 0). The report indicates clicking, dragging, and hovering (if `hover` enabled) over the cornerpin quad.

### preserve_aspect `(int, get/set)`

*Preserve Aspect*

Preserve aspect ratio flag

Preserve aspect ratio flag of input image (default = 0)

### rect_tex `(int, get/set)`

*Rect Tex*

Enable rectangular textures

Enable rectangular textures (default = 1)

### texturename `(symbol, get/set)`

*Texture Name*

Internal texture name

### ui_priority `(int, get/set)`

*UI Priority*

UI priority value

UI priority value (default = -900). When multiple UI objects are listening to the same window, ui_priority determines the order objects receive input. Lower values test first.

### upper_left `(float, size 2, get/set)`

*Upper Left*

Upper left corner position

Upper left corner position (default = 0 0)

### upper_right `(float, size 2, get/set)`

*Upper Right*

Upper right corner position

Upper right corner position (default = 1 0)

## See Also

- [jit.gl.render](jit.gl.render.md)
- [jit.gl.videoplane](jit.gl.videoplane.md)
- [jit.gl.texture](jit.gl.texture.md)
- [jit.gl.slab](jit.gl.slab.md)
- [jit.gl.skybox](jit.gl.skybox.md)
