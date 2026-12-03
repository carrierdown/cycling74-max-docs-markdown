# rslider

**Module:** max · **Category:** U/I

> Display or change a range of numbers

Set a value range from the lowest to highest value.

In the right inlet, the number is taken as one end of the range. The left inlet sets the other end. Drawing the range with the mouse always outputs the lowest value out the left outlet and the highest out the right. Shift-clicking extends the range instead of replacing it. Command-clicking (Macintosh) or Control-double-clicking (Windows) and dragging shifts the current range values up or down. Option-clicking (Macintosh) or Alt-clicking (Windows) and dragging up or down expands or shrinks the currently selected range. Command-double-clicking (Macintosh) or Control-double-clicking (Windows) selects the entire range.

**Tags:** Max, U/I

## Inlets

- **0**: int Sets Current Low Value
- **1**: int Sets Current High Value

## Outlets

- **0**: Low Value
- **1**: High Value

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output minimum and maximum

In left inlet: Sends out the minimum and maximum values of the currently displayed range.

### `int minimum`

Set minimum, cause output

In left inlet: The number sets the minimum limit of a range displayed as a colored region on the `rslider`, and causes the minimum and maximum values of that range to be sent out. A number that exceeds the limits of the `rslider` itself will be limited to stay within the `rslider`. The minimum and maximum values can also be set (and sent out) by dragging with the mouse across a range in the `rslider`.

### `float minimum`

Set minimum, cause output

Converted to `int`.

### `list minimum maximum`

Set values, cause output

In left inlet: The first two numbers in the list are used to set the minimum and maximum values of the displayed range, and are sent out.

### `ft1 maximum`

Set maximum

In right inlet: The number is stored as the maximum limit of the range displayed in color on the `rslider`. A number that exceeds the limits of the `rslider` itself will be limited to stay within the `rslider`. The minimum and maximum values can also be set (and sent out) by dragging with the mouse across a range in the `rslider`.

### `in1 maximum`

Set maximum

In right inlet: The number is stored as the maximum limit of the range displayed in color on the `rslider`. A number that exceeds the limits of the `rslider` itself will be limited to stay within the `rslider`. The minimum and maximum values can also be set (and sent out) by dragging with the mouse across a range in the `rslider`.

### `(mouse)`

Set end points, cause output

Clicking on the `rslider` object and dragging sets the minimum and maximum values and sends them out the object's outlets (or left outlet in list mode). or setting attributes.

### `set minimum maximum`

Set values without output

In left inlet: The word `set`, followed by two numbers, sets the minimum and maximum values of the currently displayed range, without sending them out the outlets.

### `setminmax low high`

Set object ranges

The word `setminmax`, followed by two numbers, sets the low and high range values for the `rslider` object. The *floatoutput* attribute will automatically be set.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `rslider` object in RGBA format.

### bordercolor `(float, size 4, get/set)`

*Line Color*

Border color

Sets the border color of the `rslider` object in RGBA format.

### drawline `(int, get/set)`

*Display Line*

Center line toggle

Toggles the drawing of a center line on the `rslider` display. The default value is 1 (on).

Default: `1`

### fgcolor `(float, size 4, get/set)`

*Range Color*

Range color

Sets the range color of the `rslider` object in RGBA format.

### floatoutput `(atom_long, get/set)`

*Float Output*

Output type flag

Toggles floating-point output from the `slider` object. The default is 0 (off).

Default: `0`

### inputrangemode `(int, get/set)`

*Use Output Range for Input*

Use Output Range for Input

TEXT_HERE

Default: `0`

### listmode `(int, get/set)`

*List Output*

List output mode

Toggles the list output mode. When it is on, the `rslider` object will output the min and max values as a list out the left outlet. Otherwise, the values are sent out the right and left outlets. The default value is 0 (off).

Default: `0`

### min `(float, get/set)`

*Minimum Value*

Offset

Sets value that will be added to the `rslider` object's lower value before it is sent out the outlet.

Default: `0.`

### mult `(float, get/set)`

*Step Multiplier*

Multiplier

Sets a multiplier value. The `rslider` object's value will be multiplied by this number before it is sent out the outlet. The default value is 1.

Default: `1.`

### orientation `(int, get/set)`

*Orientation*

Orientation

Sets the `rslider` object to a horizontal or vertical data display. `Automatic`: (the default) sets the display dependent on the size of the slider - longest side of the rectangle that describes the slider sets the orientation. `Horizontal` `Vertical`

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

### size `(float, get/set)`

*Range*

Set overall range size

Sets the total range of the `rslider`. The `rslider` will range from 0 to one less than the specified size. A `size` message smaller than 1 will be automatically set to 2. By default, the size of an `rslider` is `128`.

Default: `128.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### thickness `(float, get/set)`

*Thickness*

Thickness

Sets the thickness of the rslider knob. The default value is 80.

Default: `80.`

## See Also

- [multislider](multislider.md)
- [nslider](nslider.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [slider](slider.md)
- [split](split.md)
