# live.text

**Module:** m4l · **Category:** Live UI Objects

> A user interface button/toggle

`live.text` object is a user interface object used to create buttons and toggles.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Messages in

## Outlets

- **0**: Item Index
- **1**: Item Symbol

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

A bang message will toggle the state of the object.

A bang message will toggle the state of the object. If it is off, it will switch on and output a 1. If it is on, it will switch off and output a 0.

### `int input`

Toggle the button, send its text and a 0/1 message

In the `toggle` mode, any non-zero number will toggle the button to the "on" position, send the button text out the middle outlet and send a 1 out the left outlet. A zero sets the toggle to the "off" position, sends the button text out the middle outlet and sends a 0 out the left outlet.

### `float input`

Toggle the button, send its text and a 0/1 message

Converted to `int`.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.text` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restore and output the initial value.

### `(mouse)`

Highlight the text, send the text and a bang

In `button` mode, a mouse click on `live.text` highlights it for as long as the mouse is held down, sending the text out the second outlet and a `bang` message out the left outlet. In `toggle` mode, a mouse click behaves the same as a `live.toggle`. When the mouse is clicked, the `live.text` object will send a 1 out the left outlet if the cursor is inside of the `live.text` object's rectangle, and a 0 if it is not. The button text is also sent out the second outlet on mouse click.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input-value`

A raw normalized value (between 0. and 1.)

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, and then functions like any other received int value in toggle mode.

### `set set-input`

Toggle the state without sending output

In the `toggle` mode, the `set` messages toggles the "on" or "off" state without sending anything out the outlets. The word `set`, followed by any non-zero number, sets toggle to on. The message `set 0` sets it to "off".

### `setsymbol button-text-item`

Choose a button by name and toggle it without causing output

In the `toggle` mode, the word `setsymbol`, followed by a symbol that specifies a button text item, causes `live.text` to display that symbol and act as though the object were toggled to that state.

### `symbol button-text-item`

Choose a button by name and toggle it

In the `toggle` mode, the word `symbol`, followed by a symbol that specifies a button text item, causes `live.text` to display that symbol and sends the current values out the outlets.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When `active` is set to 0, the mouse action does not cause output and the inactive colors are used.

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color Off (Active)*

Background color off (active)

Sets the background color off displayed when the `active` attribute is set to 1.

### activebgoncolor `(float, size 4, get/set)`

*Background Color On (Active)*

Background color on (active)

Sets the background color on displayed when the `active` attribute is set to 1.

### activetextcolor `(float, size 4, get/set)`

*Text Color (Off)*

Text color (Off)

Sets the display color for the `live.text` object's text in RGBA format.

### activetextoncolor `(float, size 4, get/set)`

*Text Color (On)*

Text color (On)

Sets the display color for the `live.text` object's text when it is on.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Appearance

Defines the display style. The options are: 0: Default. The text appears with the boundaries of the text box. 1: Label. The text box appears as a square button, with the text appearing to the right. 2: LCD. The text appears with the boundaries of the text box.

Default: `0`

Values:
- `Default` — TEXT_HERE
- `Label` — TEXT_HERE
- `LCD` — TEXT_HERE

### automation `(symbol, get/set)`

*Automation Off Label*

Automation Off Label

Sets the automation "off" label that will appear in Live.

Default: `val1`

### automationon `(symbol, get/set)`

*Automation On Label*

Automation On Label

Sets the automation on label that will appear in Live.

Default: `val2`

### bgcolor `(float, size 4, get/set)`

*Background Color Off (Inactive)*

Background color off (inactive)

Sets the background color "off" displayed when the `active` attribute is set to 0.

### bgoncolor `(float, size 4, get/set)`

*Background Color On (Inactive)*

Background color on (inactive)

Sets the background color on displayed when the `active` attribute is set to 0.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink Time in Milliseconds

TEXT_HERE

Default: `100`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the display color for the `live.text` object's border in RGBA format.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the display color for the `live.text` object's border in RGBA format.

### inactivelcdcolor `(float, size 4, get/set)`

*LCD Color (Inactive)*

LCD color (inactive)

Sets the display color in the RGBA format for the `live.text` object in LCD mode when the `active` attribute is set to 0. In the off state this sets the text color, while in the on state it sets the background color.

### labeltextcolor `(float, size 4, get/set)`

*Label Text Color*

Label text color

Sets the display color for the `live.text` object's text when it is in the label display mode.

### lcdbgcolor `(float, size 4, get/set)`

*LCD Background Color*

LCD background color

Sets the display color in the RGBA format for the `live.text` object in LCD mode. In the off state this sets the background color, while in the on state it sets the text color.

### lcdcolor `(float, size 4, get/set)`

*LCD Color*

LCD color

Sets the display color in the RGBA format for the `live.text` object in LCD mode when the `active` attribute is set to 1. In the off state this sets the text color, while in the on state it sets the background color.

### mode `(int, get/set)`

*Mode*

Mode

Sets the button mode. Button modes are: 0: Button mode 1: Toggle (switch) mode

Default: `1`

Values:
- `Button` — TEXT_HERE
- `Toggle` — TEXT_HERE

### outputmode `(int, get/set)`

*Output Mode*

Output Mode

Sets the output mode for the `live.text` object when it's `mode` attribute is set to 1 (toggle). When `outputmode` is set to 0, output occurs on mousedown, when set to 1, output occurs on mouseup.

Default: `0`

Values:
- `Mouse down` — TEXT_HERE
- `Mouse up` — TEXT_HERE

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### pictures `(symbol, size 2, get/set)`

*Images Files*

Images Files

Sets the paths for pictures used when the `usepicture` attribute is set to 1. Bitmap images such as PNG or vectorized images (SVG) can be used.

Default: `<none> <none>`

### remapsvgcolors `(int, get/set)`

*Remap SVG Colors*

Remap SVG colors

Sets the SVG image colors to use when drawing the image. If `remapsvgcolors` is set to 0, the colors supplied by the SVG file are used; if set to 1, the color attributes for the appropriate display mode are used.

Default: `0`

### rounded `(float, get/set)`

*Round-ness of Box Corners*

Round-ness of Box Corners

Set the roundness of the border

### text `(symbol, get/set)`

*Text Off Label*

Text off label

Sets the button label when the button is in the off state.

Default: `A`

### textcolor `(float, size 4, get/set)`

*Text Color (On / Inactive)*

Text color (on / inactive)

Sets the display color for the `live.text` object's text when the `active` attribute is set to 0.

### textoffcolor `(float, size 4, get/set)`

*Text Off Color (Off / Inactive)*

Text off color (off / inactive)

Sets the display color for the `live.text` object's text when it is in the off state and the `active` attribute is set to 0.

### texton `(symbol, get/set)`

*Text On Label*

Text On Label

Sets the button label when the button is in the "on" state.

Default: `B`

### transition `(int, get/set)`

*Bang when Transition from*

Bang when a transition occurs

The parameter automation of `live.text` stores 0 and 1 values. The `transition` attribute specifies when a `bang` will be sent to the outlet.

Default: `0`

Values:
- `Zero->One` — TEXT_HERE
- `One->Zero` — TEXT_HERE
- `Both` — TEXT_HERE

### usepicture `(int, get/set)`

*Use Pictures*

Use Pictures

Toggles the use of pictures instead of text for display. Note that you need to provide enough pictures by setting the `pictures` attribute properly.

Default: `0`

### usesvgviewbox `(int, get/set)`

*Use SVG ViewBox*

Use SVG ViewBox

Sets the viewbox for the svg files when `usepicture` is set to 1. If `usesvgviewbox` is set to 0, Max determines the viewbox; if set to 1, uses the viewbox flag supplied by the svg file.

Default: `0`

## See Also

- [live.button](live.button.md)
- [live.tab](live.tab.md)
- [live.toggle](live.toggle.md)
- [textbutton](textbutton.md)
