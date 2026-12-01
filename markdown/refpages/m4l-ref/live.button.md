# live.button

**Module:** m4l · **Category:** Live UI Objects

> Flash on any message, send a `bang`

`live.button` is used to trigger other messages and processes.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Messages in

## Outlets

- **0**: Bang for Transition From 0 to 1

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Performs the same function as `anything`.

### `int input`

Performs the same function as `anything`.

### `float input`

Performs the same function as `anything`.

### `anything input`

Flash the button and send a `bang` message

When any message is received in the inlet, the button flashes briefly and a `bang` is sent out the outlet.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.button` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `(mouse)`

Click to flash the button and send a `bang` message

Clicking on the `live.button` object will cause it to flash briefly and send a `bang` message out the outlet.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When `active` is set to 0, mouse action does not cause output and the inactive colors are used.

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color Off (Active)*

Background color off (active)

When the `active` attribute is set to 1, this attribute sets the background color displayed when the button is off in RGBA format.

### activebgoncolor `(float, size 4, get/set)`

*Background Color On (Active)*

Background color on (active)

When the `active` attribute is set to 1, this attribute sets the background color displayed when the button is on in RGBA format.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### bgcolor `(float, size 4, get/set)`

*Background Color Off (Inactive)*

Background color off (inactive)

When the `active` attribute is set to 0, this attribute sets the background color displayed when the button is off in RGBA format.

### bgoncolor `(float, size 4, get/set)`

*Background Color On (Inactive)*

Background color on (inactive)

When the `active` attribute is set to 0, this attribute sets the background color displayed when the button is on in RGBA format.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink time

Sets the blink time in milliseconds.

Default: `100`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the border color of `live.button` object in RGBA format. Note that this color is only used in the `assignment` mode within Live.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the display color for the focused `live.button` object's border in RGBA format. Note that this color is only used in `assignment` mode within Live.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### transition `(int, get/set)`

*Bang when Transition from*

Bang on value transition

The parameter automation of `live.button` stores 0 and 1 values. The `transition` attribute specifies when a `bang` message will be sent to the outlet. `0 Zero->One`: output a `bang` when the parameter value changes from 0. to 1. `1 One->Zero`: output a `bang` when the parameter value changes from 1. to 0. `2 Both`: output a `bang` when the parameter value changes from 0. to 1. and when it changes from 1. to 0.

Default: `0`

Values:
- `Zero->One` — Output a `bang` on 0. to 1. transitions
- `One->Zero` — Output a `bang` on 1. to 0. transitions
- `Both` — Output a `bang` on 0. to 1. and 1. to 0. transitions

## See Also

- [button](button.md)
- [trigger](trigger.md)
