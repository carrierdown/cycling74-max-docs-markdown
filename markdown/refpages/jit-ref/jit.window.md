# jit.window

**Module:** jit · **Category:** Jitter UI

> Display data in a window

Use the `jit.window` object to draw pixels or graphics to a window. `jit.window` displays `jit.matrix` data as well as OpenGL 3D graphics.

**Tags:** Jitter, Jitter UI

## Inlets

- **0** (matrix): in

## Outlets

- **0**: bangout
- **1**: dumpout

## Messages

### `(mouse)`

Mouse events and double-click to bring window to front

Double-click on the object box brings the window to front, and mouse events on the window are reported out the dump outlet preceded by the symbol `mouse` when the left mouse button is down, or `mouseidle` if `idlemouse` is enabled. The event is a list containing the horizontal and vertical coordinates of the mouse cursor, followed by several flags representing button state and modifier key state. The flags are: mouse button, command (mac) or control (win) key, shift key, capslock key, option / alt key, control key (mac), left mouse button, right mouse button, and middle mouse button.

### `front`

Bring the window to front

TEXT_HERE

### `sendtexture name message values?`

Send a message to the internal texture

TEXT_HERE

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### border `(int, get/set)`

*Border*

Show window border

### clamp `(int, get/set)`

*Clamp*

Clamp matrix values

### colormode `(symbol, get/set)`

Matrix color mode

### depthbuffer `(int, get/set)`

*Depth Buffer*

Enable depth buffer

### doublebuffer `(int, get/set)`

*Double Buffer*

Enable back buffer

### dstrect `(int, size 4, get/set)`

*Dst Rect*

Matrix destination rectangle

The matrix destination rectangle is given by coordinates left, top, bottom, right. All values are relative to the top left corner of the window.

### floating `(int, get/set)`

*Floating*

Enable floating window style

### fsaa `(int, get/set)`

*FSAA*

Enable full scene anti-aliasing

### fsmenubar `(int, get/set)`

TEXT_HERE

### fullscreen `(int, get/set)`

*Fullscreen*

Enable fullscreen

### grow `(int, get/set)`

*Grow*

Enable mouse grow region flag

Enable the mouse grow region for the window. When the flag is set, the window can be resized by clicking and dragging in the lower right-hand corner.

### idlemouse `(int, get/set)`

*Idlemouse*

Mouse idle events enable

When enabled, idle mouse events are reported (default = 0). When disabled mouse events are only reported when the mouse button is down.

### interp `(int, get/set)`

*Interp*

Enable matrix interpolation

### mousewheel `(int, get/set)`

*Mousewheel*

Enable mousewheel messages

### name `(symbol, get/set)`

*Name*

Window name

The name of the window. Jitter OpenGL objects attach to a rendering context through the window's name.

### noaccel `(int, get/set)`

*Noaccel*

Disable OpenGL hardware acceleration

### pickray `(int, get/set)`

*Pickray*

Enable output of picking ray

### planemap `(int, size 4, get/set)`

*Planemap*

Plane mapping

Maps input planes to output planes (default = 0 1 2 3...)

### pos `(int, size 2, get/set)`

*Pos*

Window position

Window position is specified in pixels by an x and y offset value in global coordinates from the upper left corner of the screen.

### rect `(int, size 4, get/set)`

*Rect*

Window rectangle

The window rectangle is specified in pixels giving the left, top, right, and bottom coordinates of the window from the upper left corner.

### shared `(int, get/set)`

Set the window as a shared context

Sets the window as a shared context.

### size `(int, size 2, get/set)`

*Size*

Window size

### srcrect `(int, size 4, get/set)`

*Src Rect*

Matrix source rectangle

The portion of the input matrix used when copying an input matrix to the internal matrix. (default = 0 0 (matrix width) (matrix height)) The proportions of the rectangle are expressed in the form left, top, bottom, right. All values are relative to the top left corner of the viewing area of the input matrix.

### stereo `(int, get/set)`

*Stereo*

Enable stereo buffers

### sync `(int, get/set)`

*Sync*

Enable vertical sync

The vertical sync flag sets the window to update synchronous to the monitor's refresh.

### title `(symbol, get/set)`

*Title*

Window title

The window title. If not title is set, the title of the window will be set to the `name` of the window.

### usedstrect `(int, get/set)`

*Use Dst Rect*

Enable destination rectangle

Enables destination rectangle

### usesrcrect `(int, get/set)`

*Use Src Rect*

Enable source rectangle

Enables source rectangle

### visible `(int, get/set)`

*Visible*

Enable window visibility
