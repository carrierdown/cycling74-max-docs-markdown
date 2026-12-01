# jit.phys.hinge

**Module:** jit · **Category:** Jitter Physics

> A hinge constraint in a physics world

The `jit.phys.hinge` object restricts two additional angular degrees of freedom so an attached `jit.phys.body` object can only rotate around the hinge axis. This can be useful to represent doors or wheels rotating around one axis. Limits and Motor forces can be specified for the hinge. If only a single body is bound, it is constrained to a point in world space.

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

### bias `(float, get/set)`

*Bias*

Degree of strictness for position error correction

Magnitude of the limit's position correction (default = 0.3). This attribute sets how strictly the position error is corrected. For most cases, the value should not be greater than 1.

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

Enables collisions between attached bodies (default = 0.).

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this constraint in the physics simulation (default = 1).

### hingeangle `(float, get)`

*Hinge Angle*

Hinge angle

The angle, in degrees, between constrained bodies around the hinge axis (default = 0).

### lowerlimit `(float, get/set)`

*Lower Limit*

Lower limit of allowed rotation

The lower limit, in degrees, of allowed rotation around the hinge axis (default = 1). If lowerlimit is greater than upper limit, no limits are applied to the constraint.

### motorstrength `(float, get/set)`

*Motor Strength*

Maximum motor impulse

The maximum motor impulse (default 1.).

### motortarget `(float, get/set)`

*Motor Target*

Angle (degrees) around hinge axis

Angle around hinge axis, in degrees, the motor is targeting (default = 0).

### motorvelocity `(float, get/set)`

*Motor Velocity*

Motor enable/velocity

Enables motor and specifies velocity desired in degrees per second (default = 0).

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

Quaternion orientation of body1 relative to the hinge constraint

The quaternion orientation of body1 relative to the hinge constraint (default = 0 0 0 1). Default value sets hinge axis to z axis.

### quat2 `(float, size 4, get/set)`

*Quat2*

Quaternion orientation of body2 relative to the hinge constraint

The quaternion orientation of body2 relative to the hinge constraint (default = 0 0 0 1). Default value sets hinge axis to z axis. If body2 is blank, this is the worldspace orientation of the constraint.

### relaxation `(float, get/set)`

*Relaxation*

Rate that velocity errors are corrected by limits

The rate at which velocity errors are corrected by limits, effectively the strength of the limits (default = 1.0). Lower values specify weaker limits. For most cases, the relaxation value should not be greater than 1.

### rotate1 `(float, size 4, get/set)`

*Rotate1*

Rotation of body1 relative to the constraint

Rotation of body1 relative to the constraint (default = 0 0 0 1). Default value sets hinge axis to z axis.

### rotate2 `(float, size 4, get/set)`

*Rotate2*

Rotation of body2 relative to the constraint

Rotation of body2 relative to the constraint (default = 0 0 0 1). Default value sets hinge axis to z axis. If body2 is blank, this is the worldspace orientation of the constraint.

### rotatexyz1 `(float, size 3, get/set)`

*Rotate XYZ 1*

Euler rotation of body1 relative to the constraint

Euler rotation of body1 relative to the constraint (default = 0 0 0). Default value sets hinge axis to z axis.

### rotatexyz2 `(float, size 3, get/set)`

*Rotate XYZ 2*

Euler rotation of body2 relative to the constraint

Euler rotation of body2 relative to the constraint (default = 0 0 0). Default value sets hinge axis to z axis. If body2 is blank, this is the worldspace orientation of the constraint.

### strength `(float, get/set)`

*Strength*

Constraint strength value

Set the constraint strength (default = 0.2). Determines what proportion of the joint error will be fixed each simulation step. Values between 0.1 and 0.8 are recommended.

### stretch `(float, get/set)`

*Stretch*

Constraint stretch value

Set the constraint stretch (default = 0.0). Setting to a positive value allows forces acting on rigid bodies to violate the constraint by an amount proportional to the stretch value.

### upperlimit `(float, get/set)`

*Upper Limit*

Upper limit of allowed rotation

The upper limit, in degrees, of allowed rotation around the hinge axis (default = -1). If `lowerlimit` is greater than upper limit, no limits are applied to the constraint.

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
- [jit.phys.point2point](jit.phys.point2point.md)
- [jit.phys.6dof](jit.phys.6dof.md)
