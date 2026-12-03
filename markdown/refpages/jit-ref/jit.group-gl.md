# Jitter GL Object (OB3D) Messages

**Module:** jit · **Category:** Unlisted

> Messages and attributes common to the GL group

Jitter GL objects have a common set of attributes for how to do their 3D rendering, and messages related to drawing. This includes things like position, rotation, scaling, blending mode, texture, lighting, material properties and other useful tasks.

## Arguments

### context-name `symbol` *(optional)*

Rendering context name

Explicitly sets the OpenGL rendering context by name. If this is absent, the Jitter GL object will use the next higher `jit.gl.render` or `jit.gl.node` object in the patcher hierarchy as the rendering context.

## Messages

### `bang`

Equivalent to the `draw` message.

### `draw`

Draws the object in the named drawing destination. If the `matrixoutput` attribute is supported and set to 1, the geometry matrices are sent out the object's left outlet.

### `drawraw`

Equivalent to `draw` with the `inherit_all` attribute set to 1.

### `drawimmediate`

Equivalent to `draw` but ignoring any potential renderer setup

### `anim_move x y z`

Move the node

Move the object along the axis provided, relative to the space indicated by `animmode`.

### `anim_turn x y z`

Rotate along axis

Rotate the object along each axis by the amount provided, relative to the space indicated by `animmode`.

### `anim_grow x y z`

Scale along axis

Scale the object along each axis by the amount provided.

### `anim_reset`

Reset the transformation

Reset the local transformation attributes to their default values (position = 0 0 0, rotatexyz = 0 0 0, and scale = 1 1 1)

### `update_node`

Update the transformation

Update the node transformation attributes.

### `import_material`

Import a Jitter material file

Import a Jitter material file (.jitmtl).

### `export_material`

Export material state as a material file

Export material state as a material file (.jitmtl).

### `jit_gl_texture texture-name`

Bind a texture

Binds the texture specified by *texture-name* to this object. Equivalent to setting the `texture` attribute to *texture-name*.

### `get_shader`

Open the object's current JXS shader

Open an editor window containing the object's current JXS shader.

### `export_geometry filename? file-type?`

Export geometry state to an external file

Export the object's geometry state as model file with the name specified by the first argument. The second argument sets the file type (default = gltf). Available file types are `gltf` (GL Transmission Format), `ply` (Stanford Polygon Library), and `stl` (Stereolithography).

## Attributes

### alpha_mode `(symbol, get/set)`

*Alpha Blending Mode*

Alpha Blending Mode

Provide finer control over the blending process using separate alpha blend functions and equations.

Values:
- `link` — Link with `blend_mode` (the default)
- `max` — Take the maximum value
- `add` — Take the sum
- `replace` — Replace destination with source
- `ignore` — Ignore source

### anim `(symbol, get/set)`

The instance anim name (default = UID)

The name of a `jit.anim.node` object that handles all spatial transforms for this instance (default = UID). The default value references an internal object, but can be overridden by setting to the name of an existing external `jit.anim.node` instance. This allows for more advanced control of the spatial transform.

### anchor `(float, size 3, get/set)`

The anchor position in local space (default = 0. 0. 0.)

The anchor position in local space (default = 0. 0. 0.). Allows for offsetting the local 3D origin around which transforms are applied.

### animmode `(symbol, get/set)`

Determines which space the `anim_move` and `anim_turn` messages will affect the this object.

Determines which space the `anim_move` and `anim_turn` messages will affect the position and orientation of this object (default = parent). local = Rotate relative to local axis parent = Rotate relative to parent axis world = Rotate relative to world axis

### antialias `(int, get/set)`

Antialiasing flag (default = 0)

Antialiasing flag (default = 0) On some hardware, the blend_enable attribute must also be enabled for antialiasing to work.

### automatic `(int, get/set)`

Automatic rendering flag (default = 1)

Automatic rendering flag (default = 1) When the flag is set, rendering occurs when the associated jit.gl.render object receives a bang message

### auto_material `(int, get/set)`

Automatic material attributes flag (default = 1)

Automatic material attributes flag (default = 1) When the flag is set, and lighting is enabled for the object, the diffuse and ambient material components for the object will be set to the object's color, and the specular and emissive lighting components are disabled.

### aux_color `(float, size 4, get/set)`

The auxiliary color in the form red green blue alpha (default = 0. 0. 0. 0.)

The auxiliary color in the form red green blue alpha (default = 0. 0. 0. 0.) The list elements should be in the range 0.-1.

### axes `(int, get/set)`

x/y/z axis rendering off/on (default = 0)

### blend `(symbol, get/set)`

The named blending mode

The named blending mode. The possible values are: add = `blend_mode` 1 1 multiply = `blend_mode` 2 1 screen = `blend_mode` 4 1 exclusion = `blend_mode` 4 5 colorblend = `blend_mode` 3 4 alphablend = `blend_mode` 6 7 coloradd = `blend_mode` 3 1 alphaadd = `blend_mode` 6 1

### blend_enable `(int, get/set)`

Blending flag (default = 0)

Blending flag (default = 0) When the flag is set, blending is enabled for all rendered objects.

### blend_mode `(int, size 2, get/set)`

The source and destination planes associated with the blend mode (default = 6 7)

The source and destination planes associated with the blend mode (default = 6 7) Blend modes are specified in the form src_blend_mode dst_blend_mode. The supported modes are: 0 = zero 1 = one 2 = destination color 3 = source color 4 = one minus destination color 5 = one minus source color 6 = source alpha 7 = one minus source alpha 8 = destination alpha 9 = one minus destination alpha 10 = source alpha saturate

### camera `(float, size 3, get/set)`

The camera position in 3D space (default = 0. 0. 2.)

The camera position in 3D space (default = 0. 0. 2.) Camera position is specified as a set of floating point numbers that correspond to a camera position with respect to the x, y, and z axes.

### capture `(symbol, get/set)`

The name of a texture to be rendered to

The name of a texture to be rendered to - e.g. `jit.gl.nurbs @capture mytex` will capture to `jit.gl.texture @name mytex`.

### color `(float, size 4, get/set)`

The draw color in the form red green blue alpha (default = 1. 1. 1. 1.)

The draw color in the form red green blue alpha (default = 1. 1. 1. 1.) The list elements should be in the range 0.-1.

### cull_face `(int, get/set)`

Face culling mode (default = 0 (no culling))

Face culling mode (default = 0 (no culling)) 0 = no culling 1 = cull back faces 2 = cull front faces

### depth_clear `(int, get/set)`

Depth buffer clear flag (default = 0)

Depth buffer clear flag (default = 0) When the flag is set, the depth buffer is cleared before rendering the object.

### depth_enable `(int, get/set)`

Depth buffering flag (default = 1)

Depth buffering flag (default = 1) When the flag is set, depth buffering is enabled.

### depth_write `(int, get/set)`

Depth write flag (default = 1)

Depth write flag (default = 1). When the flag is set, writing to the depth buffer is enabled. This will have no effect if `depth_enable` is turned off.

### dest_dim `(int, size 2, get/set)`

Destination dimensions width height (default = jit.gl.render destination dimensions)

### drawto `(symbol, get/set)`

The named drawing context in which to draw (default = none)

The named drawing context in which to draw (default = none) A named drawing context is a named instance of a jit.window, jit.pwindow, or jit.matrix object that has an instance of the jit.gl.render object associated with it.

### enable `(int, get/set)`

Enable flag (default = 1)

Enable flag (default = 1) When the flag is set, drawing is enabled.

### filterclass `(symbol, get/set)`

The name of this object's pick filter class

The name of this object's pick filter class (default = default). This controls the visibility of objects to the `jit.gl.handle` and `jit.gl.picker` objects. In order to select this object, the filterclass value must be in the picking object's `filters` list.

### far_clip `(float, get/set)`

The far clipping plane distance in 3D world (default = 100.)

### fog_params `(float, size 7, get/set)`

The fog parameters in the form red green blue alpha density start end (default = 0. 0. 0. 0. 0. 0. 0.)

The fog parameters in the form red green blue alpha density start end (default = 0. 0. 0. 0. 0. 0. 0.) The list's color elements should be in the range 0.-1.

### fog `(float, get/set)`

The amount of fog effect (default = 0.)

### layer `(int, get/set)`

Object layer number (default = 0)

Object layer number (default = 0) When in automatic mode, the layer number determines the rendering order (low to high). Objects in the same layer have no guarantee which will be rendered first.

### lens_angle `(float, get/set)`

The lens angle of the OpenGL camera (default = 45.)

### lighting_enable `(int, get/set)`

Lighting enabled flag (default = 0)

Lighting enabled flag (default = 0) When the flag is set, lighting is calculated.

### light_ambient `(float, size 4, get/set)`

The color and opacity of the ambient light component in the form `red green blue opacity` (default = 0. 0. 0. 1. (opaque black))

The color and opacity of the ambient light component in the form `red green blue opacity` (default = 0. 0. 0. 1. (opaque black)) All values should be in the range 0.-1.

### light_diffuse `(float, size 4, get/set)`

The color and opacity of the diffuse light component in the form `red green blue opacity` (default = 1. 1. 1. 1. (opaque white))

The color and opacity of the diffuse light component in the form `red green blue opacity` (default = 1. 1. 1. 1. (opaque white)) All values should be in the range 0.-1.

### light_global_ambient `(float, size 4, get/set)`

The color and opacity of the global ambient light component in the form `red green blue opacity` (default = 0.2 0.2 0.2 1.)

The color and opacity of the global ambient light component in the form `red green blue opacity` (default = 0.2 0.2 0.2 1.) All values should be in the range 0.-1.

### light_position `(float, size 4, get/set)`

The position of the light source in XYZ coordinates and the light type (default = 1. 1. 1. 0.)

The position of the light source in XYZ coordinates and the light type (default = 1. 1. 1. 0.) When the last number is 0., t The light is treated as a directional source if 0. is the final number. Otherwise, diffuse and specular lighting calculations are based on the actual location of the light in eye coordinates, and attenuation is enabled.

### light_specular `(float, size 4, get/set)`

Color and opacity of specular light component (default = 1.

Color and opacity of specular light component (default = 1. 1. 1. 1. (opaque white)) The first three floats in the range 0.-1. specify the RGB components of the specular light color. The fourth float (also in the range 0.-1.) specifies opacity.

### line_width `(float, get/set)`

The drawing line width (default = 1.)

### lookat `(float, size 3, get/set)`

3D position at which the camera is pointed (default = 0. 0. 0.)

### mat_ambient `(float, size 4, get/set)`

The ambient light material property in the form red green blue alpha (default = 0. 0. 0. 0.)

The ambient light material property in the form red green blue alpha (default = 0. 0. 0. 0.) The list elements should be in the range 0.-1.

### mat_diffuse `(float, size 4, get/set)`

The diffuse light material property in the form red green blue alpha (default = 0. 0. 0. 0.)

The diffuse light material property in the form red green blue alpha (default = 0. 0. 0. 0.) The list elements should be in the range 0.-1.

### mat_emission `(float, size 4, get/set)`

The material emission property in the form red green blue alpha (default = 0. 0. 0. 0.)

The material emission property in the form red green blue alpha (default = 0. 0. 0. 0.) The list elements should be in the range 0.-1.

### mat_specular `(float, size 4, get/set)`

The specular light material property in the form red green blue alpha (default = 0. 0. 0. 0.)

The specular light material property in the form red green blue alpha (default = 0. 0. 0. 0.) The list elements should be in the range 0.-1.

### matfile `(symbol, get/set)`

The Jitter material file to apply

The Jitter material file to apply (.jitmtl)

### matrixoutput `(int, get/set)`

Matrix output mode (default = 0)

Matrix output mode (default = 0) 0 = issue render commands 1 = output geometry matrices 2 = output geometry matrices with local transform applied

### name `(symbol, get/set)`

The instance name (default = UID)

### near_clip `(float, get/set)`

The near clipping plane distance in 3D world (default = 0.1)

### ortho `(int, get/set)`

Orthographic projection mode (default = 0)

Orthographic projection mode (default = 0) 0 = orthographic projection off (perspective projection) 1 = orthographic projection on, using lens angle 2 = orthographic projection on, ignoring lens angle

### point_mode `(symbol, get/set)`

*Point Drawing Mode*

Point drawing mode to use when rendering points (default = circle)

Point drawing mode to use when *points* drawing primitive (`poly_mode` 2) is enabled (default = circle).

Values:
- `square` — Draw point as square
- `circle` — Draw point as circle
- `square_depth` — Draw point as square with depth scaling
- `circle_depth` — Draw point as circle with depth scaling
- `user_shader` — Allow writing to *gl_PointSize* in custom vertex shader

### point_size `(float, get/set)`

The draw point size (default = 1.)

### poly_mode `(int, size 2, get/set)`

Polygon rendering modes (default 0 0)

Polygon rendering modes (default 0 0) Rendering modes are expressed in the form frontface backface. Supported rendering modes are: 0 = render as filled polygons 1 = render as lines 2 = render as points

### position `(float, size 3, get/set)`

The 3D origin in the form x y z

The 3D origin in the form x y z (default = 0. 0. 0.)

### quat `(float, size 4, get/set)`

The current rotation as a quaternion

The current rotation as a quaternion(default = 0. 0. 0. 1.). A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

### rotate `(float, size 4, get/set)`

The angle of rotation and the xyz vector about which the rotation is performed.

The angle of rotation and the xyz vector about which the rotation is performed in the form rotation-angle x y z (default = 0. 0. 0. 1.)

### rotatexyz `(float, size 3, get/set)`

Sets the current rotation in degrees

Sets the current rotation to the concatenation of rotations about the positive x, y, and z axes, also known as Euler angles (default = 0. 0. 0.). The default order is yzx and can be changed with the `jit.gl.render` rotate_order attribute. Angles are expressed in degrees.

### scale `(float, size 3, get/set)`

The 3D scaling factor in the form x y z

The 3D scaling factor in the form x y z (default = 1. 1. 1.)

### shadow_caster `(int, get/set)`

Shadow caster flag (default = 1)

Shadow caster flag (default = 0) When the flag is set, object will cast shadows.

### shininess `(float, get/set)`

The material shininess value (default = 16.0)

The material shininess value (default = 16.0) The value should be a float in the range 0.-255.

### smooth_shading `(int, get/set)`

Smooth shading flag (default = 0)

Smooth shading flag (default = 0) When the flag is set, smooth shading is used when rendering.

### tex_map `(int, get/set)`

Mode for automatic generation of texture coordinate controls (default = 0)

Mode for automatic generation of texture coordinate controls (default = 0) 0 = no coordinates are generated. 1 = OpenGL's texture generation is used with mode GL_OBJECT_LINEAR. This applies the texture in a fixed orientation relative to the object. 2 = OpenGL's texture generation is used with mode GL_SPHERE_MAP. This can be used to create a reflection effect. 3 = OpenGL's texture generation is used with mode GL_EYE_LINEAR. This applies the texture in a fixed orientation relative to OpenGL's eye coordinates. Modes 1 and 3 are affected by the value of the tex_plane_s and tex_plane_t attributes listed below.

### tex_plane_s `(float, size 4, get/set)`

The texture generation coefficients a b c d that apply to tex_map modes 1 and 3.

The texture generation coefficients a b c d that apply to tex_map modes 1 and 3. (default = 1. 0. 0. 0.) The four coefficients define a plane used to generate the s texture coordinate, which corresponds to the x axis of the texture image. If the tex_map mode is 1, s = ax + by + cz + dw, where x, y, z, and w are the homogeneous coordinates of the vertex.

### tex_plane_t `(float, size 4, get/set)`

The texture generation coefficients a b c d, which apply to tex_map modes 1 and 3.

The texture generation coefficients a b c d, which apply to tex_map modes 1 and 3. (default = 0. 1. 0. 0) The four coefficients define a plane which is used to generate the t texture coordinate, which corresponds to the y axis of the texture image.

### shader `(symbol, get/set)`

The name of the shader to be applied (default = none)

### texture `(symbol, size 8, get/set)`

The name of the texture to be applied (default = none)

The name of the texture to be applied (default = none). If multiple textures are specified, uses multi-texturing.

### transform_reset `(int, get/set)`

Modelview and projection transform reset flag (default = 0)

Modelview and projection transform reset flag (default = 0) When the flag is set, the modelview and projection transforms are set to the identity transform before rendering the object. This is useful for sprite or billboard overlays, or automatic scaling to window size. The transform_reset flag modes are: 0 = do nothing (default) 1 = proportional orthographic glOrtho(-aspect, aspect, -1.0, 1.0, near_clip, far_clip); 2 = orthographic normalized glOrtho(-1.0, 1.0, -1.0, 1.0, near_clip, far_clip); 3 = proportional perspective with near clip = 0.001 gluPerspective(lens_angle, aspect, 0.001/*near_clip*/, far_clip); 4 = normalized perspective with near clip = 0.001 gluPerspective(lens_angle, 1.0, 0.001/*near_clip*/, far_clip);

### up `(float, size 3, get/set)`

The 3D vector towards which the top of the camera points (default = 0. 1. 0.)

### verbose `(int, get/set)`

Toggles printing messages to the Max Console.

### viewalign `(int, get/set)`

View aligned transformation flag (default = 0)
