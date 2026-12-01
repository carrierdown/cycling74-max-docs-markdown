# live.slider

**Module:** m4l · **Category:** Live UI Objects

> Output numbers by moving a slider onscreen

`live.slider` is a user interface object that resembles a sliding potentiometer.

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

Store, display, and output a number

The number received in the inlet is stored and displayed by the `live.slider` object and sent out the outlet.

### `float input`

Store, display, and output a number

The number received in the inlet is stored and displayed by the `live.slider` object and sent out the outlet.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.slider` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restore and output the initial value.

### `(mouse)`

Click and drag in the slider to change the value.

Click and drag in the slider to change the value. Hold down the Shift key for more precise mouse control.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.slider`, and the current value is sent out the outlet.

### `set set-input`

Set and display the current value without triggering output

Sets and displays the current value without triggering any output.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When the `active` attribute is set to 0, the mouse action does not cause output and the inactive colors are used.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the border color in RGBA format to be used when the `live.slider` has the focus.

### modulationcolor `(float, size 4, get/set)`

*Modulation Color*

Modulation color

Sets the modulation color of the `live.slider` object in RGBA format.

### orientation `(int, get/set)`

*Orientation*

Orientation

Defines the orientation of the `live.slider` object.

Default: `0`

Values:
- `Vertical` — Vertical
- `Horizontal` — Horizontal

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### relative `(int, get/set)`

*Mousing Mode*

Mousing Mode

Sets the way that the `live.slider` object responds to mouse clicks.

Default: `0`

Values:
- `Absolute` — Absolute
- `Relative` — Relative

### showname `(int, get/set)`

*Display Parameter Name*

Display parameter name enable

The word `showname`, followed by the number 1 or 0, shows or hides the parameter name.

Default: `1`

### shownumber `(int, get/set)`

*Display Parameter Value*

Display parameter value enable

The word `shownumber`, followed by the number 1 or 0, shows or hides the parameter value.

Default: `1`

### slidercolor `(float, size 4, get/set)`

*Slider Background color*

Slider background color

Sets the slider color of the `live.slider` objectin RGBA format.

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the display color for the `live.slider` object's text in RGBA format.

### tribordercolor `(float, size 4, get/set)`

*Triangle Border Color (No Focus)*

Triangle border color (no focus)

Sets the triangle border color in RGBA format. This is only used when the `live.slider` object does not have the focus.

### tricolor `(float, size 4, get/set)`

*Triangle Color (No Focus)*

Triangle color (no focus)

Sets the triangle color in RGBA format. This is only used when the `live.slider` object does not have the focus.

### trioncolor `(float, size 4, get/set)`

*Triangle Color (Focus)*

Triangle color (focus)

Sets the triangle color in RGBA format. This is only used when the `live.slider` object does have the focus.

## See Also

- [live.numbox](live.numbox.md)
- [live.dial](live.dial.md)
- [live.slider](live.slider.md)
