# dial

**Module:** max · **Category:** U/I

> Output numbers using an onscreen dial

Outputs numbers according to its degree of rotation. `dial` can be set with a certain range, offset, multiplier, as well as numerous visual settings.

**Tags:** Max, U/I

## Inlets

- **0**: Dial Displays Value Received

## Outlets

- **0**: Outputs Value Received or Entered

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current value

Sends out the number currently stored in `dial`.

### `int input`

Display and cause output

The number received in the inlet is displayed graphically by `dial`, and is passed out its outlet. Optionally, `dial` can multiply the number by some amount and add an offset to it before sending it out the outlet. The `dial` will also send out numbers in response to clicking or dragging on it directly with the mouse.

### `float input`

Display and cause output

Converted to `int`.

### `(mouse)`

Adjust the current value

The `dial` object will send out numbers in response to clicking or dragging on it directly with the mouse.

### `resize input`

Change the display size

The word `resize`, followed by a number, changes the size of the `dial` dial object in pixels.

### `set input`

Display and store value, but do not output

The word `set`, followed by a number, changes the displayed value of the `dial`, without triggering output.

### `setminmax min-max-values`

Set the minimum and maximum values

The word `setminmax`, followed by two numbers, sets the low and high range values for the `dial` object. If the number list consists of floating point values, the *floatoutput* attribute will automatically be set.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `dial` object in RGBA format.

### clip `(int, get/set)`

*Clip Dial Values*

Value clipping flag

Causes the `dial` object's vertical mouse tracking to operate with or without clipping within the specified output range. Clipping is enabled with a non-zero (the default) or disabled with a zero.

Default: `1`

### degrees `(int, get/set)`

*Degrees Used in Circle*

Degrees of rotation

Sets the limits of `dial` object's rotation.

Default: `270`

### fgcolor `(atom, get/set)`

TEXT_HERE

### floatoutput `(atom_long, get/set)`

*Float Output*

Floating-point flag

Toggles floating-point output from the `dial` object. The default is 0 (off).

Default: `0`

### inputrangemode `(int, get/set)`

*Use Output Range for Input*

Use Output Range for Input

TEXT_HERE

Default: `0`

### min `(float, get/set)`

*Minimum Value*

Minimum value offset

Sets an offset value that will be added to the `dial` object's value before it is sent out the outlet. The default is 0.

Default: `0.`

### mode `(int, get/set)`

*Drawing Style*

Drawing Style

TEXT_HERE

Default: `0`

Values:
- `Arc` — TEXT_HERE
- `Indicator` — TEXT_HERE
- `Pie Slice` — TEXT_HERE
- `Classic` — TEXT_HERE
- `Needle` — TEXT_HERE
- `Live` — TEXT_HERE
- `Pan` — TEXT_HERE

### mult `(float, get/set)`

*Step Multiplier*

Value multiplier

Sets a multiplier value for the `dial` object. The object's value will be multiplied by this number before it is sent out the outlet. The multiplication happens before the addition of the offset value.

Default: `1.`

### needlecolor `(float, size 4, get/set)`

*Indicator Color*

Indicator Color

Sets the indicator color of the dial in RGBA format.

### outlinecolor `(float, size 4, get/set)`

*Outline Color*

Outline color

Sets the outline color of the dial in RGBA format.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### size `(float, get/set)`

*Number of Steps / Range*

Value range

Sets the range of the `dial` object. The default value is 128. When `floatoutput` is set to 0, any specified `size` less than 2 will be set to `2`. When `floatoutput` is set to 1, any specified `size` less than 1 will be set to `1`.

Default: `128.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### thickness `(float, get/set)`

*Circle Width (Percent)*

Circle Width (Percent)

Sets the thickness of the `dial` object.

Default: `50.`

### vtracking `(int, get/set)`

*Mouse Tracking*

d Mouse tracking mode

Selects the mouse tracking mode. `circular`: Causes the `dial` to use circular tracking. Moving the mouse clockwise in a circular arc relative to the control's center increases the control’s value, and moving it counterclockwise decreases its value. `vertical`: (the default) Causes the `dial` to use vertical tracking. Moving the mouse up increases the object’s value, and moving it down decreases the value.

Default: `1`

Values:
- `Circular` — TEXT_HERE
- `Vertical` — TEXT_HERE

## See Also

- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
- [slider](slider.md)
