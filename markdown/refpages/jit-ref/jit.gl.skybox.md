# jit.gl.skybox

**Module:** jit · **Category:** Jitter OpenGL

> Render a skybox in OpenGL

The `jit.gl.skybox` object renders a skybox in a opengl world. A skybox is a cube that remains infinitely far away from the camera, and gives the illusion of distant 3D surroundings. The `jit.gl.cubemap` object is used to texture the skybox.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages to this 3d object

## Outlets

- **0**: matrix output if enabled
- **1**: dumpout

## Jitter Messages

### `bang`

### `draw`

### `drawimmediate`

### `drawraw`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_gl_texture`

### `rebuild_geometry`

### `summary`

## Attributes

### displaylist `(int, get/set)`

*Displaylist*

Cache in displaylist flag (default = 0)

Cache in displaylist flag (default = 0) This feature may be used to speed up rendering time by creating and storing a list of gl drawing commands on the graphics card.

### infinite `(int, get/set)`

*Infinite*

Infinite distance flag

When enabled the skybox is rendered at an infinite distance from the camera (default = 1).

## See Also

- [jit.gl.camera](jit.gl.camera.md)
- [jit.gl.cubemap](jit.gl.cubemap.md)
- [jit.gl.material](jit.gl.material.md)
- [jit.gl.pbr](jit.gl.pbr.md)
- [jit.gl.environment](jit.gl.environment.md)
