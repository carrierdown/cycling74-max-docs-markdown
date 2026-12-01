# button

**Module:** max · **Category:** U/I

> Blink and send a `bang`

`button` blinks when you send it any message, and it sends out a bang when you click on it.

**Tags:** Max, U/I

## Inlets

- **0**: Cause Indicator to Flash and bang Output

## Outlets

- **0**: Output Received Message as bang

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

See the `anything` listing

### `int input`

See the `anything` listing

### `float input`

See the `anything` listing

### `list input`

See the `anything` listing

### `anything input`

When any message is received in the inlet, button flashes briefly and a `bang` is sent out the outlet.

### `(mouse)`

Blink and output a bang

Clicking on the `button` object will cause it to blink briefly and send a bang out the outlet.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Button background color

Sets the background color of the `button` object in RGBA format.

### blinkcolor `(float, size 4, get/set)`

*Blink Color*

Button blink color

Sets the blink color of the `button` object in RGBA format. The `blinkcolor` attribute is mapped to the `color` style color.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink Time in Milliseconds

The time in milliseconds that the button will light up when clicked or triggered by a message.

Default: `200`

### fgcolor `(atom, get/set)`

TEXT_HERE

### outlinecolor `(float, size 4, get/set)`

*Outline Color*

Button outline color

Sets the outline color of the `button` object in RGBA format. The `outlinecolor` attribute is mapped to the `elementcolor` style color.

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

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [bangbang](bangbang.md)
- [loadbang](loadbang.md)
- [loadmess](loadmess.md)
- [matrixctrl](matrixctrl.md)
- [pictctrl](pictctrl.md)
- [trigger](trigger.md)
- [ubutton](ubutton.md)
