# jit.gl.light

**Module:** jit · **Category:** Jitter OpenGL

> Place a light source in a 3D scene

Contains the properties needed to define a light source in OpenGL. These include light type (directional, point and spot), light color, attenuation, and spot angle and falloff. In addition a position (for point and spot) and orientation (for directional and spot) can be defined for a virtual light in 3D space.

Multiple `jit.gl.light` objects can be added to a scene, up to a maximum that is specific to your graphics card. The actual appearance of 3D objects is a combination of the material properties of that object, and the color values of the `jit.gl.light` objects in the scene. The possible color values are ambient, diffuse and specular. For more information, see chapter 5 of the OpenGl Redbook. This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: dumpout

## Messages

### `sendoutput`

Send the shadow output texture a message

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

### ambient `(float, size 4, get/set)`

*Ambient*

Ambient light setting

The color and opacity of the ambient light component in the form red green blue opacity (default = 0. 0. 0. 1. (opaque black)) All values should be in the range 0.-1.

### atten_const `(float, get/set)`

*Atten Constant*

Attenuation constant

The constant factor in the attenuation formula: 1.0 means never attenuate, 0.0 is complete attenuation. The attenuation parameters determine how the light source diminishes with distance for *point* and *spot* `type` lights.

### atten_linear `(float, get/set)`

*Atten Linear*

Attenuation linear factor

The linear factor in the attenuation formula: 1 means attenuate evenly over the distance. The attenuation parameters determine how the light source diminishes with distance for *point* and *spot* `type` lights.

### atten_quad `(float, get/set)`

*Atten Quadratic*

Attenuation quadratic factor

The quadratic factor in the attenuation formula: adds a curvature to the attenuation formula. The attenuation parameters determine how the light source diminishes with distance for *point* and *spot* `type` lights.

### diffuse `(float, size 4, get/set)`

*Diffuse*

Diffuse light setting

The color and opacity of the diffuse light component in the form red green blue opacity (default = 1. 1. 1. 1. (opaque white)) All values should be in the range 0.-1.

### direction `(float, size 3, get/set)`

*Direction*

Direction

Sets the direction the light points. Only applies to directional and spot lights.

### layer `(int, get/set)`

*Layer*

Light layer ordering

The light layer controls the ordering of lights in GLSL lighting arrays (default = 0). With the gl2 engine, lights are accessed via the gl_LightSource array. Objects in the same layer have indeterminate ordering.

### lookat `(float, size 3, get/set)`

*Lookat*

Orientation (point-at)

One way to set the orientation. The light will orient so that it's local Z points to the 3D position provided. (default = 0 0 0)

### shadowblur `(float, get/set)`

*Shadow Blur*

Shadow blur amount

Shadow blur amount (default = 0.2). Indicates the width of a gaussian blur performed on the shadow output texture.

### shadowquality `(symbol, get/set)`

*Shadow Quality*

Shadow quality

Shadow texture quality (default = med). Setting this value affects the `dim` and `type` of the internal `jit.gl.texture` shadow target.

Values:
- `lo` — type=float16, dim=512
- `med-lo` — type=float16, dim=1024
- `med` — type=float32, dim=1024
- `med-hi` — type=float32, dim=2048
- `hi` — type=float32, dim=4096

### shadowrange `(float, get/set)`

*Shadow Range*

Shadow range

Shadow range value (default = 50.0). For directional lights, this represents the the maximum distance a shadow-caster can be from shadow-receiver. For spot/point lights the maximum range a light will affect other objects. Setting this as low as possible in the scene generally gives better shadow results.

### shadows `(int, get/set)`

*Shadows*

Enable shadows

Enable shadow casting from this light (default = 0).

### shadowtexoutname `(symbol, get)`

*Shadow Tex Out Name*

Shadow texture output name

The internal shadow texture output name.

### specular `(float, size 4, get/set)`

*Specular*

Specular light setting

Color and opacity of specular light component (default = 1. 1. 1. 1. (opaque white)) The first three floats in the range 0.-1. specify the RGB components of the specular light color. The fourth float (also in the range 0.-1.) specifies opacity.

### spot_angle `(float, get/set)`

*Spot Angle*

Spot cone angle

Defines the cone angle for spot type lights (default = 90)

### spot_falloff `(float, get/set)`

*Spot Falloff*

Spot falloff

Defines the rate of falloff of the light from the center, to the edges of the cone (default = 0). Only applies to spot type lights.

### type `(symbol, get/set)`

*Type*

Light casting type (default = directional)

Light casting type (default = directional).

Values:
- `point` — Models a positional source illuminating in all directions
- `directional` — Models an infinitely far away light with parallel rays (e.g. the sun)
- `spot` — Models a positional source illuminating in a specific direction
- `hemisphere` — ***(GLCore only)*** Also known as "sky and ground" lighting.

### viewproj_matrix `(symbol, get)`

*View Proj Matrix*

Shadow camera view-projection matrix

Shadow camera current view-projection matrix

## See Also

- [jit.gl.render](jit.gl.render.md)
- [jit.gl.sketch](jit.gl.sketch.md)
- [jit.gl.material](jit.gl.material.md)
