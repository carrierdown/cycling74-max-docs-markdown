# jit.axis2quat

**Module:** jit · **Category:** Jitter OpenGL

> Convert angle-axis to quaternion

Convert an angle-axis representation of an orientation to a quaternion. Jitter quaternions are ordered X Y Z W.

A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

**Tags:** Jitter

## Inlets

- **0**: angle axis in

## Outlets

- **0**: quat out
- **1**: dumpout

## Messages

### `bang`

Output the quaternion

Output the resulting quaternion conversion.

### `list angle x y z`

Perform conversion and output

A four element list of floating point numbers interpreted as an angle in degrees and an axis, is converted to a quaternion and output.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### angleaxis `(float, size 4, get/set)`

*Angle Axis*

Angle-axis values

The angle-axis to be converted. (default = 0 0 0 1)

### normalize `(int, get/set)`

*Normalize*

Normalized quaternion

Normalize the quaternion before outputting (default = 0).

### quat `(float, size 4, get)`

Conversion results

The resulting quaternion after the conversion.

## See Also

- [jit.quat](jit.quat.md)
- [jit.quat2axis](jit.quat2axis.md)
- [jit.quat2euler](jit.quat2euler.md)
- [jit.euler2quat](jit.euler2quat.md)
- [jit.anim.node](jit.anim.node.md)
