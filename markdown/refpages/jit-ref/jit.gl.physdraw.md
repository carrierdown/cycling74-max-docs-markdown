# jit.gl.physdraw

**Module:** jit · **Category:** Jitter OpenGL

> A physics opengl debug drawer

The `jit.gl.physdraw` object performs debug drawing of the objects in a physics simulation, including `jit.phys.body`, `jit.phys.multiple`, and constraint objects such as `jit.phys.hinge` and `jit.phys.6dof`. A valid opengl context and a valid `jit.phys.world` context are required for debug drawing of the physics world.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**:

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

### constraintsize `(float, get/set)`

*Constraint Size*

Set constraint size

Set the size for drawing contraints in the physics world (default = 2).

### contactsize `(float, get/set)`

*Contact Size*

Set contact size

Set the size for drawing contact points and vectors in the physics world (default = 6).

### draw_aabb `(int, get/set)`

*Draw AABB*

Enable aabb drawing

Enable drawing of the physics object's aabb (axis-aligned bounding box) (default = 0).

### draw_bodies `(int, get/set)`

*Draw Bodies*

Enable rigid body drawing

Enable rigid body drawing (default = 1).

### draw_worldbox `(int, get/set)`

*Draw Worldbox*

Enable worldbox drawing

Enable worldbox drawing (default = 1).

### rgb `(int, get/set)`

*RGB*

Drawer color flag

Drawer color flag (default = 1). When the flag is set, drawer uses RGB colors. Otherwise, the `color` attribute determines the color used.

### worldname `(symbol, get/set)`

*World Name*

Name of the context the drawer is bound to

The name of a `jit.phys.world` context this drawer is bound to.

## See Also

- [jit.phys.body](jit.phys.body.md)
- [jit.phys.world](jit.phys.world.md)
- [jit.phys.multiple](jit.phys.multiple.md)
