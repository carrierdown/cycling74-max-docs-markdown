# jit.gl.picker

**Module:** jit · **Category:** Jitter OpenGL

> Mouse picking in an opengl context

The `jit.gl.picker` object responds to mouse interaction in the destination by reporting the `name` of jit.gl (OB3D) objects intersecting with the mouse. If an intersection occurs object outputs the message `mouse` followed by the intersecting object name, followed by a 0 or 1 representing the left mouse button state. If a previously intersecting object is no longer intersecting, a `mouseout` message is output followed by the object name and mouse button state.

This OB3D object optionally takes one argument: the name of a [drawing context](jitter/graphics_processing.md#graphics-contexts). This is a named instance of a `jit.world`, or `jit.pworld` object, or a `jit.gl.node` sub-context. This value may also be set via the OB3D `drawto` attribute. If no argument is present, the object is implicitly added to the first valid drawing context or sub-context found in the current patch or by searching up the patcher hierarchy.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: mouse picker messages
- **1**: dumpout

## Messages

### `touch screen-x screen-y`

Detect and report object intersections from screen coordinate args

Detect and report object intersections from screen coordinate args. If an intersection is detected, the dump outlet outputs the object name.

### `touch_ray x-from y-from z-from x-to y-to z-to`

Detect and report object intersections from ray coordinate args

Detect and report object intersections from ray coordinate args. The first 3 args set the ray start position, and the last 3 set the ray end. If an intersection is detected, the dump outlet outputs the object name.

## Jitter Messages

### `draw`

### `drawimmediate`

### `drawraw`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### filters `(symbol, size 10, get/set)`

*Filters*

List of filterclass names to control picking

Specify a list of `filterclass` names that can be picked (default = all). Possible values include `all` and `default`. Additional values include any user-specified `filterclass` names (maximum allowed = 10).

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Unused

TEXT_HERE

### hover `(int, get/set)`

*Hover*

Enable mouse hovering

Enable mouse hovering (default = 1)

### ui_priority `(int, get/set)`

*UI Priority*

UI priority value

UI priority value (default = -1000). When multiple UI objects are listening to the same window, ui_priority determines the order objects receive input. Lower values test first.

## See Also

- [jit.phys.picker](jit.phys.picker.md)
- [jit.gl.handle](jit.gl.handle.md)
