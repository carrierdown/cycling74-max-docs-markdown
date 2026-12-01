# jit.euler2quat

**Module:** jit · **Category:** Jitter OpenGL

> Convert Euler angles to quaternion

Convert Euler X/Y/Z representation of an orientation to a quaternion. Jitter quaternions are ordered X Y Z W.

A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

**Tags:** Jitter

## Inlets

- **0**: euler xyz in

## Outlets

- **0**: quat out
- **1**: dumpout

## Messages

### `bang`

Output the quaternion

Output the resulting quaternion conversion.

### `list x y z`

Perform conversion and output

A three element list of floating point numbers interpreted as Euler angles in degrees, is converted to a quaternion and output.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### euler `(float, size 3, get/set)`

*Euler*

Euler angles

The Euler angles to be converted. (default = 0 0 0)

### normalize `(int, get/set)`

*Normalize*

Normalized quaternion

Normalize the quaternion before outputting (default = 0).

### quat `(float, size 4, get)`

*Quat*

Conversion results

The resulting quaternion after the conversion.

### rotate_order `(symbol, get/set)`

*Rotate Order*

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
- [jit.quat2euler](jit.quat2euler.md)
- [jit.quat2axis](jit.quat2axis.md)
- [jit.axis2quat](jit.axis2quat.md)
- [jit.anim.node](jit.anim.node.md)
