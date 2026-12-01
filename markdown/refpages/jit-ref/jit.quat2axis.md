# jit.quat2axis

**Module:** jit · **Category:** Jitter OpenGL

> Quaternion to angle-axis conversion

Convert a quaternion (a four-dimensional vector) to an angle-axis representation. Jitter quaternions are ordered X Y Z W.

A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

**Tags:** Jitter

## Inlets

- **0**: quat in

## Outlets

- **0**: angle axis out
- **1**: dumpout

## Messages

### `bang`

Output angle-axis values

Output the resulting angle-axis values.

### `list x y z w`

Perform conversion and output

A four element list of floating point numbers interpreted as a quaternion, is converted to angle-axis values and output.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### angleaxis `(float, size 4, get)`

*Angle Axis*

Resulting angle-axis

The resulting angle-axis values after the conversion, in the form of angle (in degrees) and an axis.

### normalize `(int, get/set)`

*Normalize*

Normalized quaternion

Normalize the quaternion before outputting (default = 0).

### quat `(float, size 4, get/set)`

*Quat*

Quaternion to be converted

The quaternion to be converted. (default = 0 0 0 1)

## See Also

- [jit.quat](jit.quat.md)
- [jit.axis2quat](jit.axis2quat.md)
- [jit.quat2euler](jit.quat2euler.md)
- [jit.euler2quat](jit.euler2quat.md)
- [jit.anim.node](jit.anim.node.md)
