# jit.anim.node

**Module:** jit · **Category:** Jitter Animation

> Perform hierarchical transformation

The `jit.anim.node` object represents a transformation (position, orientation and scale) in 3D space. OpenGL objects bind to a `jit.anim.node` and receive `position`, `rotate`, and `scale` attributes. In addition, parent-child relationships can be established in a hierarchical transformation structure, where child `jit.anim.node` objects are transformed relative to their parents.

Messages are provided that allow for translating, rotating and scaling relative to the current transform in either local space, parent space, or absolute world space. Additional attributes are provided for advanced control when a `jit.anim.node` is bound to a `jit.gl.camera`.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: bind objects or position/rotate/scale messages
- **1**: dumpout

## Messages

### `bang`

Output the current transform coordinates

Output the current world transform coordinates, which is a concatenation of the local transform with the parent transform.

### `anim_grow x y z`

Scale along axis

Scale the node along each axis by the amount provided.

### `anim_move x y z`

Move the node

Move the node along the axis provided, relative to the space indicated by `movemode`.

### `anim_reset`

Reset the transformation

Reset the local transformation attributes to their default values (position = 0 0 0, rotatexyz = 0 0 0, and scale = 1 1 1)

### `anim_turn x y z`

Rotate along axis

Rotate the node along each axis by the amount provided, relative to the space indicated by `turnmode`.

### `concat`

Concatenate (multiply) the current transform with the passed in 4x4 matrix

Concatenate (multiply) the current transform with the passed in 4x4 matrix. Local transform attributes are updated after the operation.

### `grow x y z`

See the `anim_grow` listing

TEXT_HERE

### `localtoworld x y z`

Retrieve the world-space position from passed in local coordinates

Retrieve the world-space position from passed in local coordinates. The local coordinates are relative to the current world-space transform.

### `localtoworld_quat x y z w`

Retrieve the world-space quaternion from passed in local quaternion

Retrieve the world-space quaternion from passed in local quaternion. The returned quaternion is the product of to the current world-space quaternion and the local quaternion.

### `move x y z`

See the `anim_move` listing

TEXT_HERE

### `reset`

See the `anim_reset` listing

TEXT_HERE

### `turn x y z`

See the `anim_turn` listing

TEXT_HERE

### `update_node`

See the `bang` listing

TEXT_HERE

### `worldtolocal x y z`

Retrieve the local-space position from passed in world coordinates

Retrieve the local-space position from passed in world coordinates. The local coordinates are relative to the current world-space transform.

### `worldtolocal_quat x y z w`

Retrieve the local quaternion from passed in world-space quaternion

Retrieve the local quaternion from passed in world quaternion. The returned quaternion is the product of to the current inverse world-space quaternion and the world quaternion.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### anchor `(float, size 3, get/set)`

*Anchor*

Adjust the node anchor (pivot) position

Adjust the node anchor (pivot) position (default = 0 0 0). This is the position around which the node will rotate.

### anim `(symbol, get/set)`

*Anim*

Parent anim_node name

TEXT_HERE

### animmode `(symbol, get/set)`

*Anim Mode*

Set both `turnmode` and `movemode`

Set both `turnmode` and `movemode` attributes (default = parent).

Values:
- `local` — transform relative to local axis
- `parent` — transform relative to parent axis
- `world` — transform relative to world axis

### automatic `(int, get/set)`

*Automatic*

Enable automatic updates from draw context

Enable automatic updates from draw context (default = 1).

### direction `(float, size 3, get/set)`

*Direction*

Orientation (by direction)

One way to set the orientation. The node will orient so that it's local Z axis will align with the axis provided. (default = 0 0 1)

### inherit_position `(int, get/set)`

*Inherit Position*

Inherit position flag

Enable inheriting of position values from the parent node (default = 1).

### inherit_rotate `(int, get/set)`

*Inherit Rotate*

Inherit rotation flag

Enable inheriting of rotation values from the parent node (default = 1).

### inherit_scale `(int, get/set)`

*Inherit Scale*

Inherit scale flag

Enable inheriting of scale values from the parent node (default = 1).

### invtransform `(float, size 16, get)`

*Inverse Transform*

Retrieve the inverse world transform

### locklook `(int, get/set)`

*Lock Look*

Force node to remain pointed at `lookat` value

Force the node to remain pointed at the `lookat` value, ignoring orientation messages and attributes (default = 0).

### lockplane `(int, get/set)`

*Lock Plane*

Zero out translations in specified plane

Cause translation values of the specified plane to be set to zero for `move` message (default = 0).

Values:
- `none` — TEXT_HERE
- `x-plane` — TEXT_HERE
- `y-plane` — TEXT_HERE
- `z-plane` — TEXT_HERE

### lookat `(float, size 3, get/set)`

*Lookat*

Orientation (point-at)

One way to set the orientation. The node will orient so that it's local Z points to the 3D position provided. (default = 0 0 0)

### movemode `(symbol, get/set)`

*Move Mode*

Determines which space the `move` message will affect the position of this node.

Determines which space the `move` message will affect the position of this node (default = parent).

Values:
- `local` — move relative to local axis
- `parent` — Move relative to parent axis
- `world` — Move relative to world axis

### name `(symbol, get/set)`

*Name*

Instance name

The instance name. Ob3ds can set their `anim` attribute to this value to bind to this node.

### parentpos `(float, size 3, get/set)`

*Parent Pos*

Set by the node named by the anim attribute.

Set by the node named by the anim attribute. Specifies a position in 3D space that will be concatenated with the local position to derive the world position. (default = 0 0 0)

### parentquat `(float, size 4, get/set)`

*Parent Quat*

Set by the node named by the anim attribute.

Set by the node named by the anim attribute. Specifies a quaternion orientation that will be concatenated with the local orientation to derive the world orientation. (default = 0 0 0 1)

### parentrot `(float, size 4, get/set)`

*Parent Rot*

Set by the node named by the anim attribute.

Set by the node named by the anim attribute. Specifies an angle-axis orientation that will be concatenated with the local orientation to derive the world orientation. (default = 0 0 0 1)

### parentscale `(float, size 3, get/set)`

*Parent Scale*

Set by the node named by the anim attribute.

Set by the node named by the anim attribute. Specifies a scale value that will be concatenated with the local scale to derive the world scale. (default = 1 1 1)

### position `(float, size 3, get/set)`

*Position*

Position

Specifies a position in 3D space. This position is relative to the position provided by the parent node. (default = 0 0 0)

### quat `(float, size 4, get/set)`

*Quat*

Quaternion orientation

Specifies a quaternion orientation in 3D space. This orientation is relative to the orientation provided by the parent node. (default = 0 0 0 1)

### rotate `(float, size 4, get/set)`

*Rotate*

Angle-axis orientation

Specifies an angle-axis orientation in 3D space. This orientation is relative to the orientation provided by the parent node. (default = 0 0 0 1)

### rotate_order `(symbol, get/set)`

*Rotate Order*

Set the axis order of `rotatexyz`

Set the order rotations are applied for the `rotatexyz` attribute (default = auto). E.G. if set to `xyz`, the object is first rotated around its X axis, then Y, and finally Z. The default of `auto` implements `yzx` ordering. To replicate Max 5, use `zyx`. If an ob3d is bound, this will override the `rotate_order` inherited from its `jit.gl.render` context.

Values:
- `auto` — TEXT_HERE
- `xyz` — TEXT_HERE
- `xzy` — TEXT_HERE
- `yxz` — TEXT_HERE
- `yzx` — TEXT_HERE
- `zxy` — TEXT_HERE
- `zyx` — TEXT_HERE

### rotatexyz `(float, size 3, get/set)`

*Rotate XYZ*

Euler orientation

Specifies an Euler orientation in 3D space. This orientation is relative to the orientation provided by the parent node. (default = 0 0 0)

### scale `(float, size 3, get/set)`

*Scale*

Local scaling factor

The local 3D scaling factor in the form x y z (default = 1. 1. 1.)

### scalemode `(symbol, get/set)`

*Scale Mode*

Determines which axes inherited `parentscale` is applied along

Determines which axes the inherited `parentscale` is applied along when `inherit_scale` is enabled (default = local). Has no effect when `inherit_scale` is disabled or when this node has no parent.

Values:
- `local` — Inherited scale applied along this node's local (rotated) axes
- `parent` — Inherited scale applied along the parent's axes

### transform `(float, size 16, get/set)`

*Transform*

Full local transform

Get and set the full local 4x4 matrix transformation.

### tripod `(int, get/set)`

*Tripod*

Tripod mode flag

Force the node to orient itself as if mounted on a tripod. Y-axis `turn` values are applied in world-space regardless of `turnmode` (default = 0).

### turnmode `(symbol, get/set)`

*Turn Mode*

Determines which space the `turn` message will affect the orientation of this node.

Determines which space the `turn` message will affect the orientation of this node (default = parent).

Values:
- `local` — Rotate relative to local axis
- `parent` — Rotate relative to parent axis
- `world` — Rotate relative to world axis

### worlddir `(float, size 3, get)`

*World Dir*

Worldspace direction vector

Retrieve the worldspace direction vector.

### worldpos `(float, size 3, get)`

*World Pos*

A position in 3D space that is derived from the local position and parent position.

A position in 3D space that is derived from the local position and parent position. (default = 0 0 0)

### worldquat `(float, size 4, get)`

*World Quat*

An orientation in 3D space that is derived from the local orientation and the parent orientation.

An orientation in 3D space that is derived from the local orientation and the parent orientation. (default = 0 0 0 1)

### worldrot `(float, size 4, get)`

*World Rot*

An orientation in 3D space that is derived from the local orientation and the parent orientation.

An orientation in 3D space that is derived from the local orientation and the parent orientation. (default = 0 0 0 1)

### worldscale `(float, size 3, get)`

*World Scale*

A scaling value in 3D space that is derived from the local scale and the parent scale.

A scaling value in 3D space that is derived from the local scale and the parent scale. (default = 1 1 1)

### worldtransform `(float, size 16, get)`

*World Transform*

The full world transformation

TEXT_HERE

## See Also

- [jit.anim.drive](jit.anim.drive.md)
- [jit.anim.path](jit.anim.path.md)
- [jit.gl.camera](jit.gl.camera.md)
