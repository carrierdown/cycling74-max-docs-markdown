# jit.quat

**Module:** jit · **Category:** Jitter OpenGL

> Quaternion multiplication

`jit.quat` will perform quaternion multiplication, with optional normalization of the input quaternions. In relation to 3D transforms, quaternion multiplication is the concatenation of two orientations. Jitter quaternions are ordered X Y Z W.

A quaternion is a mathematical construct that is a four dimensional vector, and can be visualized as a rotation around an arbitrary axis. Quaternions are a useful representation of an orientation in 3D space.

**Tags:** Jitter

## Inlets

- **0**: quat 1
- **1**: quat 2

## Outlets

- **0**: quat out
- **1**: dumpout

## Messages

### `bang`

Perform multiplication and output result

Perform the multiplication and output the resulting quaternion.

### `list x y z w`

Function depends on inlet

In left inlet: A four element list of floating point numbers sets the first operand and triggers the multiplication and output. In right inlet: A four element list of floating point numbers sets the second operand.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### inverse `(float, size 4, get)`

*Inverse*

Opposite rotation for the output quaternion

The output quaternion's opposite rotation.

### normalize `(int, get/set)`

*Normalize*

Normalization flag

Determines whether or not the input quaternions are normalized before the multiplication. (default = 0)

### quat1 `(float, size 4, get/set)`

*Quat 1*

First operand

Sets the first operand (default = 0 0 0 1)

### quat2 `(float, size 4, get/set)`

*Quat 2*

Second operand

Sets the second operand (default = 0 0 0 1)

### quatout `(float, size 4, get)`

*Quat Out*

Product of the multiplication

The resulting quaternion after the multiplication

### xaxis `(float, size 3, get/set)`

*X Axis*

The output quaternion's X axis

the output quaternion's rotation matrix X axis.

### yaxis `(float, size 3, get/set)`

*Y Axis*

The output quaternion's Y axis

the output quaternion's rotation matrix Y axis.

### zaxis `(float, size 3, get/set)`

*Z Axis*

The output quaternion's Z axis

the output quaternion's rotation matrix Z axis.

## See Also

- [jit.quat2axis](jit.quat2axis.md)
- [jit.axis2quat](jit.axis2quat.md)
- [jit.quat2euler](jit.quat2euler.md)
- [jit.euler2quat](jit.euler2quat.md)
- [jit.anim.node](jit.anim.node.md)
