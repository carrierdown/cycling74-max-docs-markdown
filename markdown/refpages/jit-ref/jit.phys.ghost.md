# jit.phys.ghost

**Module:** jit · **Category:** Jitter Physics

> A collision sensor and forcefield

The `jit.phys.ghost` object represents a sensor area defined by a basic collision shape in a physics world. The collision shape is either one of several simple shapes. Additionally a force field can be enabled to act on colliding objects. The direction vector of the force field can be either in world coordinates, or relative to the `jit.phys.ghost` object.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: ghost collision dict
- **1**: dumpout

## Messages

### `bang`

Update ghost forces and output collision dict

TEXT_HERE

### `central_impulse amount`

Apply an impulse

Apply an impulse (instantaneous force) to the colliding rigid bodies using the vector from the ghost object center to the rigid body center, scaled by `amount`. If `amount` is positive, bodies shoot away from the ghost center, if negative they are pulled into the ghost center. Impulse strength is inversely proportional to the distance between objects.

### `impulse x y z relative-x? relative-y? relative-z?`

Apply an impulse

Apply an impulse (instantaneous force) to the colliding rigid bodies using a worldspace vector described by `x`, `y`, `z`. Optional args `relative-x`, `relative-y`, `relative-z` describe a relative position on the body where the force is applied, otherwise it's a central force.

### `reset`

Clear all forces

TEXT_HERE

### `torque_impulse x y z`

Apply a torque impulse

Apply a torque impulse (instantaneous angular force) to the colliding rigid bodies using a worldspace vector described by `x`, `y`, `z`.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### central_exp `(float, get/set)`

*Central Exp*

Adjust the exponential scaling of distance curve

Adjust the exponent of the central force scaling curve if `central_mode` is `decrease` or `increase`. The default of 1 gives a linear curve, greater than one exponential, and less than one logarithmic.

### central_force `(float, get/set)`

*Central Force*

Apply a central force

TEXT_HERE

### central_mode `(symbol, get/set)`

*Central Mode*

Specifies how distance affects central force

Specifies how rigid body distance from center affects the central force when enabled by `central_force` (default = decrease).

Values:
- `constant` — Distance has no effect on central force
- `decrease` — Central force decreases with distance
- `increase` — Central force increases with distance

### collision_mode `(symbol, get/set)`

*Collision Mode*

Specifies the format of the collisions dictionary

Specifies the format of the collisions dictionary (default = simple)

Values:
- `simple` — Report contact point positions and normals average
- `complete` — All contact point position and normals reported

### collisions `(int, get/set)`

*Collisions*

Collision reporting enable

Enables and disables collision dictionary reporting out the first outlet.

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this ghost object in the physics simulation (default = 1).

### filters `(symbol, size 10, get/set)`

*Filters*

List of colliding objects

The list of names that determine colliding objects for this ghost object; Valid attributes are `all` and `default`. Additional valid attributes are defined by the colliding objects'`filterclass` attribute.

### force `(float, size 3, get/set)`

*Force*

Apply force

Apply a force to the colliding rigid bodies using the vector from the ghost object center to the rigid body center, scaled by `amount`. If `amount` is positive, bodies shoot away from the ghost center, if negative they are pulled into the ghost center.

### name `(symbol, get/set)`

*Name*

Instance name

Specifies the name of the instance (default = UID).

### position `(float, size 3, get/set)`

*Position*

Ghost object position

Ghost object in worldspace in the form x y z (default = 0. 0. 0.).

### quat `(float, size 4, get/set)`

*Quat*

Ghost object orientation as quaternion

Ghost object orientation as a quaternion in the form x y z w (default = 0. 0. 0. 1.).

### rotate `(float, size 4, get/set)`

*Rotate*

Ghost object orientation as angle-axis

Ghost object orientation as angle-axis in the form angle(in degrees) x y z (default = 0. 0. 0. 1.).

### rotate_order `(symbol, get/set)`

*Rotate Order*

Rotate Order

Sets the order of rotations that are applied to the rotatexyz attribute for all child gl objects (default = auto). E.G. if set to xyz, the object is first rotated around its X axis, then Y, and finally Z. The default value, 'auto', implements yzx ordering.

Values:
- `auto` — TEXT_HERE
- `xyz` — TEXT_HERE
- `xzy` — TEXT_HERE
- `yxz` — TEXT_HERE
- `yzx` — TEXT_HERE
- `zxy` — TEXT_HERE
- `zyx` — TEXT_HERE

### rotatexyz `(float, size 3, get/set)`

*Rotate XYZ*

Ghost object orientation as Euler angles

Ghost object orientation as Euler angles (in degrees) in the form x y z (default = 0. 0. 0.).

### scale `(float, size 3, get/set)`

*Scale*

Ghost object scaling factor

The Ghost object scaling factor in the form x y z (default = 1. 1. 1.). Cannot be applied to `concave` shapes.

### shape `(symbol, get/set)`

*Shape*

Collision shape type

Collision shape type (default = sphere).

Values:
- `sphere` — TEXT_HERE
- `cube` — TEXT_HERE
- `capsule` — TEXT_HERE
- `cone` — TEXT_HERE
- `cylinder` — TEXT_HERE
- `convexhull` — TEXT_HERE
- `concave` — TEXT_HERE
- `dynamicmesh` — TEXT_HERE

### torque `(float, size 3, get/set)`

*Torque*

Apply torque

Apply a torque (angular force) to the colliding bodies using a 3D worldspace vector (default = 0 0 0).

### worldname `(symbol, get/set)`

*World Name*

Name of the context the ghost object is bound to

The name of a `jit.phys.world` context this ghost object is bound to.

## See Also

- [jit.phys.world](jit.phys.world.md)
- [jit.phys.body](jit.phys.body.md)
- [jit.phys.multiple](jit.phys.multiple.md)
- [jit.phys.picker](jit.phys.picker.md)
- [jit.gl.physdraw](jit.gl.physdraw.md)
