# toggle

**Module:** max · **Category:** U/I

> Switch between off and on (0 and 1)

When clicked, `toggle` outputs a 0 when turned off and a 1 when turned on. When giving input, a non-zero number will turn it on, a `0` will turn it off, and a `bang` will alternate the state of the toggle. All numbers are converted to integer and passed through unchanged.

**Tags:** Max, U/I

## Inlets

- **0**: int Sets Toggle, bang Reverses It

## Outlets

- **0**: Output 1 or 0 When Toggle Is Set

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Alternate toggle state

Switches `toggle` on if it is off; switches it off if it is on.

### `int input`

Switch toggle and pass through number

The number is sent out the outlet. If the number is not 0, `toggle` displays an X, showing it is on. If it is `0`, `toggle` is blank, showing it is off.

### `float input`

Converted to `int`. See `int` listing.

### `(drag)`

Load an SVG file

When an SVG file is dragged onto toggle, it is assigned as the value of the `svg` attribute and used to draw the on state indicator instead of the default X.

### `(mouse)`

Switch toggle state

A mouse click on `toggle` switches the object on if it is off and off if it is on.

### `outputvalue`

Output current value without changing state.

TEXT_HERE

### `read SVG-filename?`

Open SVG file

Use the `read` to assign an SVG file to use to draw the on state instead of the default X.

### `set set-input`

Switch toggle state without output

Switches the `toggle` on or off without sending anything out the outlet. The word `set`, followed by any non-zero number, sets toggle to on; `set 0` sets it to off.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color for the object in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### checkedcolor `(float, size 4, get/set)`

*Checked Color*

Checked Color

Sets the checked color for the object in RGBA format.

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

*Content Size (Percent)*

Content Size (Percent)

Sets a scale factor as a percentage of the total area for drawing the X or SVG image when the `toggle` is on.

Default: `41.67`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### svg `(symbol, get/set)`

*SVG File*

SVG File

The name of an SVG file in the search path that will be drawn in place of an X when the `toggle` is on. The image will be scaled to fit inside the current rectangle as well as the value of the `size` attribute. Any black lines or shapes will be recolored with the current `checkedcolor`.

Default: `<none>`

### thickness `(float, get/set)`

*Check Thickness (Percent)*

Check Thickness (Percent)

Sets the check thickness for the object.

Default: `50.`

### uncheckedcolor `(float, size 4, get/set)`

*Unchecked Color*

Unchecked Color

Sets the unchecked color for the object in RGBA format. The `uncheckedcolor` attribute is mapped to the `elementcolor` style color.

## See Also

- [led](led.md)
- [matrixctrl](matrixctrl.md)
- [pictctrl](pictctrl.md)
- [radiogroup](radiogroup.md)
- [tab](tab.md)
- [textbutton](textbutton.md)
- [togedge](togedge.md)
- [ubutton](ubutton.md)
