# incdec

**Module:** max · **Category:** U/I

> Increment and decrement a value

Increment or Decrement a value. When connected to a number box, Click the upper half of the object to increment, click the lower half to decrement.

**Tags:** Max, U/I

## Inlets

- **0**: Number to Inc/Dec

## Outlets

- **0**: Changed Number

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current value

`bang` message causes the `incdec` **object** to output the currently stored value.

### `int input`

Store as the current value

A number sent to the `incdec` object's inlet sets the value that will be incremented or decremented by clicking on the top or bottom of half of the object. The number is not sent out the outlet. `incdec` is designed to be used with user interface objects such as the `number` box, `dial`, and the various sliders.

### `float input`

Store as the current value

A floating-point number sent to the `incdec` object's inlet sets the value that will be incremented or decremented by clicking on the top or bottom of half of the object. The number is not sent out the outlet. `incdec` is designed to be used with user interface objects such as the `number` box, `dial`, and the various sliders.

### `dec`

Decrement the value and cause output

The `dec` message can be used to decrement and output the stored value.

### `inc`

Increment the value and cause output

The `inc` message can be used to increment and output the stored value.

### `(mouse)`

Increment or decrement the value

A mouse click increments or decrements the stored value (depending on which arrow is clicked) and sends it out the outlet.

### `set input`

Store as the current value

The word `set` followed by an integer value functions identically to the int message, and is provided for convenience.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### elementcolor `(float, size 4, get/set)`

*Arrow Color*

Arrow Color

TEXT_HERE

### fgcolor `(float, size 4, get/set)`

*Highlighted Arrow*

Highlighted Arrow

TEXT_HERE

### increment `(float, get/set)`

*Step Size*

Step size.

Sets the step size for increment/decrement.

Default: `1.`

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

- [number](number.md)
- [umenu](umenu.md)
- [slider](slider.md)
