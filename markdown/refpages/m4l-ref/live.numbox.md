# live.numbox

**Module:** m4l · **Category:** Live UI Objects

> Display and output a number

The `live.numbox` object is a number box used to display, input, and output numbers.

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

Store, display, and send a number

The number received in the inlet is stored and displayed by the `live.numbox` object and sent out the outlet.

### `float input`

Store, display, and send a number

The number received in the inlet is stored and displayed by the `live.numbox` object and sent out the outlet.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.numbox` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restores and outputs the initial value

Restores and outputs the initial value.

### `(mouse)`

Click and drag to change number values

Click and drag the `live.numbox` display to change the value. Hold down the Shift key for more precise mouse control. If the `live.numbox` object is set to store an initial value (set by checking the Initial Enable option in the object's Inspector), double-clicking in the triangle region will restore that value.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.numbox`, and the current value is sent out the outlet.

### `set set-input`

Sets the current value without causing any output

Sets the current value without causing any output.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When the `active` attribute is set to 0, the mouse action does not cause output, and the inactive colors are used.

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color (Active)*

Background color (active)

Sets the background color off displayed when the `active` attribute is set to 1.

### activeslidercolor `(float, size 4, get/set)`

*Slider Color*

Slider color

Sets the slider color displayed when the `active` attribute is set to 1.

### activetricolor `(float, size 4, get/set)`

*Triangle Color Default (Active)*

Triangle Color Default (Active)

Sets the triangle color displayed when the actual value is equal to the `initial` value.

### activetricolor2 `(float, size 4, get/set)`

*Triangle Color (Active)*

Triangle color (active)

Sets the triangle color displayed when the actual value is different from the `initial` value and the `active` attribute is set to 1.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Appearance

Select different display modes: `mode 0` (default): Standard display `mode 1`: Triangle display `mode 2`: Slider display `mode 3`: Bipolar display `mode 4`: LCD display

Default: `0`

Values:
- `Default` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Slider` — TEXT_HERE
- `Bipolar` — TEXT_HERE
- `LCD` — TEXT_HERE

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the display color for the `live.numbox` object's border in RGBA format.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the border color in RGBA format to be used when the `live.numbox` has the focus.

### inactivelcdcolor `(float, size 4, get/set)`

*LCD Color (Inactive)*

Text color (Inactive)

Sets the display color for the `live.numbox` object's text in RGBA format when the active attribute is set to 0.

### lcdbgcolor `(float, size 4, get/set)`

*LCD Background Color*

LCD Background color

Sets the background color in RGBA format when the appearance attribute is set to 'LCD'.

### lcdcolor `(float, size 4, get/set)`

*LCD Color*

LCD Text color

Sets the display color for the `live.numbox` object's text when the appearance attribute is set to 'LCD'.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### textcolor `(float, size 4, get/set)`

*Text Color (Active)*

Text color (Active)

Sets the display color for the `live.numbox` object's text in RGBA format when the active attribute is set to 1.

### tricolor `(float, size 4, get/set)`

*Triangle Color Default (Inactive)*

Triangle Color Default (Inactive)

Sets the triangle color displayed when the actual value is different from the `initial` value and the `active` attribute is set to 0.

### tricolor2 `(float, size 4, get/set)`

*Triangle Color (Inactive)*

Triangle color (Inactive)

Sets the triangle color displayed when the actual value is different from the `initial` value and the `active` attribute is set to 0.

## See Also

- [live.dial](live.dial.md)
- [live.slider](live.slider.md)
- [number](number.md)
- [flonum](flonum.md)
