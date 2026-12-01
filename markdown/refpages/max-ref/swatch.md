# swatch

**Module:** max · **Category:** U/I

> Choose a color

Provides 2-dimensional selection and display of colors, representing hue along the horizontal axis and lightness along the vertical axis. A third color dimension, saturation, may be set by means of the `saturation` message.

**Tags:** Max, U/I

## Inlets

- **0**: RGB List(0. -1.)
- **1**: Green (0. -1.)
- **2**: Blue (0. -1.)

## Outlets

- **0**: RGBA Color List Out
- **1**: Saturation (0. -1.)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current color values

`bang` message causes output of the RGBA values of the current color at the selected (x,y) position on the 2-dimensional colorspace, taking into account the current saturation value.

### `int red`

Set red color value

In left inlet: Set the red color value (ignores values over 1), and cause output of all values. Note: Unlike most Max objects, input to any one of the three inlets will re-calculate the current color location on the swatch, and trigger output.

### `float red`

Set red color value

Set the red color value (0.-1.), and cause output of all values.

### `list red green blue alpha`

Set color values, cause output

A list of three numbers between 0. and 1. sets the four RGBA color components (red, green, blue, alpha), refreshes the display and causes RGBA output.

### `alpha opacity`

Set alpha value

The word `alpha`, followed by a floating-point number between 0. and 1., will set the RGBA alpha (opacity) value.

### `ft1 green`

Set green color value

Set the green color value (0.-1.), and cause output of all values.

### `ft2 blue`

Set blue color value

Set the red color value (0.-1.), and cause output of all values.

### `hsl hue saturation lightness`

Set color with an HSL list

The word `hsl`, followed by a list of three numbers between 0. and 1., sets the color based on the given hue (x-axis), saturation, and lightness (y-axis) values. The `swatch` object converts these values to RGBA color values, refreshes the display, and causes output of the RGBA values.

### `in1 green`

Set green color value

In middle inlet: Set the red color value (ignores values over 1), and cause output of all values. Note: Unlike most Max objects, input to any one of the three inlets will re-calculate the current color location on the swatch, and trigger output.

### `in2 blue`

Set blue color value

In right inlet: Set the red color value (ignores values over 1), and cause output of all values. Note: Unlike most Max objects, input to any one of the three inlets will re-calculate the current RGBA color location on the swatch, and trigger output.

### `(mouse)`

Select and output a color

Clicking and dragging on the `swatch` object will calculate and output the RGBA color at the selected (x, y) position on the 2-dimensional (hue-lightness) colorspace, taking into account the current saturation value.

### `set red green blue alpha`

Set color values with no output

The word `set`, followed by a list of three numbers between 0. and 1. sets the four RGBA color components (red, green, blue, alpha) and refreshes the display without causing RGBA output.

### `sethsl hue saturation lightness`

Set HSL color with no output

The word `sethsl`, followed by a list of three numbers between 0. and 1., sets the color based on the given hue (x-axis), saturation, and lightness (y-axis) values and the refreshes the display. Unlike the `hsl` message the `sethsl` message does not output the corresponding RGBA values.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### compatibility `(int, get/set)`

*Output Old Style 0-255 Values*

Compatibility

Toggles the number input and output of the `swatch` object to be in the range of 0.-1.0 floating-point values (0, default) or to old-style 0-255 integer values (1).

Default: `0`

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

### saturation `(float, get/set)`

*Saturation*

Saturation

Set the saturation of available swatch colors

Default: `255.`

## See Also

- [dynamic_colors](dynamic_colors.md)
- [colorpicker](colorpicker.md)
- [panel](panel.md)
