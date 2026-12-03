# jit.pwindow

**Module:** jit · **Category:** Jitter UI

> Display Jitter data and images

Use `jit.pwindow` to draw pixels (`jit_matrix` data) or OpenGL 3D graphics scenes (`jit_texture` data) within a patcher. When it receives jit_matrix messages it displays them as pixel data and when it receives jit_texture messages it displays them using a passive OpenGL render context.

**Tags:** Jitter, Jitter UI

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

Output the currently stored matrix

TEXT_HERE

### `jit_gl_texture texture-name`

Draw the texture to screen

Draws the texture to screen using a passive OpenGL render context. In this mode, jit.pwindow is always drawn on the top-most patching layer and will obscure any other patcher elements occupying the same region of the patcher.

### `jit_matrix matrix-name`

Draw the matrix to screen

Draws the matrix to screen as ARGB pixel data. In this mode, jit.pwindow can be layered anywhere in the Max patcher layer hierarchy, so text and objects can be seen on top of the incoming matrix data.

### `(mouse)`

Mouse events reported out the dump outlet

Mouse events are reported out the dump outlet preceded by the symbol `mouse` when the left mouse button is down, or `mouseidle` if `idlemouse` is enabled. The event is a list containing the horizontal and vertical coordinates of the mouse cursor, followed by several flags representing button state and modifier key state. The flags are: mouse button, command (mac) or control (win) key, shift key, capslock key, option / alt key, control key (mac), left mouse button, right mouse button, and middle mouse button.

## Attributes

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

### fsaa `(int, get/set)`

*FSAA*

Full scene anti-aliasing enable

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

### shared `(atom, get/set)`

Set the window as a shared context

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

- [jit.window](jit.window.md)
- [jit.world](jit.world.md)
- [jit.pworld](jit.pworld.md)
- [jit.gl.render](jit.gl.render.md)
