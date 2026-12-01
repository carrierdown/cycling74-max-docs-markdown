# jit.gl.camera

**Module:** jit · **Category:** Jitter OpenGL

> Set a rendering view

Sets the properties needed to define a view in OpenGL. These include field of view, clipping planes, and perspective or orthographic projection modes. In addition a position and orientation can be defined for a virtual camera in 3D space, and the proper view will be generated from these transforms.

Multiple `jit.gl.camera` objects can be added to a single drawing context, and switched between using the enable attribute. Jit.gl.camera can override standard OB3D attributes of objects in the context it is drawing to. For example setting `poly_mode` on the jit.gl.camera will override the current value of `poly_mode` on every OB3D for that camera's draw pass. To reset this action send the attribute name with no arguments. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: texture output if capture enabled
- **1**: dumpout

## Messages

### `getviewportray screen-x screen-y`

Return ray coords from screen coords

Return 6 values representing the world-space endpoints of a ray cast from the `screen-x` and `screen-y` arguments.

### `screentoworld x y z`

Converts screen coordinates to world coordinates.

Converts screen coordinates to world coordinates, output out the dump outlet. The input x and y input coordinates are in pixels, and the input z coordinate is in normalized distance from camera (0.-1.), where 0. is the near clipping plane and 1. is the far clipping plane.

### `sendoutput message values?`

Send messages to the internal texture objects used for `capture` output

TEXT_HERE

### `worldtoscreen x y z`

Converts world coordinates to screen coordinates

Converts world coordinates to screen coordinates, output out the dump outlet. The output x and y input coordinates are in pixels, and the output z coordinate is in normalized distance from camera (0.-1.), where 0. is the near clipping plane and 1. is the far clipping plane.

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

### adapt `(int, get/set)`

*Adapt*

Adapt texture dims to window size

Adapt the capture texture dimensions to the context window size (default = 1).

### capture `(int, get/set)`

*Capture*

Capture to internal texture

Capture to the internal texture (default = 0). Possible Values: 0 = disabled. Rendering is performed according to the parent context, which can be a jit.gl.node or a jit.gl.render object. 1 = enabled. Rendering is captured to a texture and the texture name is output out the left outlet. > 1 = outputs multiple render targets (mrt) to the left outlet in the format " `jit_gl_texture <texture_name> <texture_name>`".

### colormask `(int, size 4, get/set)`

*Colormask*

Color mask values

Color mask values for red, green, blue, and alpha channels. When set to 0, the corresponding color component is ignored by OpenGL. See [glColorMask](http://www.opengl.org/sdk/docs/man/xhtml/glColorMask.xml) for more detail.

### dim `(int, size 2, get/set)`

*Dim*

Capture texture dimensions

Capture texture dimensions, used when `adapt`= 0 (default = 256 256).

### direction `(float, size 3, get/set)`

*Direction*

Direction

TEXT_HERE

### drawto `(symbol, get/set)`

*Drawto*

Drawing context

### erase_color `(float, size 4, get/set)`

*Erase Color*

Background color

Background color of viewport and capture texture (default = 0.2 0.2 0.2 1.). Not compatible with non-automatic mode objects.

### far_clip `(float, get/set)`

*Far Clip*

Far clipping plane distance

The far clipping plane distance in 3D world (default = 100.)

### frustum `(float, size 6, get/set)`

*Frustum*

Camera frustum values

Camera frustum values (left, right, bottom, top, near, far). `projection_mode` must be set to frustum for these values to have an effect. The camera's frustum values entirely specify the geometry of the viewing frustum. For more technical documentation on what the six parameters to the frustum attribute mean, see the OpenGL documentation for [glFrustum](http://www.opengl.org/sdk/docs/man/xhtml/glFrustum.xml)

### fsaa `(int, get/set)`

*FSAA*

Full screen anti-alias

Enable full screen anti-aliasing on the texture targets when `capture` is enabled (default = 0)

### layer `(int, get/set)`

*Layer*

Layer

The camera layer controls the order a context or `jit.gl.node` sub-context will render this camera viewport when in automatic mode (default = 0). Lower values draw first. Objects in the same layer have indeterminate ordering.

### lens_angle `(float, get/set)`

*Lens Angle*

Lens angle

The lens angle of the OpenGL camera (default = 45.)

### locklook `(int, get/set)`

*Lock Look*

Force camera to remain pointed at `lookat`

Force the camera to remain pointed at the `lookat` value, ignoring orientation messages and attributes (default = 0).

### lookat `(float, size 3, get/set)`

*Lookat*

Camera locklook view position

3D position at which the camera is pointed (default = 0. 0. 0.) when `locklook` is enabled. When set the camera will orient itself to point at the lookat, but only if `locklook` is enabled will it remain locked on this target point through subsequent transformations. To retrieve an arbitrary point along the cameras direction vector, the `direction` attribute can be added to the `position` attribute via `vexpr`.

### near_clip `(float, get/set)`

*Near Clip*

Near clipping plane distance

The near clipping plane distance in 3D world (default = 0.1)

### ortho `(int, get/set)`

*Ortho*

Orthographic projection mode

Orthographic projection mode (default = 0)

Values:
- `Off (Perspective)` — orthographic projection off (perspective projection)
- `Orthographic (Lens Angle)` — orthographic projection on, using lens angle
- `Orthographic (No Lens Angle)` — orthographic projection on, ignoring lens angle

### out_name `(symbol, get/set)`

*Out Name*

Capture texture name

### out_names `(symbol, size 32, get)`

*Out Names*

Capture texture names

Capture texture name list. The list length is equal to the number of `capture` targets enabled.

### proj_matrix `(float, size 16, get)`

*Projection Matrix*

Current projection matrix

### projection_mode `(symbol, get/set)`

*Projection Mode*

Camera projection mode

Camera projection mode sets how the projection matrix is generated. In standard mode, the camera uses the `ortho` setting an related attributes such as `near`, `far`, `lens_angle`, etc. to generate the projection matrix. In frustum mode, only the `frustum` attribute is used to calculate the projection matrix.

Values:
- `standard` — TEXT_HERE
- `frustum` — TEXT_HERE

### tripod `(int, get/set)`

*Tripod*

Tripod mode flag

Force the camera to orient itself as if mounted on a tripod. Y-axis `turn` values are applied in world-space regardless of `animmode` (default = 0).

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

### view_matrix `(float, size 16, get)`

*View Matrix*

Current view matrix

### viewport `(float, size 4, get/set)`

*Viewport*

Viewport coordinates

Viewport coordinates which set the left, bottom, width, and height of the viewport (default = 0. 0. 1. 1.)

### viewproj_matrix `(float, size 16, get)`

*View Projection Matrix*

Current view projection matrix

### vp_mode `(symbol, get/set)`

*Viewport Mode*

Viewport coordinate mode

Viewport coordinate mode (default = normalized). Determines if the `viewport` values are `absolute` or `normalized` coordinates.

Values:
- `normalized` — TEXT_HERE
- `absolute` — TEXT_HERE

## See Also

- [jit.gl.render](jit.gl.render.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.anim.node](jit.anim.node.md)
- [jit.anim.drive](jit.anim.drive.md)
