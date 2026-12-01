# slider

**Module:** max · **Category:** U/I

> Move a slider to output values

Resembles a sliding potentiometer, outputting numbers restricted to a specified range, offset by a specified number, and multiplied by a specified number.

**Tags:** Max, U/I

## Inlets

- **0**: Displays Value Received

## Outlets

- **0**: Outputs Value When Slider is Changed

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output current value

Sends out the number currently stored in the `slider`.

### `int input`

Set value, cause output

The number received in the inlet is displayed graphically by `slider`, and is passed out the outlet. Optionally, `slider` can multiply the number by some amount and add an offset to it, before sending it out the outlet.

### `float input`

Set value, cause output

Converted to `int`.

### `(mouse)`

Click and drag to change value

Clicking and dragging with the mouse causes will change the position of the slider and send a number value out the object's outlet.

### `set input`

Set value with no output

The word `set`, followed by a number, resets the value displayed by the `slider`, without triggering output.

### `setminmax values`

Set minimum and maximum values

The word `setminmax`, followed by two numbers, sets the low and high range values for the `slider` object. The *floatoutput* attribute will automatically be set.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the slider background color in RGBA format.

### bordercolor `(atom, get/set)`

Border color

Sets the slider border color in RGBA format.

### drawoffcolor `(int, get/set)`

*Draw Off Color*

Draw Off Color

When `drawoffcolor` is enabled, the `offcolor` will be used to draw the `slider` object's range over the background. When disabled, only the `bgcolor` will be used for the background.

Default: `0`

### elementcolor `(float, size 4, get/set)`

*Off Color*

Off Color

Sets the slider off color in RGBA format.

### floatoutput `(atom_long, get/set)`

*Float Output*

Floating point output

Toggles floating-point output from the `slider` object. The default is 0 (off).

Default: `0`

### inputrangemode `(int, get/set)`

*Use Output Range for Input*

Use Output Range for Input

TEXT_HERE

Default: `0`

### knobcolor `(float, size 4, get/set)`

*On Color*

Knob color

Sets the slider knob color in RGBA format. The `knobcolor` attribute is mapped to the `color` style color.

### knobshape `(int, get/set)`

*Knob Shape*

Knob Shape

Sets the shape of the slider knob.

Default: `0`

Values:
- `Indicator+` — TEXT_HERE
- `Less Rounded` — TEXT_HERE
- `Rounded` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Rectangle` — TEXT_HERE
- `Indicator` — TEXT_HERE
- `Narrow Rounded` — TEXT_HERE

### min `(float, get/set)`

*Output Minimum*

Offset

Sets value that will be added to the `slider` object's value before it is sent out the outlet.

Default: `0.`

### mult `(float, get/set)`

*Output Multiplier*

Specifies a multiplier value.

Multiplier

Default: `1.`

### orientation `(int, get/set)`

*Orientation*

Orientation

Sets the `slider` object to a horizontal or vertical data display. `Automatic`: (the default) sets the display dependent on the size of the slider - longest side of the rectangle that describes the slider sets the orientation. `Horizontal` `Vertical`

Default: `0`

Values:
- `Automatic` — TEXT_HERE
- `Horizontal` — TEXT_HERE
- `Vertical` — TEXT_HERE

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

### relative `(int, get/set)`

*Mousing Mode*

Relative mode flag

Sets the way that the `slider` object responds to mouse clicks. In relative mode (the default) the `slider` keeps its relative position when you click - Moving the mouse outputs higher or lower values in relation to that relative position. In absolute mode, the `slider` will automatically jump directly to the clicked location.

Default: `0`

Values:
- `Absolute` — TEXT_HERE
- `Relative` — TEXT_HERE

### size `(float, get/set)`

*Range*

Value range

Sets the range of the `slider` object. The default value is 128. When `floatoutput` is set to 0, any specified `size` less than 2 will be set to `2`. When `floatoutput` is set to 1, any specified `size` less than 1 will be set to `1`.

Default: `128.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### thickness `(float, get/set)`

*Thickness*

Thickness

Sets the thickness of the slider knob. The default value is 100.

Default: `100.`

## See Also

- [dial](dial.md)
- [kslider](kslider.md)
- [multislider](multislider.md)
- [nslider](nslider.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
