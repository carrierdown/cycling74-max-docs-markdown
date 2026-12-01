# jit.phys.multiple

**Module:** jit · **Category:** Jitter Physics

> Uses matrices to simulate multiple rigid bodies

The `jit.phys.multiple` object uses several jit.matrix objects to simulate rigid bodies in a physics world. The two outlets connect to the `position` and `rotate` matrix inputs of a `jit.gl.multiple` object allowing for easy visualization of the rigid body shapes.

Settable parameters include `position`, `rotate`, `rotatexyz`, `scale`, `mass`, `friction`, `restitution`, `damping`, `force`, `torque`, and `mesh`. All parameters take float32 matrices. Parameter matrices can be of differing dim sizes, and will wrap to the dimensions of the matrix specified by the dimparam attribute (except for `mesh`).

**Tags:** Jitter

## Inlets

- **0** (matrix): position array
- **1** (matrix): scale array

## Outlets

- **0**: position matrix
- **1**: rotate matrix
- **2**: dumpout

## Messages

### `bang`

Update bodies and output matrices

TEXT_HERE

### `damping_matrix matrix name`

Name of damping matrix

A named matrix to use for the damping parameter if it's in the `physparams` list. Must be a 2-plane float32 matrix.

### `force_matrix matrix name`

Name of force matrix

A named matrix to use for the force parameter if it's in the `physparams` list. Must be a 3-plane float32 matrix.

### `friction_matrix matrix name`

Name of friction matrix

A named matrix to use for the friction parameter if it's in the `physparams` list. Must be a 1-plane float32 matrix.

### `getconstraint_dict`

Send modified constraint attributes as a dictionary

Send a dictionary description of the modified constraint attributes out the dumpout.

### `impulse x y z relative-x? relative-y? relative-z?`

Apply an impulse to all bodies

Apply an impulse (instantaneous force) to the rigid bodies using a worldspace vector described by `x`, `y`, `z`. Optional args `relative-x`, `relative-y`, `relative-z` describe a relative position on the body where the force is applied, otherwise it's a central force.

### `mass_matrix matrix name`

Name of mass matrix

A named matrix to use for the mass parameter if it's in the `physparams` list. Must be a 1-plane float32 matrix.

### `mesh_matrix matrix name`

Name of mesh matrix

A named matrix to use for the mesh parameter if it's in the `physparams` list. Specifies a matrix of vertex values for determining the rigid-body convex hull or concave mesh. Must be a 3-plane float32 matrix.

### `position_matrix matrix name`

Name of position matrix

A named matrix to use for the position parameter if it's in the `physparams` list. Must be a 3-plane float32 matrix.

### `reset`

Reset instance body properties

Reset all instance body properties `position`, and `quat`, and zero all forces.

### `restitution_matrix matrix name`

Name of restitution matrix

A named matrix to use for the restitution parameter if it's in the `physparams` list. Must be a 1-plane float32 matrix.

### `rotate_matrix matrix name`

Name of rotate matrix

A named matrix to use for the rotate parameter if it's in the `physparams` list. Must be a 4-plane float32 matrix.

### `rotatexyz_matrix matrix name`

Name of rotatexyz matrix

A named matrix to use for the rotatexyz parameter if it's in the `physparams` list. Must be a 3-plane float32 matrix.

### `scale_matrix matrix name`

Name of scale matrix

A named matrix to use for the scale parameter if it's in the `physparams` list. Must be a 3-plane float32 matrix.

### `sendbody body-name (optional) body-index (optional) message values`

Send a body instance a message

Send a body instance a message. If the first arg is a symbol, it's treated as the body instance name. If it's an integer, a list is expected whose length is equal to the number of dimensions of the position-matrix. Possible messages include all values for the `physparams` attribute (except `mesh`), as well as the `impulse` and `torque_impulse` messages.

### `sendbody_reset body-name (optional) body-index (optional) message values`

Send a body instance a message with reset

Send a body instance a message with a reset message. See the `sendbody` message for more info.

### `sendconstraint`

Send the internal constraints a message

TEXT_HERE

### `torque_impulse x y z`

Apply a torque impulse to all bodies

Apply a torque impulse (instantaneous angular force) to the rigid bodies using a worldspace vector described by `x`, `y`, `z`.

### `torque_matrix matrix name`

Name of torque matrix

A named matrix to use for the torque parameter if it's in the `physparams` list. Must be a 3-plane float32 matrix.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### constraint `(symbol, get/set)`

*Constraint*

Set and enable the internal constraints

Specifies a constraint type to be used for the internal constraint matrix (default=none). When set, constraints are automatically created halfway between each rigid body and its nearest neighbor, along each dimension of the position matrix.

Values:
- `none` — TEXT_HERE
- `point2point` — TEXT_HERE
- `hinge` — TEXT_HERE
- `barslide` — TEXT_HERE
- `conetwist` — TEXT_HERE
- `6dof` — TEXT_HERE

### constraint_matrix `(int, get/set)`

*Constraint Matrix*

Enable reporting of constraint positions as a jit_matrix

Enable reporting of constraint positions as a jit_matrix (default = 0)

### constraintoutname `(symbol, get/set)`

*Constraint Out Name*

Constraint output matrix name

TEXT_HERE

### damping `(float, size 2, get/set)`

*Damping*

Linear and angular damping

Set the linear and angular damping applied to a body in the range 0. to 1. (default 0.2 0.2). Damping can be used to simulate air resistance.

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable bodies in the physics simulation (default = 1).

### enable_sleep `(int, get/set)`

*Enable Sleep*

Enable sleeping

Enable sleeping on all bodies, causing deactivation when linear and angular velocity are 0 (default = 0).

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

Apply force to all bodies

Apply a force to the rigid bodies using a 3D worldspace vector (default = 0 0 0). If `forces_relative` is enabled,	the vector is converted to object space.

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

Kinematic flag

Kinematic flag (default = 1). Use this mode to disable dynamics on the bodies, enable collisions, and animate using `position` and `rotate` matrices.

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

### physparams `(symbol, size 11, get/set)`

*Phys Params*

Inlet physics body attributes

The list of physics body attributes corresponding to object inlets that are modifiable by passing in a matrix. Valid attributes are `position`, `rotation`, `rotatexyz`, `scale`, `mass`, `friction`, `restitution`, `damping`, `force`, `torque`, and `mesh`.

### posoutname `(symbol, get)`

*Pos Out Name*

Position output matrix name

TEXT_HERE

### reduce_hull `(int, get/set)`

*Reduce Hull*

Reduce convex hull flag

Enable automatic vertex reduction when body `shape` attribute is set to `convexhull` (default = 1).

### restitution `(float, get/set)`

*Restitution*

Restitution value

Restitution value, or bounciness (default = 0.1). The proportion of kinetic energy preserved on impact with other rigid bodies.

### rolling_friction `(float, get/set)`

*Rolling Friction*

Rolling friction amount

The rolling friction amount (opposite force for a rolling object) (default = 0.0). Applied when the body is in contact with another body that has friction.

### rotoutname `(symbol, get)`

*Rot Out Name*

Rotate output matrix name

TEXT_HERE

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
- `convexhull` — A convex hull is generated that encloses the vertices specified by the `mesh` matrix.
- `concave` — A concave shape is generated allowing for hollows in the shape, from the vertices specified by the `mesh` matrix.
- `dynamicmesh` — TEXT_HERE

### shareshape `(int, get/set)`

*Share Shape*

Enable collision shape sharing

Enable collision shape sharing among body instances (default = 0). When enabled, all rigid body instances will have uniform shape scaling, ignoring the `scale` matrix if present.

### torque `(float, size 3, get/set)`

*Torque*

Apply torque

Apply a torque (angular force) to the rigid bodies using a 3D worldspace vector (default = 0 0 0).

### worldname `(symbol, get/set)`

*World Name*

Name of the context the bodies are bound to

The name of a `jit.phys.world` context the rigid bodies are bound to.

## See Also

- [jit.phys.world](jit.phys.world.md)
- [jit.phys.body](jit.phys.body.md)
- [jit.phys.ghost](jit.phys.ghost.md)
- [jit.phys.picker](jit.phys.picker.md)
- [jit.gl.physdraw](jit.gl.physdraw.md)
- [jit.gl.multiple](jit.gl.multiple.md)
- [jit.gl.gridshape](jit.gl.gridshape.md)
