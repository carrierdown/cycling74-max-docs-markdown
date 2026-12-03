# jit.world

**Module:** jit · **Category:** Jitter OpenGL

> The Jitter world context

The `jit.world` object encapsulates the functionality of several jitter objects, including `jit.window`, `jit.gl.render`, `jit.gl.node`, `jit.gl.cornerpin` and `jit.phys.world`. Physics and GL objects are automatically added to the jit.world context and video objects have their automatic output enabled, when in the same patch.

Typically the `jit.world` window will display context objects as soon as receiving the first draw call, either via external bang or internally via automatic rendering (`enable` 1). If `output_texture` is enabled two draw calls are required for correct display and output. An additional draw call is required for correct matrix output if both `output_matrix` and `matrix_mode_async` are enabled.

**Tags:** TEXT_HERE

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: texture or matrix output if enabled
- **1**: render draw bang
- **2**: dumpout

## Arguments

### name `symbol` *(optional)*

The drawing context name

## Messages

### `bang`

Draw and update all automatic clients and animations

Draw and update all automatic clients and animations. Should only be called if `enable` is 0.

### `int`

Set `enable` attribute

Set the `enable` attribute. When enabled frame updates are handled automatically.

### `clear`

Clear background

Clear the matrix or texture image from the background, replacing with the `erase_color`.

### `(mouse)`

Mouse events and double-click to bring window to front

Double-click on the object box brings the window to front, and mouse events on the window are reported out the dump outlet preceded by the symbol `mouse` when the left mouse button is down, or `mouseidle` if `idlemouse` is enabled via the `sendwindow` message. The event is a list containing the horizontal and vertical coordinates of the mouse cursor, followed by several flags representing button state and modifier key state. The flags are: mouse button, command (mac) or control (win) key, shift key, capslock key, option / alt key, control key (mac), left mouse button, right mouse button, and middle mouse button.

### `draw`

Draw and update all automatic clients and animations

Draw and update all automatic clients and animations. Should only be called if `enable` is 0.

### `front`

Bring window to front

Bring window to front.

### `jit_gl_texture texture-name`

Draw texture to background

Draw the named texture to the background.

### `sendcornerpin message values?`

Send messages to the internal `jit.gl.cornerpin`

Sends messages to the internal `jit.gl.cornerpin` object.

### `sendhandle message values?`

Send messages to the internal `jit.gl.handle`

Sends messages to the internal `jit.gl.handle` object.

### `sendnode message values?`

Send messages to the internal `jit.gl.node`

Sends messages to the internal `jit.gl.node` object.

### `sendphys message values?`

Send messages to the internal `jit.phys.world`

Sends messages to the internal `jit.phys.world` object.

### `sendrender message values?`

Send messages to the internal `jit.gl.render`

Sends messages to the internal `jit.gl.render` object.

### `sendwindow message values?`

Send messages to the internal `jit.window`

Sends messages to the internal `jit.window` object.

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

Show window border (default = 1).

### auto_handle `(int, get/set)`

*Auto Handle*

Enable auto-handle transform gizmo

Enables the auto-handle transform gizmo mode (default = 0). The transform mode defaults to rotation, and changes to translate or scale via command and option modifiers. Shift modifier toggles between local and world axes.

### enable `(int, get/set)`

*Enable*

Enable automatic rendering

Enable automatic rendering (default = 0). When enabled, rendering is performed automatically.

### depth_sort `(int, get/set)`

*Enable Camera Distance Sorting*

Enable sorting by depth

Enables depth sorting mode (default = 0). When enabled, objects are sorted by distance from the camera prior to rendering each frame.

### dim `(int, size 2, get/set)`

*Dim*

Internal texture dimensions

Internal texture dimensions (default = 640 x 480). This attribute is set only if the desired texture output dimensions should differ from the window `size`. If no arguments are given, the texture dimensions will adapt to the window size.

### displaylink `(int, get/set)`

*Display Link*

Enable sync to display swap

Enable render draw sync to display swap (default = 1) (Mac only). When enabled, render draw calls are synced to the display swap.

### drawbang `(symbol, get/set)`

*Draw Bang*

Draw bang output timing

The draw bang output timing (default = prerender). Determines if the middle-outlet draw bang happens before or after rendering.

Values:
- `prerender` — Before rendering
- `postrender` — After rendering

### drawto `(symbol, get/set)`

*Drawto*

Internal `jit.gl.render` context name

The internal `jit.gl.render` context name (default = UID). `jit.world` drawto is the parent context of the internal `jit.gl.node` sub-context.

### capture `(int, get/set)`

*Capture*

Capture to internal texture

Capture to the internal texture (default = 0). When enabled, all rendering is captured to texture and the texture name is output out the left outlet. The texture is also drawn to the internal `jit.gl.cornerpin` for display on the window. Synonym for `output_texture`.

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Lock animation objects to a fixed rate

Locks the delta time value used by animation objects, in seconds (default = 0). When non-zero, animating objects will calculate updates using this value, rather than the actual time between frames. Useful for non realtime frame capture.

### floating `(int, get/set)`

*Floating*

Enable floating window style

Enable floating window style (default = 0).

### fps `(float, get/set)`

*FPS*

Frames per second of automatic rendering

The frames per second of automatic rendering (default = 30). Setting `fps` also sets `interval`. These attributes only have an effect if `enable` is 1 and `displaylink` is 0.

### fsaa `(int, get/set)`

*FSAA*

Enable full scene anti-aliasing

Enable full scene anti-aliasing (default = 0).

### fsmenubar `(int, get/set)`

*Fullscreen Menubar*

Enable menubar in fullscreen

Enable menubar in fullscreen (default = 1).

### fullscreen `(int, get/set)`

*Fullscreen*

Enable fullscreen

Enable fullscreen (default = 0).

### enable_cornerpin `(int, get/set)`

*Enable Cornerpin*

Enable internal `jit.gl.cornerpin`

Enable the internal `jit.gl.cornerpin` object (default = 0). When enabled the cornerpin's handles are visible, and mouse handler is enabled. Enabling also sets `output_texture` to 1. Attributes and messages of the cornerpin can be sent using `sendcornerpin`.

### erase_color `(float, size 4, get/set)`

*Erase Color*

Background and clear color

Background and clear color as RGBA values (default = 0.2 0.2 0.2 1.0).

### esc_fullscreen `(int, get/set)`

*Esc Fullscreen*

Escape key to fullscreen

When enabled, the escape key sends the window to fullscreen (default = 1).

### interval `(int, get/set)`

*Interval*

Millisecond interval of automatic rendering

The millisecond interval of automatic rendering (default = 33). Setting `interval` also sets `fps`. These attributes only have an effect if `enable` is 1 and `displaylink` is 0.

### high_res `(int, get/set)`

Enable high resolution drawing

Enable high resolution accelerated drawing on supported high DPI Retina devices (default = 0) (Mac only).

### gizmos `(int, get/set)`

*Enable Gizmos*

Enable gizmo drawing and manipulation

Enables gizmo drawing and manipulation for `jit.gl.light` and `jit.gl.camera` objects bound to this context (default = 0).

### matrix_mode_async `(int, get/set)`

*Matrix Mode Async*

Enable asynchronous matrix output

Enable asynchronous matrix output (default = 1). When enabled jit.world will use the more CPU efficient asynchronous code path for matrix output. Disable if synchronous output is desired.

### ortho `(int, get/set)`

*Ortho*

Orthographic projection mode

Orthographic projection mode (default = 0) 0 = orthographic projection off (perspective projection) 1 = orthographic projection on, using lens angle 2 = orthographic projection on, ignoring lens angle

Values:
- `Off (Perspective)` — TEXT_HERE
- `Orthographic (Lens Angle)` — TEXT_HERE
- `Orthographic (No Lens Angle)` — TEXT_HERE

### output_matrix `(int, get/set)`

*Output Matrix*

Output scene as matrix

Output the scene as a matrix (default = 0). When enabled, all rendering is captured to texture then read back to an internal matrix, and the matrix name is output out the left outlet. The texture is also drawn to the internal `jit.gl.cornerpin` for display on the window.

### output_texture `(int, get/set)`

*Output Texture*

Capture to internal texture

Capture to the internal texture (default = 0). When enabled, all rendering is captured to texture and the texture name is output out the left outlet. The texture is also drawn to the internal `jit.gl.cornerpin` for display on the window. Synonym for `capture`.

### name `(symbol, get/set)`

*Name*

The drawing context name

The drawing context name (default = UID). Jitter GL objects attach to this context through their `drawto` attribute. The `jit.world` name is actually the internal `jit.gl.node` sub-context name. Using `jit.world` in a Max for Live device requires an implicitly named context or --- (triple-dash) named contexts.

### phys_worldname `(symbol, get/set)`

*Physics World Name*

Physics world name

The internal `jit.phys.world` physics world name (default = UID).

### position `(float, size 3, get/set)`

*Position*

The 3D origin in the form x y z

The 3D origin in the form x y z (default = 0. 0. 0.). This attribute sets the internal `jit.gl.node` position.

### preserve_aspect `(int, get/set)`

*Preserve Aspect*

Preserve aspect ratio flag

Preserve aspect ratio flag of input image (default = 1)

### size `(int, size 2, get/set)`

*Size*

Window size

Window size (default = 640 480)

### rect `(int, size 4, get/set)`

*Rect*

Window rectangle

The window rectangle is specified in pixels giving the left, top, right, and bottom coordinates of the window from the upper left corner.

### shared `(int, get/set)`

Set the window as a shared context

Sets the window as a shared OpenGL context (default = 0).

### sync `(int, get/set)`

*Sync*

Enable vertical sync

The vertical sync flag sets the window to update synchronous to the monitor's refresh (default = 1).

### rotate `(float, size 4, get/set)`

*Rotate*

The axis and angle of rotation

The angle of rotation and the three axes about which the rotation is performed in the form rotation-angle x y z (default = 0. 0. 1. 0.). This attribute sets the internal `jit.gl.node` rotate.

### quat `(float, size 4, get/set)`

*Quat*

Quaternion orientation

Specifies a quaternion orientation in 3D space (default = 0 0 0 1). This attribute sets the internal `jit.gl.node` quat.

### rotatexyz `(float, size 3, get/set)`

*Rotate XYZ*

Euler orientation

Specifies an Euler orientation in 3D space (default = 0 0 0). This attribute sets the internal `jit.gl.node` rotatexyz.

### scale `(float, size 3, get/set)`

*Scale*

The 3D scaling factor

The 3D scaling factor in the form x y z (default = 1. 1. 1.). This attribute sets the internal `jit.gl.node` scale.

### running_fps `(float, get)`

*Running FPS*

Get the actual frames per second

Sending `getrunning_fps` will return the actual frames per second rendered by this context (as opposed to the desired frames per second set by `fps`).

### transparency `(int, get/set)`

*Global Transparency*

Enable global transparency mode

Enables the global transparency mode (default = 0). When enabled any objects that have a color transparency (ie a color alpha component less than 1) or `blend_enable` 1 will be added to a transparency pass and composited with any opaque objects in the scene with proper depth buffering.

### windowposition `(int, size 2, get/set)`

*Window Position*

Window position

Window position is specified in pixels by an x and y offset value in global coordinates from the upper left corner of the screen.

### visible `(int, get/set)`

*Visible*

Enable window visibility

Enable window visibility (default = 1). When visibility is disabled window attributes have no effect. These include `size`, `windowposition`, `floating`, `border` and `fullscreen`. To set the output texture dimensions when invisible use the `dim` attribute.

## See Also

- [jit.window](jit.window.md)
- [jit.gl.render](jit.gl.render.md)
- [jit.gl.node](jit.gl.node.md)
- [jit.gl.cornerpin](jit.gl.cornerpin.md)
- [jit.phys.world](jit.phys.world.md)
- [jit.pworld](jit.pworld.md)
