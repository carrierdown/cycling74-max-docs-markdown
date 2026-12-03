# jit.pworld

**Module:** jit · **Category:** Jitter UI

> Display a Jitter GL context

Use `jit.pworld` to draw pixels or graphics within a patcher - it displays `jit.matrix` data as well as OpenGL 3D graphics.

This object functions the same as a `jit.pwindow` and `jit.gl.render` combination. This allows you to display HD video using only a video object and `jit.pworld`, which reduces patching complexity. An internal `jit.gl.videoplane` object is used to display texture/matrix input without a matrix readback, which increases efficiency. It instantiates as enabled at 30fps, with a black "erase" color.

**Tags:** Jitter

## Inlets

- **0**: (Matrix) In

## Outlets

- **0**: (Matrix) Out
- **1**: Dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Draw and update all automatic clients and animations

Draw and update all automatic clients and animations. Only used if `enable` is 0.

### `int`

Set `enable` attribute

Set the `enable` attribute. When enabled frame updates are handled automatically.

### `jit_gl_texture texture-name`

Draw the texture to screen

Draw the texture to screen by first reading back the texture into a matrix.

### `jit_matrix matrix-name`

Draw the matrix to screen

TEXT_HERE

### `(mouse)`

Mouse events reported out the dump outlet

Mouse events are reported out the dump outlet preceded by the symbol `mouse` when the left mouse button is down, or `mouseidle` if `idlemouse` is enabled. The event is a list containing the horizontal and vertical coordinates of the mouse cursor, followed by several flags representing button state and modifier key state. The flags are: mouse button, command (mac) or control (win) key, shift key, capslock key, option / alt key, control key (mac), left mouse button, right mouse button, and middle mouse button.

### `sendrender message values?`

Send messages to the internal `jit.gl.render`

Send messages to the internal `jit.gl.render` object.

### `sendvideoplane message values?`

Send messages to the internal `jit.gl.videoplane`

Send messages to the internal `jit.gl.videoplane` object.

## Attributes

### auto_handle `(int, get/set)`

*Auto Handle*

Enable auto-handle transform gizmo

Enables the auto-handle transform gizmo mode (default = 0). The transform mode defaults to rotation, and changes to translate or scale via command and option modifiers. Shift modifier toggles between local and world axes.

### border `(float, get/set)`

*Border Size*

Enable border drawing

Default: `0.`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border Color

Sets the Border Color in RGBA format. The Draw border flag must be set for the border to be visible.

Default: `0. 0. 0. 1.`

### colormode `(symbol, get/set)`

*Colormode*

Matrix color mode

Default: `argb`

Values:
- `argb` — ARGB color
- `uyvy` — UYVY color

### depthbuffer `(int, get/set)`

*Depth Buffer*

Enable depth buffer

### doublebuffer `(int, get/set)`

*Double Buffer*

Enable double buffering

### dstrect `(int, size 4, get/set)`

*Destination Rectangle*

Matrix destination rectangle

The matrix destination rectangle is given by coordinates left, top, bottom, right. All values are relative to the top left corner of the window.

Default: `0 0 320 240`

### enable `(int, get/set)`

*Enable Rendering*

Enable automatic rendering

Enable automatic rendering (default = 1). When enabled, rendering is performed automatically.

### erase_color `(float, size 4, get/set)`

*Background Color*

Background and clear color

Background and clear color as RGBA values (default = 0.2 0.2 0.2 1.0).

### fps `(float, get/set)`

*Frames Per Second*

Frames per second of automatic rendering

The frames per second of automatic rendering (default = 30). Requires `enable` 1. If `sync` is enabled, the frame rate will be clamped at the display refresh rate.

### fsaa `(int, get/set)`

*FSAA*

Full scene anti-aliasing enable

### gizmos `(int, get/set)`

*Enable Gizmos*

Enable gizmo drawing and manipulation

Enables gizmo drawing and manipulation for `jit.gl.light` and `jit.gl.camera` objects bound to this context (default = 0).

### idlemouse `(int, get/set)`

*Idlemouse*

Mouse idle events enable

When enabled, idle mouse events are reported (default = 0). When disabled mouse events are only reported when the mouse button is down.

Default: `0`

### interp `(int, get/set)`

*Interpolate*

Matrix interpolation enable

Default: `0`

### name `(symbol, get/set)`

*Name*

Window name

The name of the window. Jitter OpenGL objects attach to a rendering context through the window's name.

### onscreen `(int, get/set)`

*Onscreen*

Draw direct to screen enable

Default: `1`

### pickray `(int, get/set)`

*Pickray*

Pickray

Default: `0`

### planemap `(int, size 4, get/set)`

*Planemap*

Plane mapping from input matrix to output

The plane mapping from input matrix to output (default = 0 1 2 3).

Default: `0 1 2 3`

### running_fps `(float, get)`

*Running FPS*

Get the actual frames per second

Sending `getrunning_fps` will return the actual frames per second rendered by this context (as opposed to the desired frames per second set by `fps`).

### shared `(atom, get/set)`

TEXT_HERE

### size `(int, size 2, get/set)`

*Size*

Window size

### srcrect `(int, size 4, get/set)`

*Source Rectangle*

Matrix source rectangle

The portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form *left top right bottom*. All values are relative to the top left corner of the viewing area of the input matrix.

Default: `0 0 320 240`

### stereo `(int, get/set)`

*Stereo*

Stereo buffer enable

### sync `(int, get/set)`

*Sync*

Vertical sync enable

The vertical sync flag sets the window to update synchronous to the monitor's refresh.

### usedstrect `(int, get/set)`

*Use Destination Rect*

Enable destination rectangle

Default: `0`

### usesrcrect `(int, get/set)`

*Use Source Rect*

Enable source rectangle

Default: `0`

## See Also

- [jit.pwindow](jit.pwindow.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.world](jit.world.md)
