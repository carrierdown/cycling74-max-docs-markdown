# live.dial

**Module:** m4l · **Category:** Live UI Objects

> Output numbers by moving a dial onscreen

`live.dial` works like a circular slider that outputs numbers according to its degree of rotation.

**Tags:** Live, Live UI Objects

## Inlets

- **0** (int/float): Parameter Value (0.00-127.00)

## Outlets

- **0** (int/float): Parameter Value (0.00-127.00)
- **1** (int/float): Parameter Raw Value (0.-1.)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send the current value out the outlet

Sends the current value out the outlet.

### `int input`

Store, display, and output a value

The number received in the inlet is stored and displayed by the `live.dial` object and sent out the outlet.

### `float input`

Store, display, and output a value

The number received in the inlet is stored and displayed in the `live.dial` and sent out the outlet.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.dial` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restores and outputs the initial value.

### `(mouse)`

Click and drag to change the dial value.

Click and drag in the dial to change the value. Hold down the Shift key for more precise mouse control.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.dial`, and the current value is sent out the outlet.

### `set set-input`

Set a value without causing output

Sets the current value without causing any output.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When the `active` attribute is set to 0, the mouse action does not cause output and the inactive colors are used.

Default: `1`

### activedialcolor `(float, size 4, get/set)`

*Dial Color (Active)*

Dial color (active)

Sets the dial color in RGBA format to be used when the `active` attribute is set to 1.

### activefgdialcolor `(float, size 4, get/set)`

*Foreground Dial Color (Active)*

Foreground dial color (active)

Sets the foreground dial color in RGBA format to be used when the `active` attribute is set to 1.

### activeneedlecolor `(float, size 4, get/set)`

*Needle Color (Active)*

Needle color (active)

Sets the needle color in RGBA format to be used when the `active` attribute is set to 1.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Display style

The word `appearance` followed by a number, sets the display style for the `live.dial` object.

Default: `0`

Values:
- `Vertical` — Vertical dial display
- `Tiny` — Tiny dial display
- `Panel` — Panel dial display
- `Large` — Large dial display
- `Free` — TEXT_HERE

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the display color for the `live.dial` object's border in RGBA format.

### dialcolor `(float, size 4, get/set)`

*Dial Color (Inactive)*

Dial color (inactive)

Sets the dial color in RGBA format displayed when the `active` attribute is set to 0.

### fgdialcolor `(float, size 4, get/set)`

*Foreground Dial Color (Inactive)*

Foreground dial color (inactive)

Sets the foreground dial color in RGBA format displayed when the `active` attribute is set to 0.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the display color for the focused `live.dial` object's border in RGBA format.

### needlecolor `(float, size 4, get/set)`

*Needle Color (Inactive)*

Needle color (inactive)

Sets the needle color in RGBA format. This is only used when the `active` attribute is set to 0.

### needlemode `(int, get/set)`

*Needle Drawing Mode*

Needle Drawing Mode

TEXT_HERE

Default: `0`

Values:
- `Automatic` — TEXT_HERE
- `Unipolar` — TEXT_HERE
- `Bipolar` — TEXT_HERE

### panelcolor `(float, size 4, get/set)`

*Panel Color*

Panel color

Sets the panel color in RGBA format. This is only used when the `appearance` attribute is set to `panel` mode.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### showname `(int, get/set)`

*Display Parameter Name*

Display parameter name

Toggles the display of the parameter name. The default is 1 (displayed).

Default: `1`

### shownumber `(int, get/set)`

*Display Parameter Value*

Display parameter value

Toggles the display of the parameter value. The default is 1 (displayed).

Default: `1`

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the display color for the `live.dial` object's text in RGBA format.

### triangle `(int, get/set)`

*Display Triangle*

Display triangle

Toggles the display of a triangle in the dial display. When the `triangle` attribute is set to 1 and the triangle is displayed, clicking on it will restore the dial's initial value.

Default: `0`

### tribordercolor `(atom, get/set)`

TEXT_HERE

### tricolor `(float, size 4, get/set)`

*Triangle Color Default*

Triangle color default

Sets the display color for the `live.dial` object's triangle in RGBA format when the dial is in the default position.

## See Also

- [live.numbox](live.numbox.md)
- [live.slider](live.slider.md)
- [dial](dial.md)
