# jit.phys.6dof

**Module:** jit · **Category:** Jitter Physics

> A six degrees of freedom constraint in a physics world

The `jit.phys.6dof` allows for linear and angular constraints of any of the three axes. Each axis can be either locked, free or limited. If only a single body is bound, it is constrained to a point in world space.

**Tags:** TEXT_HERE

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

### bias `(float, get/set)`

*Bias*

Magnitude of the limit's position correction

Sets the magnitude of the limit's position correction (i.e. ow strictly the position error is corrected). For most cases, this attribute value should not be greater than 1 (default = 0.3).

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

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this constraint in the physics simulation (default = 1).

### lowerlimit_ang `(float, size 3, get/set)`

*Lower Limit Angular*

Lower limits of rotation

The lower limits of allowed rotation in degrees (default = 1 1 1). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### lowerlimit_lin `(float, size 3, get/set)`

*Lower Limit Linear*

Lower limits of translation

The lower limits of allowed translation (default = 0 0 0). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### motorstrength `(float, get/set)`

*Motor Strength*

Maximum motor impulse

The maximum motor impulse (default 1.).

### motorvelocity_ang `(float, size 3, get/set)`

*Motor Velocity Angular*

Angular motor enable/velocity

Enables angular motor and specifies velocity desired in degrees per second (default = 0).

### motorvelocity_lin `(float, size 3, get/set)`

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

### relaxation `(float, get/set)`

*Relaxation*

Rate that velocity errors are corrected by limits

The rate at which velocity errors are corrected by limits, effectively the strength of the limits (default = 1.0). Lower values specify weaker limits. For most cases, the relaxation value should not be greater than 1.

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

### spring_ang `(int, size 3, get/set)`

*Spring Angular*

Enable angular spring motor along axis

Enable angular spring motor along axis, if non-zero (default = 0 0 0).

### spring_lin `(int, size 3, get/set)`

*Spring Linear*

Enable linear spring motor along axis

Enable linear spring motor along axis, if non-zero (default = 0 0 0).

### springdamp_ang `(float, size 3, get/set)`

*Spring Damping Angular*

Angular spring motor damping

Set the angular spring motor damping for each axis (default = 1 1 1).

### springdamp_lin `(float, size 3, get/set)`

*Spring Damping Linear*

Linear spring motor damping

Set the linear spring motor damping for each axis (default = 1 1 1).

### springeq_ang `(float, size 3, get/set)`

*Spring Equilibrium Angular*

Angular spring motor equilibrium point

Set the angular spring motor equilibrium point for each axis, in degrees (default = 0 0 0).

### springeq_lin `(float, size 3, get/set)`

*Spring Equilibrium Linear*

Linear spring motor equilibrium point

Set the linear spring motor equilibrium point for each axis (default = 0 0 0).

### springstiff_ang `(float, size 3, get/set)`

*Spring Stiffness Angular*

Angular spring motor stiffness

Set the angular spring motor stiffness for each axis (default = 0 0 0).

### springstiff_lin `(float, size 3, get/set)`

*Spring Stiffness Linear*

Linear spring motor stiffness

Set the linear spring motor stiffness for each axis (default = 0 0 0).

### strength `(float, get/set)`

*Strength*

Constraint strength value

Set the constraint strength (default = 0.2). Determines what proportion of the joint error will be fixed each simulation step. Values between 0.1 and 0.8 are recommended.

### stretch `(float, get/set)`

*Stretch*

Constraint stretch value

Set the constraint stretch (default = 0.0). Setting to a positive value allows forces acting on rigid bodies to violate the constraint by an amount proportional to the stretch value.

### upperlimit_ang `(float, size 3, get/set)`

*Upper Limit Angular*

Upper limit of rotation

The upper limits of allowed rotation in degrees (default = -1 -1 -1). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

### upperlimit_lin `(float, size 3, get/set)`

*Upper Limit Linear*

Upper limit of translation

The upper limits of allowed translation (default = 0 0 0). If lowerlimit is greater than upper limit, no limits are applied to the constraint axis.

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
- [jit.phys.barslide](jit.phys.barslide.md)
- [jit.phys.conetwist](jit.phys.conetwist.md)
- [jit.phys.hinge](jit.phys.hinge.md)
- [jit.phys.point2point](jit.phys.point2point.md)
