# jit.gl.handle

**Module:** jit · **Category:** Jitter OpenGL

> Use mouse movement to control position/rotation

`jit.gl.handle` responds to mouse clicks and drags in the destination by generating rotate and position messages out its left outlet.

When the context is being drawn to a `jit.window` or `jit.pwindow`, `jit.gl.handle` responds to mouse clicks and drags in the destination by generating rotate and position messages out its left outlet. When these messages are sent to 3D objects, the objects can then be rotated and moved in space using the mouse. If the messages from `jit.gl.handle` are sent directly to `jit.gl.render`, mouse motion has the effect of moving and rotating the entire 3D space defined by the renderer. In this setup, the `inherit_transform` attribute should be set to 1, so that the `jit.gl.handle` object does not move within the world as well. While mouse input is present, the `jit.gl.handle` is drawn as circles around a sphere on the x, y, and z axes. Clicking and dragging on the sphere rotates connected objects. Dragging with the command key held moves the objects along the xy plane relative to the camera. Dragging with the option key held moves the objects towards and away from the camera. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter, Jitter OpenGL

## Inlets

- **0**: attribute settings, reset

## Outlets

- **0**: position/rotate to ob3d
- **1**: dumpout

## Messages

### `reset`

Reset to initial origin and rotation

Returns `jit.gl.handle` and attached objects to the original viewing origin and undoes all rotation.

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

### `summary`

### `update_node`

## Attributes

### auto_handle `(int, get/set)`

*Auto Handle*

Enable auto handle mode

Enable/disable auto handle mode. When enabled the handle will perform mouse picking to select 3D objects under the mouse. This mode is enabled by default when the `jit.gl.handle` left inlet is unconnected.

### auto_rotate `(int, get/set)`

*Auto Rotate*

Auto-rotation

Continue spinning along last rotation when no UI input is present (default = 0)

### auto_time `(int, get/set)`

*Auto Time*

Auto-rotation time

The time between automatic rotations for auto_rotate (default = 0)

### filters `(symbol, size 10, get/set)`

*Filter*

List of filterclass names to control picking

Specify a list of `filterclass` names that can be picked when `auto_handle` is enabled (default = all). Possible values include `all` and `default`. Additional values include any user-specified `filterclass` names (maximum allowed = 10).

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Lock animation to a fixed rate

Locks the delta time value used when animating, in seconds (default = 0). When non-zero, updates are calculated using this value, rather than the actual time between frames. Useful for non realtime frame capture. If non-zero will override that of the bound `jit.world` `fixed_delta` value.

### hilite_color `(float, size 4, get/set)`

*Hilite Color*

Set the hilite color

Set the hilite color, used when `select_mode` is `hilite` (default = 1. 1. 0. 1.).

### hover `(int, get/set)`

*Hover*

Enable mouse hovering

Enable/disable mouse hovering (default = 0).

### radius `(float, get/set)`

*Radius*

Control sphere radius

The radius of control sphere in 3D world (default = 1.0)

### rgb_axes `(int, get/set)`

*RGB Axes*

Sphere axis color

Sphere axis color flag (default = 1) When the flag is set, the sphere axes are drawn in RGB colors, Otherwise, the `color` attribute determines the color used.

### select_mode `(symbol, get/set)`

*Select Mode*

Set selection mode

Set the selection mode to use when `auto_handle`= 1 (default = none).

Values:
- `none` — TEXT_HERE
- `bounds` — TEXT_HERE
- `wireframe` — TEXT_HERE
- `hilite` — TEXT_HERE
- `depth` — TEXT_HERE

### tracking `(float, get/set)`

*Tracking*

Mouse-to-rotation tracking

The rotation amount relative to amount of mouse movement (default = 1.)

### ui_priority `(int, get/set)`

*UI Priority*

UI priority value

UI priority value (default = -700). When multiple UI objects are listening to the same window, ui_priority determines the order objects receive input. Lower values test first.

### visible `(int, get/set)`

*Visible*

Visibility

Visibility flag (default = 1) When the flag is set, the sphere axes are visible in the 3D world.

## See Also

- [jit.gl.graph](jit.gl.graph.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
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
