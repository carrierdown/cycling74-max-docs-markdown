# textbutton

**Module:** max · **Category:** U/I

> Button with text

**Tags:** Max, U/I

## Inlets

- **0**: Messages in

## Outlets

- **0**: Bang when Mouse Up
- **1**: Item Symbol
- **2**: Idle Mouse

## Messages

### `bang`

Trigger output and switch state

The behavior depends on the current `mode` settings. `mode` 0 (button): A `bang` message will re-trigger the object's output. `mode` 1 (trigger): A `bang` message will switch the object's state and trigger the output.

### `int input`

Switches toggle

If the `mode` attribute is set to 0 (button), a bang is sent out the left outlet, and the `text` message is displayed and set out the middle outlet. If the `mode` attribute is set to 1 (toggle), and the number input is 1, `textbutton` is set to 'on', a 1 is sent out the left outlet and the `texton` message is displayed and set out the middle outlet. If the number input is 0, `textbutton` is set to 'off', a 0 is sent out the left outlet and the `text` message is displayed and set out the middle outlet.

### `float input`

Switches toggle

At float message is converted to `int`. See the `int` listing for usage.

### `(mouse)`

Sets toggle state

If the `mode` attribute is set to 0 (button), a mouse click on `textbutton` highlights it for as long as the mouse is held down, sending a `bang` out the left outlet when the mouse button is pressed down, and another `bang` out the left outlet when the mouse button is released. The button text is also sent out the middle outlet on mouse click. If the `mode` attribute is set to 1 (toggle), and the initial state of the toggle is 0, `textbutton` is set to 'on', a 1 is sent out the left outlet and the `texton` message is displayed and set out the middle outlet. If initial state of the toggle is 1, `textbutton` is set to 'off', a 0 is sent out the left outlet and the `text` message is displayed and set out the middle outlet.

### `set set-input`

Sets toggle state with no output

If the `mode` attribute is set to 1 (toggle), the `set` message toggles the on or off state without sending anything out the outlets. The word `set`, followed by any non-zero number, sets toggle to on; `set 0` sets it to off.

### `setsymbol button-text-item`

Symbol display

If the `mode` attribute is set to 1 (toggle), the word `setsymbol`, followed by either the `texton` or `text` symbol, causes the `textbutton` to display that symbol, but does not cause any output. The symbol is case-sensitive.

### `symbol button-text-item`

Set display and switch toggle

If the `mode` attribute is set to 1 (toggle), the word `symbol`, followed by either the `texton` or `text` symbol, causes `textbutton` to display that symbol, switch to the toggle state, and trigger the corresponding output.

## Attributes

### active `(int, get/set)`

*Enabled*

Activate button

When active mode is set to 0, the `textbutton` object will not respond to mouse clicks, and the object is grayed out. This attribute is enabled by default.

Default: `1`

### align `(atom, get/set)`

Text alignment

Sets the text alignment.

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color of "off" state

Sets the background color of the `textbutton` object when the button is in the "off" state in RGBA format.

### bgoncolor `(float, size 4, get/set)`

*Background Color (On)*

Background Color (On)

Sets the background color of the `textbutton` object when the button is in the "on" state in RGBA format.

### bgovercolor `(atom, get/set)`

TEXT_HERE

### bgoveroncolor `(atom, get/set)`

TEXT_HERE

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink duration

Specifies the duration (in milliseconds) that the `textbutton` object will flash when it is clicked upon or receives a `bang` message.

Default: `150`

### border `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### borderoncolor `(atom, get/set)`

TEXT_HERE

### fontlink `(int, get/set)`

*Link Button Size to Font Size*

Size button based on font size

Toggles setting the size of the button to the currently selected font size and character width.

Default: `0`

### legacytextcolor `(int, get/set)`

*Legacy Text Color Mode*

Legacy Text Color Mode

Toggles legacy behavior for text and the selection of a text color for "off" states. The text off color is set using the `textcolor` attribute.

Default: `0`

### mode `(int, get/set)`

*Mode*

Button mode

Sets the button mode.

Default: `0`

Values:
- `Button`
- `Toggle`

### outputmode `(int, get/set)`

*Output Mode*

Output mode

Sets the output mode. Output modes are: 0: Send output on mouse down 1: Send output on mouse up (default)

Default: `1`

Values:
- `Mouse down` — TEXT_HERE
- `Mouse up` — TEXT_HERE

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

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### rounded `(float, get/set)`

*Round-ness of Box Corners*

Rounded corners

Sets the amount in pixels by which to round the textbutton shape.

Default: `0.`

### spacing_x `(float, get/set)`

*Horizontal Spacing*

Horizontal spacing

Sets the horizontal spacing for the `textbutton` object in pixels.

Default: `4.`

### spacing_y `(float, get/set)`

*Vertical Spacing*

Vertical spacing

Sets the vertical spacing for the `textbutton` object in pixels.

Default: `4.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### text `(symbol, get/set)`

*Text "Off" Label*

Button/toggle label

Sets the button label, and sets the "off" state label when `mode` is set to 1 (toggle). When no argument is set, the button label will be cleared.

Default: `Button`

### textcolor `(float, size 4, get/set)`

*Text Color (Off)*

Text color in "off" state

Sets the text color for the `textbutton` object when the button is in the "off" state in RGBA format. The `textcolor` attribute is mapped to the `accentcolor` style color.

### texton `(symbol, get/set)`

*Text "On" Label*

Button label in "on" state. When no argument is set, the button label will be cleared.

Default: `Button On`

### textoncolor `(float, size 4, get/set)`

*Text Color (On)*

Text color in "on" state

Sets the text color for the `textbutton` object when the button is in the "on" state in RGBA format. The `textoncolor` attribute is mapped to the `color` style color.

### textovercolor `(float, size 4, get/set)`

*Text Over Color*

Mouseover color for "off" state

Sets the text color for the `textbutton` object on mouseover when the button is in the "off" state in RGBA format. The `textovercolor` attribute is mapped to the `selectioncolor` style color.

### textoveroncolor `(atom, get/set)`

Mouseover color for "on" state

Sets the text color for the `textbutton` object on mouseover when the button is in the "on" state in RGBA format.

### tosymbol `(int, get/set)`

*Output as One Symbol*

Output text as a single symbol

Default: `1`

### truncate `(int, get/set)`

*Text Truncation*

Truncate text

Sets the text truncation mode. Alignment modes are: 0: no truncation 1: truncate from the right (e.g. *abcdef...*. This is the default. 2: truncate from center (e.g. *abcd...wxyz*

Default: `1`

Values:
- `No truncation` — TEXT_HERE
- `Truncate from the right` — TEXT_HERE
- `Truncate from the middle` — TEXT_HERE

### underline `(int, get/set)`

*Underline*

Underline text

The word `underline`, followed by a zero or one, toggles the underlining of text in the `textbutton` object. The default is 0 (no underlining).

Default: `0`

### usebgoncolor `(int, get/set)`

*Use Background On Color*

Use Background On Color

Toggles the use of a background "on" color.

Default: `0`

### usegradient `(int, get/set)`

*Gradient Background*

Gradient Background

When enabled, the button background is drawn with a gradient. When disabled, the background is drawn with a solid color. In either setting of `usegradient` the background will be drawn using the `bgcolor` attribute.

Default: `1`

### usetextovercolor `(int, get/set)`

*Use Text Over Color*

Use Text Over Color

Toggles the use of a different color when hovering over the text.

Default: `0`

## See Also

- [matrixctrl](matrixctrl.md)
- [message](message.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [tab](tab.md)
- [ubutton](ubutton.md)
