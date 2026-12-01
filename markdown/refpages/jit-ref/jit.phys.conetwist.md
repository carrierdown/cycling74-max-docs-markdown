# jit.phys.conetwist

**Module:** jit · **Category:** Jitter Physics

> A conetwist constraint in a physics world

`jit.phys.conetwist` is a special point-to-point constraint that restricts the translation and allows limits on the rotation. The x-axis serves as a twist axis. This can be useful to represent limbs of a body, such as arms and legs. Motor forces can be applied to the constraint. If only a single body is bound, it is constrained to a point in world space.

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

Enables collisions between attached bodies (default = 0).

### enable `(int, get/set)`

*Enable*

Enable simulation

Enable this constraint in the physics simulation (default = 1).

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

### strength `(float, get/set)`

*Strength*

Constraint strength value

Set the constraint strength (default = 0.2). Determines what proportion of the joint error will be fixed each simulation step. Values between 0.1 and 0.8 are recommended.

### stretch `(float, get/set)`

*Stretch*

Constraint stretch value

Set the constraint stretch (default = 0.0). Setting to a positive value allows forces acting on rigid bodies to violate the constraint by an amount proportional to the stretch value.

### swing1limit `(float, get/set)`

*Swing1 Limit*

Swing 1 limit

The limit of allowed rotation in degrees in either direction around the swing 1 axis (default = 180). With a limit of 180 degrees, rotation is unconstrainted around the axis.

### swing2limit `(float, get/set)`

*Swing2 Limit*

Swing 2 limit

The limit of allowed rotation in degrees in either direction around the swing 2 axis (default = 180). With a limit of 180 degrees, rotation is unconstrainted around the axis.

### twistlimit `(float, get/set)`

*Twist Limit*

Twist limit

The limit, in degrees, of allowed rotation in degrees in either direction around the twist axis (default = 180). With a limit of 180 degrees, rotation is unconstrainted around the axis.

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
- [jit.phys.hinge](jit.phys.hinge.md)
- [jit.phys.point2point](jit.phys.point2point.md)
- [jit.phys.6dof](jit.phys.6dof.md)
