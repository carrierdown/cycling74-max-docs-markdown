# jit.anim.drive

**Module:** jit · **Category:** Jitter Animation

> Animate a 3D transform

Animates relative transforms over time with easing. The `jit.anim.drive` object works in conjunction with `jit.anim.node` and OpenGL objects to perform this function. Double clicking the object will open a ui mapping dictionary, allowing certain user interface actions to be mapped to animation messages.

UI mapping of key and mouse input is facilitated by editing the ui-map dictionary. Key input is mapped to alpha-numeric keys and arrow keys (using up, down, left and right instead of the key symbol). Mouse mapping looks for the following dictionary entries: Horizontal: mouse_horizontal, mouse_h, mouse_x Horizontal with button down: mouse_down_horizontal, mouse_down_h, mouse_down_x Vertical: mouse_vertical, mouse_v, mouse_y Vertical with button down: mouse_down_vertical, mouse_down_v, mouse_down_y UI input can be mapped to `move`, `turn` and `grow` messages.

**Tags:** Jitter

## Inlets

- **0**: messages in

## Outlets

- **0**: messages to anim.node objects
- **1**: dumpout

## Messages

### `bang`

Output messages if animating

Causes the animation messages to be output, if currently animating.

### `anim_reset`

Disable all animations

TEXT_HERE

### `(mouse)`

Mouse events

TEXT_HERE

### `dictionary name`

Dictionary input to set the ui mapping

The incoming dictionary is cloned and used to set the ui mapping.

### `grow x y z`

Scale along axis

Scale the attached object along each axis by the amount provided. The axis arguments are multiplied by `speed`.

### `move x y z`

Move along axis

Move the attached object along the axis provided, relative to the space indicated by the objects's `movemode` attribute. The axis arguments are multiplied by `speed`.

### `moveto x y z duration`

Move to a position over a specified time

Move the attached object to the specified position over the specified length of time (in seconds). Easing in and out is applied to the movement based on the `easefunc` attribute.

### `rotateto x y z w duration`

Rotate over a specified time

Rotate the attached object to the specified quaternion orientation over the specified length of time (in seconds). Easing in and out is applied to the rotation based on the `easefunc` attribute.

### `scaleto x y z duration`

Scale over a specified time

Scale the attached object to the specified scale value over the specified length of time (in seconds). Easing in and out is applied to the scaling based on the `easefunc` attribute.

### `springto x y z`

Move to a position using mass-spring simulation

Move the attached object to the specified position using a mass-spring simulation.

### `turn x y z`

Rotate along axis

Rotate the attached object along each axis by the amount provided. The axis arguments are multiplied by `speed`.

### `ui_dict`

See the `dictionary` listing

TEXT_HERE

### `ui_key key`

Send the specified key

Send the specified key. If the key is in the ui mapping dictionary, the corresponding animation will be enabled.

### `ui_keyup key`

Send the specified keyup

Send the specified keyup. If the key is in the ui mapping dictionary, the corresponding animation will be disabled.

### `ui_mouse screen-x screen-y mouse-down`

Send the mouse event

Send the mouse event. If the event is in the ui mapping dictionary, the corresponding animation will be enabled.

### `update_drive`

See the `bang` listing

TEXT_HERE

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### active `(int, get)`

*Active*

Currently animating

Indicates if the object is currently animating.

### automatic `(int, get/set)`

*Automatic*

Automatic updates

Enables automatic update messages (default = 1). Requires the `targetname` object to belong to a valid OpenGL context.

### drawto `(symbol, get/set)`

*Drawto*

Assign to named drawing context.

Assign to the named drawing context, allowing for updates to be received automatically.

### ease `(float, get/set)`

*Ease*

Ease time

Set both `easein` and `easeout` attributes (default = 1.).

### easefunc `(symbol, get/set)`

*Easing Function*

Easing mode

Determines how the easing is applied (default = linear).

Values:
- `linear` — TEXT_HERE
- `quadratic` — TEXT_HERE
- `cubic` — TEXT_HERE

### easein `(float, get/set)`

*Ease In*

Ease-in time

Determines how long it will take (in seconds) for a specific animation message to go from it's current value to the new value (default = 1.). This attribute only affects the `move`, `turn` and `grow` animations.

### easeout `(float, get/set)`

*Ease Out*

Ease-out time

Determines how long it will take (in seconds) for a specific animation message to go from it's current value to 0 (default = 1.). This attribute only affects the `move`, `turn` and `grow` animations.

### evalreport `(int, get/set)`

*Eval Report*

Enable/disable evaluation parameter reporting

Enable/disable the evaluation parameter reporting out the dumpout (default = 0). The report is a 3 element list where each element represents the current evaluation parameters for the `moveto`, `rotateto`, and `scaleto` messages, in that order.

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Lock animation to a fixed rate

Locks the delta time value used when animating, in seconds (default = 0). When non-zero, updates are calculated using this value, rather than the actual time between frames. Useful for non realtime frame capture. If non-zero will override that of the bound `jit.world` `fixed_delta` value.

### name `(symbol, get/set)`

*Name*

Instance name

Specifies the name of the instance (default = UID).

### position `(float, size 3, get/set)`

*Position*

Current position

The current stored position in 3D space. This attribute is used for the `moveto` and `springto` messages (default = 0 0 0).

### quat `(float, size 4, get/set)`

*Quat*

Current orientation

The current orientation in 3D space, stored as a quaternion value. This attribute is used for the `rotateto` message (default = 0 0 0 1).

### scale `(float, size 3, get/set)`

*Scale*

Current scale

The current stored scale in 3D space. This attribute is used for the `scaleto` message (default = 1 1 1).

### speed `(float, get/set)`

*Speed*

Animation speed

The speed of animations in units per second. (default = 30.)

### spring_damp `(float, get/set)`

*Spring Damping*

Spring dampening

The dampening amount applied to the spring equation used in the `springto` message (default = 0.1).

### spring_mass `(float, get/set)`

*Spring Mass*

Spring mass

The mass amount applied to the spring equation used in the `springto` message (default = 1.).

### spring_stiff `(float, get/set)`

*Spring Stiffness*

Spring stiffness

The stiffness amount applied to the spring equation used in the `springto` message (default = 0.2).

### spring_thresh `(float, get/set)`

*Spring Threshold*

Spring simulation threshold

The threshold value to determine when the spring simulation is no longer active. Used in the `springto` message (default = 0.0001).

### ui_dict_layout `(symbol, get/set)`

*Default Keyboard Layout*

Sets the keyboard layout for the default ui mapping dict

Sets the keyboard layout for the default ui mapping dict when `ui_listen` is enabled. The value is stored in the application preferences and will affect all future instantiations of jit.anim.drive. To override the default ui mapping see the `ui_map` and `ui_map_clone` attributes.

Values:
- `azerty` — TEXT_HERE
- `qwerty` — TEXT_HERE
- `qwertz` — TEXT_HERE
- `qzerty` — TEXT_HERE
- `azerty_v2` — Includes a keyboard turn around the Z axis
- `qwerty_v2` — Includes a keyboard turn around the Z axis

### targetname `(symbol, get/set)`

*Target Name*

Name of target object

The name of the target object that should be either an OpenGL object, or a `jit.anim.node` object.

### ui_listen `(int, get/set)`

*UI Listen*

Enable UI message receiving

Cause UI mouse and keyboard messages to be received from context window (default = 0). Requires the `targetname` object to belong to a valid OpenGL context.

### ui_map `(symbol, get/set)`

*UI Map*

Dictionary to clone for UI map

The name of a registered dictionary to clone as the UI mapping dictionary. As of Max 9.0.5 this attribute functions exactly the same as `ui_map_clone`.

### ui_map_clone `(symbol, get/set)`

*UI Map Clone*

Dictionary to clone for UI map

The name of a registered dictionary to clone as the UI mapping dictionary. See the anim.drive.ui.dict example patch for a demonstration.

### ui_priority `(int, get/set)`

*UI Priority*

UI priority value

UI priority value (default = 900). When multiple UI objects are listening to the same window, ui_priority determines the order objects receive input. Lower values test first.

## See Also

- [jit.anim.node](jit.anim.node.md)
- [jit.anim.path](jit.anim.path.md)
- [jit.gl.camera](jit.gl.camera.md)
