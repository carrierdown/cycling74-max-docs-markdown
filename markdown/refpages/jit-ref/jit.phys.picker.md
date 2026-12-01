# jit.phys.picker

**Module:** jit · **Category:** Jitter Physics

> Constraint picking in a physics world

The `jit.phys.picker` object responds to mouse clicks and drags in the destination by creating a constraint on `jit.phys.body` objects intersecting with the mouse. Multi-touch picking is facilitated by the `touch` message.

When an intersection occurs, the `jit.phys.body` name and current mouse-state is sent out the leftmost outlet. If `dynamics` is enabled, a point-to-point constraint is created on the picked body that persists until the mouse button is released. When dragging a rigid-body with dynamics enabled, holding down the option key will move the object towards and away from the camera. If the option key is held and the mouse is released, the constraint will persist, allowing the mouse to be repositioned on the rigid-body.

**Tags:** TEXT_HERE

## Inlets

- **0**: messages in

## Outlets

- **0**: mouse picker messages
- **1**: dumpout

## Messages

### `touch index down screen-x screen-y`

Create or update a multi-touch picking point.

Update the multi-touch point at `index` (or create if doesn't exist). The constraint is enabled if `down` is 1, and the position is set from `screen-x` and `screen-y`.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### body `(symbol, get)`

*Body*

Intersecting body

The name of the `jit.phys.body` currently intersecting with the mouse.

### dynamics `(int, get/set)`

*Dynamics*

Dynamics enable flag

Enable/disable dynamic constraint picking intersecting bodies (default = 1).

### enable `(int, get/set)`

*Enable*

Enable picker in simulation

Enable the picker contraint and ray-testing in the physics simulation (default = 1).

### filterclass `(symbol, get/set)`

*Filter Class*

Name of this object's collision filter-class.

Set the name of this object's collision filter-class (default = default). Other objects most specify the `filterclass` name in their `filters` list to enable collisions with this object. Maximum allowed unique names is 10.

### filters `(symbol, size 10, get/set)`

*Filters*

List of filterclass names this object collides with

Specify a list of `filterclass` names to enable collisions with (default = all). Possible values include `all` and `default`. Additional values include any user-specified `filterclass` names (maximum allowed = 10).

### hover `(int, get/set)`

*Hover*

Hover enable flag

Enable/disable mouse hovering allowing for picking without the mouse button down (default = 0).

### local_position `(float, size 3, get)`

*Local Position*

The local constraint position

The local-space constraint position on the picked body (default = 0 0 0).

### output_positions `(int, get/set)`

*Output Positions*

Enable output of position values

Enable/disable the output of local and world position values when an object is selected(default = 0). When enabled the local position on the clicked object, and the world-space position of the constraint are output following the object name and mouse-state.

### pickmode `(symbol, get/set)`

*Pick Mode*

Constraint picking mode

Determines how the constraint is applied to the intersecting body (default = surface).

Values:
- `center` — The constraint is applied to the bodies center of mass
- `surface` — The constraint is applied to the intersecting surface point

### position `(float, size 3, get)`

*Position*

The constraint position

The current constraint picking position (default = 0 0 0).

### strength `(float, get/set)`

*Strength*

Constraint strength value

Set the constraint strength (default = 0.2). Determines what proportion of the joint error will be fixed each simulation step. Values between 0.1 and 0.8 are recommended.

### stretch `(float, get/set)`

*Stretch*

Constraint stretch value

Set the constraint stretch (default = 0.0). Setting to a positive value allows forces acting on rigid bodies to violate the constraint by an amount proportional to the stretch value.

### ui_priority `(int, get/set)`

*UI Priority*

UI priority value

UI priority value (default = -800). When multiple UI objects are listening to the same window, ui_priority determines the order objects receive input. Lower values test first.

### worldname `(symbol, get/set)`

*World Name*

Name of the context the constraint picker is bound to

The name of a `jit.phys.world` context this constraint picker is bound to.

## See Also

- [jit.phys.world](jit.phys.world.md)
- [jit.phys.body](jit.phys.body.md)
- [jit.gl.picker](jit.gl.picker.md)
