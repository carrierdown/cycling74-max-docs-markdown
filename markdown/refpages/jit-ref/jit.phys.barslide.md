# jit.phys.barslide

**Module:** jit · **Category:** Jitter Physics

> A bar constraint in a physics world

The `jit.phys.barslide` object constrains attached `jit.phys.body` objects to rotate and translate around a single axis. Limits and motor forces can be specified for both the linear translation and angular rotation around the constraint. If only a single body is bound, it is constrained to a point in world space.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: connect to jit.phys.body 1
- **1**: connect to jit.phys.body 2
- **2**: dumpout

## Messages

### `reset`

Return attached objects to original position and remove forces

Removes any current forces and returns the attached objects to their original position.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### body1 `(symbol, get/set)`

*Body1*

First body to constrain

The name of the first `jit.phys.body` to constrain.

### body2 `(symbol, get/set)`

*Body2*

Second body to constrain

The name of the second `jit.phys.body` to constrain.

### collisions `(int, get/set)`

*Collisions*

Collision enable

Enables collisions between attached bodies (default = 0).

### damping `(float, get/set)`

*Damping*

Limit damping value

Limit damping value (default = 0.7).

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this constraint in the physics simulation (default = 1).

### linearposition `(float, get)`

*Linear Position*

Linear position

Position of constraint along translate axis (default = 0).

### lowerlimit_ang `(float, get/set)`

*Lower Limit Angular*

Lower limit of rotation

The lower limit of allowed rotation around the bar axis in degrees (default = 1). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### lowerlimit_lin `(float, get/set)`

*Lower Limit Linear*

Lower limit of translation

The lower limit of allowed translation along the bar axis (default = 0). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### motorstrength_ang `(float, get/set)`

*Motor Strength Angular*

Maximum motor angular impulse

The maximum angular motor impulse (default 1.).

### motorstrength_lin `(float, get/set)`

*Motor Strength Linear*

Maximum motor linear impulse

The maximum linear motor impulse (default 1.).

### motorvelocity_ang `(float, get/set)`

*Motor Velocity Angular*

Angular motor enable/velocity

Enables angular motor and specifies velocity desired in degrees per second (default = 0).

### motorvelocity_lin `(float, get/set)`

*Motor Velocity Linear*

Linear motor enable/velocity

Enables linear motor and specifies velocity desired in units per second (default = 0).

### position1 `(float, size 3, get/set)`

*Position1*

Pivot point of body1 as a 3D vector

The pivot point of body1 as a 3D vector relative to the body1 center of mass (default = 0 0 0).

### position2 `(float, size 3, get/set)`

*Position2*

Pivot point of body2 as a 3D vector

The pivot point of body2 as a 3D vector relative to the body2 center of mass (default = 0 0 0). If body2 is blank, this is the worldspace position of the constraint.

### quat1 `(float, size 4, get/set)`

*Quat1*

Quaternion orientation of body1 relative to the constraint

The quaternion orientation of body1 relative to the constraint (default = 0 0 0 1).

### quat2 `(float, size 4, get/set)`

*Quat2*

Quaternion orientation of body2 relative to the constraint

The quaternion orientation of body2 relative to the constraint (default = 0 0 0 1). If body2 is blank, this is the worldspace orientation of the constraint.

### restitution `(float, get/set)`

*Restitution*

Limit restitution value

Limit restitution value (default = 1.0).

### rotate1 `(float, size 4, get/set)`

*Rotate1*

Rotation of body1 relative to the constraint

Rotation of body1 relative to the constraint (default = 0 0 0 1).

### rotate2 `(float, size 4, get/set)`

*Rotate2*

Rotation of body2 relative to the constraint

Rotation of body2 relative to the constraint (default = 0 0 0 1). If body2 is blank, this is the worldspace orientation of the constraint.

### rotatexyz1 `(float, size 3, get/set)`

*Rotate XYZ 1*

Euler rotation of body1 relative to the constraint

Euler rotation of body1 relative to the constraint (default = 0 0 0).

### rotatexyz2 `(float, size 3, get/set)`

*Rotate XYZ 2*

Euler rotation of body2 relative to the constraint

Euler rotation of body2 relative to the constraint (default = 0 0 0). If body2 is blank, this is the worldspace orientation of the constraint.

### softness `(float, get/set)`

*Softness*

Limit softness value

Limit softness value (default = 1.0).

### strength `(float, get/set)`

*Strength*

Constraint strength value

Set the constraint strength (default = 0.2). Determines what proportion of the joint error will be fixed each simulation step. Values between 0.1 and 0.8 are recommended.

### stretch `(float, get/set)`

*Stretch*

Constraint stretch value

Set the constraint stretch (default = 0.0). Setting to a positive value allows forces acting on rigid bodies to violate the constraint by an amount proportional to the stretch value.

### upperlimit_ang `(float, get/set)`

*Upper Limit Angular*

Upper limit of rotation

The upper limit of allowed rotation in degrees around the bar axis (default = -1). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### upperlimit_lin `(float, get/set)`

*Upper Limit Linear*

Upper limit of translation

The upper limit of allowed translation along the bar axis (default = 0). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### worldname `(symbol, get/set)`

*World Name*

Name of the context the constraint is bound to

The name of a `jit.phys.world` context this constraint is bound to.

### worldpos `(float, size 3, get)`

*World Pos*

The derived world position

The derived constraint world position (default = 0 0 0)

### worldquat `(float, size 4, get)`

*World Quat*

The derived world quaternion

The derived constraint world quaternion (default = 0 0 0 1)

## See Also

- [jit.phys.world](jit.phys.world.md)
- [jit.phys.body](jit.phys.body.md)
- [jit.phys.conetwist](jit.phys.conetwist.md)
- [jit.phys.hinge](jit.phys.hinge.md)
- [jit.phys.point2point](jit.phys.point2point.md)
- [jit.phys.6dof](jit.phys.6dof.md)
