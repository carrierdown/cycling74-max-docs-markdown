# live.toggle

**Module:** m4l · **Category:** Live UI Objects

> Switch between off and on (0/1)

`live.toggle` sends a 0 as output when it is turned off and a 1 as output when it is turned on (when giving input, a non-zero number will turn it on, a `0` will turn it off, and a `bang` will alternate the state of the toggle).

**Tags:** Live, Live UI Objects

## Inlets

- **0**: int Sets Toggle, bang Reverses It

## Outlets

- **0** (int): Output 1 or 0 When Toggle Is Set

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Alternate toggle state

Switches `live.toggle` on if it is off; switches it off if it is on.

### `int input`

Switch toggle and pass through number

The number is sent out the outlet. If the number is not 0, `live.toggle` displays an X, showing it is on. If it is `0`, `live.toggle` is blank, showing it is off.

### `float input`

Converted to `int`. See `int` listing.

TEXT_HERE

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.toggle` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restores and outputs the initial value.

### `(mouse)`

Switch toggle state

A mouse click on `live.toggle` switches the object on if it is off and off if it is on.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `set set-input`

Switch toggle state without output

Switches the `live.toggle` on or off without sending anything out the outlet. The word `set`, followed by any non-zero number, sets toggle to on; `set 0` sets it to off.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When `active` is set to 0, mouse action does not cause output and the inactive colors are used.

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color Off (Active)*

Background Color Off (Active)

Sets the background color when off and `active` is set to 1.

### activebgoncolor `(float, size 4, get/set)`

*Background Color On (Active)*

Background Color On (Active)

Sets the background color when on and `active` is set to 1.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Display Style

Defines the display style.

Default: `0`

Values:
- `Default` — TEXT_HERE
- `LCD` — TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color Off (Inactive)*

Background Color Off (Inactive)

Sets the background color when off and `active` is set to 0.

### bgoncolor `(float, size 4, get/set)`

*Background Color On (Inactive)*

Background Color On (Inactive)

Sets the background color when on and `active` is set to 0.

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border Color

Sets the border color in RGBA format.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border Color (Focus)

Sets the border color for focused `live.toggle` object in RGBA format.

### inactivelcdcolor `(float, size 4, get/set)`

*LCD Color (Inactive)*

LCD Color (Inactive)

Sets the border and background color when the `appearance` attribute is set to 1:LCD, and the `active` attribute is set to 0.

### lcdcolor `(float, size 4, get/set)`

*LCD Color*

LCD Color

Sets the border and background color when the `appearance` attribute is set to 1:LCD, and the `active` attribute is set to 1.

### outputmode `(int, get/set)`

*Output Mode*

Output Mode

Sets the output mode.

Default: `0`

Values:
- `Mouse down` — TEXT_HERE
- `Mouse up` — TEXT_HERE

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### rounded `(float, get/set)`

*Round-ness of Box Corners*

Round-ness of Box Corners

Set the roundness of the border

## See Also

- [led](led.md)
- [live.tab](live.tab.md)
- [matrixctrl](matrixctrl.md)
- [pictctrl](pictctrl.md)
- [radiogroup](radiogroup.md)
- [live.text](live.text.md)
- [togedge](togedge.md)
- [toggle](toggle.md)
- [ubutton](ubutton.md)
