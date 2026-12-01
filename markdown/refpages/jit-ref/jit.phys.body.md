# jit.phys.body

**Module:** jit · **Category:** Jitter Physics

> A rigid body and collision shape

The `jit.phys.body` object represents a rigid body and collision shape in a physics simulation. The collision shape is either one of several simple shapes, a compound shape (combination of simple shapes), or defined by a matrix of vertices.

Shapes defined by a mesh of vertices include `convexhull`, `concave`, and `dynamicmesh`. Each of these shapes require a 3 plane, float32, 1D or 2D matrix passed in. If the vertex matrix is 1D it's interpreted as a triangle mesh, if 2D it's interpreted as a tri_grid mesh.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: connect to bind objects or position/quat values
- **1**: dumpout

## Messages

### `bang`

Update the body

Update the body forces and matrix inputs, and output `position` and `quat` values.

### `addchild shape x? y? z? quat-x? quat-y? quat-z? quat-w? scale-x? scale-y? scale-z?`

Add child shape to compound body

Add to a compound body a child `shape`. Optional args are position x/y/z, quaternion x/y/z/w and scale x/y/z.

### `getchild_dict`

Send compound shape description as dictionary

Send a dictionary description of the compound body child shapes out the dumpout.

### `impulse x y z relative-x? relative-y? relative-z?`

Apply an impulse

Apply an impulse (instantaneous force) to the rigid body using a worldspace vector described by `x`, `y`, `z`. If `forces_relative` is enabled, the vector is converted to object space. Optional args `relative-x`, `relative-y`, `relative-z` describe a relative position on the body where the force is applied, otherwise it's a central force.

### `removechild index`

Remove child shape

Remove the child shape at `index` from a compound body.

### `removechildren`

Remove all child shapes

Remove all child shapes from a compound body.

### `reset`

Reset body properties

Reset body properties `position`, and `quat`, and zero all forces.

### `setchild_position index x y z`

Set child shape position

Set the position of child shape at `index` of a compound body.

### `setchild_quat index x y z w`

Set child shape quaternion

Set the quaternion of child shape at `index` of a compound body.

### `setchild_scale index x y z`

Set child shape scale

Set the scaling factor of child shape at `index` of a compound body.

### `setchild_shape index shape`

Set child shape

Set the shape of child at `index` of a compound body.

### `setresetstate`

Set the reset attributes to their current state

Set the `resetpos` and `resetquat` attributes to their current state.

### `torque_impulse x y z`

Apply a torque impulse

Apply a torque impulse (instantaneous angular force) to the rigid body using a worldspace vector described by `x`, `y`, `z`. If `forces_relative` is enabled, the vector is converted to object space.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### anim `(symbol, get/set)`

*Anim*

Name of parent jit.anim.node object

The name of a `jit.anim.node` object to receive transform updates from.

### collisions `(int, get/set)`

*Collisions*

Collision reporting enable

Enables and disables collision reporting out the second (dumpout) outlet.

### damping `(float, size 2, get/set)`

*Damping*

Linear and angular damping

Set the linear and angular damping applied to a body in the range 0. to 1. (default 0.2 0.2). Damping can be used to simulate air resistance.

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this body in the physics simulation (default = 1).

### enable_sleep `(int, get/set)`

*Enable Sleep*

Enable sleeping

Enable sleeping on this body, causing deactivation when linear and angular velocity are 0 (default = 0).

### filterclass `(symbol, get/set)`

*Filter Class*

Name of this object's collision filter-class.

Set the name of this object's collision filter-class (default = default). Other objects must specify the `filterclass` name in their `filters` list to enable collisions with this object. Maximum allowed unique names is 10.

### filters `(symbol, size 10, get/set)`

*Filters*

List of filterclass names this object collides with

Specify a list of `filterclass` names to enable collisions with (default = all). Possible values include `all`, `worldbox`, and `default`. Additional values include any user-specified `filterclass` names (maximum allowed = 10).

### force `(float, size 3, get/set)`

*Force*

Apply force

Apply a force to the rigid body using a 3D worldspace vector (default = 0 0 0). If `forces_relative` is enabled,	the vector is converted to object space.

### forces_relative `(int, get/set)`

*Forces Relative*

Forces relative flag

Forces relative flag will cause all forces to be converted to object space before applying (default = 0).

### friction `(float, get/set)`

*Friction*

Friction amount

The friction amount (opposite force) (default = 0.5). Applied when the body is in contact with another body that has friction.

### kinematic `(int, get/set)`

*Kinematic*

Kinematic flag to remove dynamics on body

Kinematic flag (default = 0). Use this mode to disable dynamics on the body, maintain collisions with other bodies in the world, and animate using `position` and `quat` attributes. This allows for a user-animated rigid-body.

### local_scaling `(int, get/set)`

*Local Scaling*

Local scaling flag

Local scaling flag (default = 0). When enabled, the `scale` attribute will apply a local scaling transform to the collision shape. When disabled, the rigid-body is removed and re-added to the physics world for every `scale` modification.

### mass `(float, get/set)`

*Mass*

Body mass

Body mass (default = 1.). When set to 0. body dynamics are disabled, however collisions remain active.

### name `(symbol, get/set)`

*Name*

Instance name

Specifies the name of the instance (default = UID).

### position `(float, size 3, get/set)`

*Position*

Body position

Body position in worldspace in the form x y z (default = 0. 0. 0.).

### quat `(float, size 4, get/set)`

*Quat*

Body orientation as quaternion

Body orientation as a quaternion in the form x y z w (default = 0. 0. 0. 1.).

### reduce_hull `(int, get/set)`

*Reduce Hull*

Reduce convex hull flag

Enable automatic vertex reduction when body `shape` attribute is set to `convexhull` (default = 1).

### resetpos `(float, size 3, get/set)`

*Reset Pos*

Body reset position

Body reset position in the form x y z (default = 0. 0. 0.). This is the worldspace position the body will return to upon receiving the `reset` message.

### resetquat `(float, size 4, get/set)`

*Reset Quat*

Body reset orientation

Body reset orientation as a quaternion in the form x y z w (default = 0. 0. 0. 1.). This is the orientation	the body will return to upon receiving the `reset` message.

### restitution `(float, get/set)`

*Restitution*

Restitution value

Restitution value, or bounciness (default = 0.1). The proportion of kinetic energy preserved on impact with other rigid bodies.

### rolling_friction `(float, get/set)`

*Rolling Friction*

Rolling friction amount

The rolling friction amount (opposite force for a rolling object) (default = 0.0). Applied when the body is in contact with another body that has friction.

### rotate `(float, size 4, get/set)`

*Rotate*

Body orientation as angle-axis

Body orientation as angle-axis in the form angle(in degrees) x y z (default = 0. 0. 0. 1.).

### rotate_order `(symbol, get/set)`

*Rotate Order*

Rotate Order

Sets the order of rotations that are applied to the rotatexyz attribute for all child gl objects (default = auto). E.G. if set to xyz, the object is first rotated around its X axis, then Y, and finally Z. The default value, 'auto', implements yzx ordering. To replicate Max 5, use zyx. If an ob3d is bound, this will override the rotate_order inherited from its jit.gl.render context.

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

Body orientation as Euler angles

Body orientation as Euler angles (in degrees) in the form x y z (default = 0. 0. 0.).

### scale `(float, size 3, get/set)`

*Scale*

Body scaling factor

The body scaling factor in the form x y z (default = 1. 1. 1.).

### send_scale `(int, get/set)`

*Send Scale*

Send scale flag

Send scale flag (default = 1). When enabled, scale values will be sent to bound objects.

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
- `convexhull` — Requires a matrix of vertices. A convex hull is generated that encloses the vertices.
- `concave` — Requires a matrix of vertices. A concave shape is generated, allowing for hollows in the mesh shape
- `compound` — Composite of simple shapes
- `dynamicmesh` — Requires a matrix of vertices. Handles dynamically changing mesh shapes and requires a non-moving rigid body.

### targetname `(symbol, get/set)`

*Target Name*

Target object name

The name of a target object, either an OpenGL object or a `jit.anim.node`. This object will receive `position`, `quat`, and possibly `scale` values.

### torque `(float, size 3, get/set)`

*Torque*

Apply torque

Apply a torque (angular force) to the rigid body using a 3D worldspace vector (default = 0 0 0).

### total_force `(float, size 3, get)`

*Total Force*

The current total force

The total force currently applied to the rigid-body.

### total_torque `(float, size 3, get)`

*Total Torque*

The current total torque

The total torque currently applied to the rigid-body.

### velocity `(float, size 3, get/set)`

*Velocity*

The current rigid-body velocity

The current rigid-body velocity in units per second (default = 0 0 0).

### velocity_ang `(float, size 3, get/set)`

*Velocity Ang*

The current rigid-body angular velocity

The current rigid-body angular velocity in radians per second (default = 0 0 0).

### worldname `(symbol, get/set)`

*World Name*

Name of the context the body is bound to

The name of a `jit.phys.world` context this body is bound to.

## See Also

- [jit.phys.world](jit.phys.world.md)
- [jit.phys.multiple](jit.phys.multiple.md)
- [jit.phys.picker](jit.phys.picker.md)
- [jit.gl.physdraw](jit.gl.physdraw.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
