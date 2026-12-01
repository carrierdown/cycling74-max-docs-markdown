# live.arrows

**Module:** m4l · **Category:** Live UI Objects

> Vectorized arrow(s) user interface object

`live.arrows` displays a variable number of directional arrow buttons.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Message In (colors...)

## Outlets

- **0**: Selected Arrow Symbol

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int input`

Select an arrow and send a message

Sending an integer value to the `live.arrows` object will cause the displayed arrow whose number corresponds to those arrow(w) currently displayed to flash and will send a corresponding message out the `live.arrows` object's outlet. Index numbering for arrows starts at 0 for the leftmost arrow. The indexing range will vary depending on the number of arrows displayed (using the `downarrow`, `leftarrow`, `rightarrow`, and `uparrow` attributes).

### `down`

Flash the down arrow and send a message

When the `down` message is received, the down arrow will flash and the message `down` will be sent to the `live.arrows` object's outlet if the `downarrow` attribute is set to 1.

### `left`

Flash the left arrow and send a message

When the `left` message is received, the left arrow will flash and the message `left` will be sent to the `live.arrows` object's outlet if the `leftarrow` attribute is set to 1.

### `(mouse)`

Click to output the corresponding arrow symbol

Click to output the corresponding arrow symbol.

### `right`

Flash the right arrow and send a message

When the `right` message is received, the right arrow will flash and the message `right` will be sent to the `live.arrows` object's outlet if the `rightarrow` attribute is set to 1.

### `up`

Flash the up arrow and send a message

When the `up` message is received, the up arrow will flash and the message `up` will be sent to the `live.arrows` object's outlet if the `uparrow` attribute is set to 1.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### arrowcolor `(float, size 4, get/set)`

*Arrow Color*

Arrow color

Sets the arrow color of the `live.arrows` object in RGBA format.

### blinkcolor `(float, size 4, get/set)`

*Blink Color*

Blink color

Sets the blink color of the `live.arrows` object in RGBA format.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink time

Sets the blink time in milliseconds.

Default: `150`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the border color of the `live.arrows` object in RGBA format.

### downarrow `(int, get/set)`

*Display Down Arrow*

Down arrow display toggle

Toggles the display of the down arrow. The default is 1 (on).

Default: `1`

### leftarrow `(int, get/set)`

*Display Left Arrow*

Left arrow display toggle

Toggles the display of the left arrow. The default is 1 (on).

Default: `1`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

TEXT_HERE

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### rightarrow `(int, get/set)`

*Display Right Arrow*

Right arrow display toggle

Toggles the display of the right arrow. The default is 1 (on).

Default: `1`

### uparrow `(int, get/set)`

*Display Up Arrow*

Up arrow display toggle

Toggles the display of the up arrow. The default is 1 (on).

Default: `1`

## See Also

- [live.button](live.button.md)
