# jit.quat2euler

**Module:** jit · **Category:** Jitter OpenGL

> Quaternion to Euler conversion

Convert a quaternion (a four-dimensional vector) to Euler X Y Z angles. Jitter quaternions are ordered X Y Z W.

A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

**Tags:** Jitter

## Inlets

- **0**: quat in

## Outlets

- **0**: euler xyz out
- **1**: dumpout

## Messages

### `bang`

Output Euler angles

Output the resulting Euler angles.

### `list x y z w`

Perform conversion and output

A four element list of floating point numbers interpreted as a quaternion, is converted to Euler angles and output.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### euler `(float, size 3, get)`

*Euler*

Resulting Euler angles

The resulting Euler angles after the conversion.

### normalize `(int, get/set)`

*Normalize*

Normalized quaternion

Normalize the quaternion before outputting (default = 0).

### quat `(float, size 4, get/set)`

*Quat*

Quaternion to be converted

The quaternion to be converted. (default = 0 0 0 1)

### rotate_order `(symbol, get/set)`

*Rotation Order*

Set the axis order

Set the order rotations are applied (default = auto). E.G. if set to `xyz`, the object is first rotated around its X axis, then Y, and finally Z. The default of `auto` implements `yzx` ordering. To replicate Max 5, use `zyx`.

Values:
- `auto` — TEXT_HERE
- `xyz` — TEXT_HERE
- `xzy` — TEXT_HERE
- `yxz` — TEXT_HERE
- `yzx` — TEXT_HERE
- `zxy` — TEXT_HERE
- `zyx` — TEXT_HERE

## See Also

- [jit.quat](jit.quat.md)
- [jit.euler2quat](jit.euler2quat.md)
- [jit.axis2quat](jit.axis2quat.md)
- [jit.quat2axis](jit.quat2axis.md)
- [jit.anim.node](jit.anim.node.md)
