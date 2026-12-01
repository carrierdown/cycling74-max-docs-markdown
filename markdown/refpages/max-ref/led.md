# led

**Module:** max · **Category:** U/I

> Color on/off button

**Tags:** Max, U/I

## Inlets

- **0**: int Sets LED, bang Reverses It

## Outlets

- **0**: Outputs 1 or 0 When LED is Changed or Set

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Flash display and cause output

Flashes `led` on and off quickly, and outputs `0`. Clicking on an `led` toggles it back and forth between bright and dark, outputting `1` and `0`.

### `int input`

Set on/off state and cause output

If the number is `0`, `led` shows its darkened state, and outputs `0`. If the number is not 0, `led` shows its brightened state and outputs `1`.

### `float input`

Set on/off state and cause output

Converted to `int`.

### `(mouse)`

Toggle on/off state and cause output

Clicking on an `led` object toggles it back and forth between bright and dark, outputting 1 and 0.

### `pict color`

Set graphic color

In left inlet: the word `pict`, followed by an integer, changes the color used by `led`.

### `set on/off-flag (0 or non-zero)`

Set on/off state with no output

The word `set`, followed by a non-zero number causes `led` to show its brightened state, but causes no output; `set 0` shows the `led` object in a darkened state, but causes no output.

### `toggle`

Toggle on/off state and cause output

Switches the `led` from dark to bright and sends `1` out the outlet; or vice-versa, from bright to dark, sending `0` out the outlet.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `led` object in RGBA format.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Flash duration

Specifies the duration (in milliseconds) that the `led` object will flash when it is clicked upon or receives a `bang` message.

Default: `150`

### offcolor `(float, size 4, get/set)`

*Inactive LED Color*

Inactive LED Color

Sets the inactive LED color in RGBA format.

### oncolor `(float, size 4, get/set)`

*Hilited LED Color*

Hilited LED Color

Sets the active LED color in RGBA format.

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

### thickness `(float, get/set)`

*LED Size (Proportional)*

LED Size (Proportional)

Sets the size of the LED in proportion to the size of the object.

Default: `95.`

### useoffcolor `(int, get/set)`

*Use Inactive Color*

Use Inactive Color

When set to 1, the inactive LED color is used, as defined by the `offcolor` attribute.

Default: `1`

## See Also

- [button](button.md)
- [pictctrl](pictctrl.md)
- [togedge](togedge.md)
- [toggle](toggle.md)
