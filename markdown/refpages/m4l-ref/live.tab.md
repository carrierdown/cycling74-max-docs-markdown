# live.tab

**Module:** m4l · **Category:** Live UI Objects

> A user interface tab/multiple button object in the style of Ableton Live.

`live.tab` is used to create multiple-button and multi-column displays and interfaces.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Messages in

## Outlets

- **0**: Item Index
- **1**: Item Symbol
- **2**: Parameter Raw Value (0.-1.)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current item

Sends the current item out the outlets.

### `int input`

Display a tab item and send the current item

The number specifies a tab item to be sent out, and causes `live.tab` to display that item. The items are numbered starting at 0.

### `float input`

Display a tab item and send the current item

The number specifies a tab item to be sent out, and causes `live.tab` to display that item. The items are numbered starting at 0.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.tab` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restore and output the initial value.

### `(mouse)`

Click to set a tab selection

Clicking on a tab button will highlight and set the selection and send the tab text out the second outlet and the index out the first outlet.

### `outputvalue`

Output the current value

Sends the current value out the outlet.

### `rawfloat input`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.tab`, and the current value is sent out the outlet.

### `set tab index`

Display a menu item without triggering output

The word `set`, followed by a number, specifies a menu item to be displayed by `live.tab` without triggering any output.

### `setsymbol tab item`

Display a tab item without triggering output

The word `setsymbol`, followed by a symbol that specifies a tab item, causes `live.tab` to display that item, but does not cause any output.

### `symbol tab item`

Display a tab item and report output

The word `symbol`, followed by a symbol that specifies a tab item, causes `live.tab` to display that item and send the tab text out the second outlet and the index out the first outlet.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active state. When `active` is set to 0, the mouse action does not cause output and the inactive colors are used.

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color Off (Active)*

Background color off (active)

Sets the background color off displayed when the `active` attribute is set to 1.

### activebgoncolor `(float, size 4, get/set)`

*Background Color On (Active)*

Background color on (active)

Sets the background color on displayed when the `active` attribute is set to 1.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Display Style

TEXT_HERE

Default: `0`

Values:
- `Default` — Default appearance
- `LCD` — LCD display style

### bgcolor `(float, size 4, get/set)`

*Background Color Off (Inactive)*

Background color off (inactive)

Sets the background color off displayed when the `active` attribute is set to 0.

### bgoncolor `(float, size 4, get/set)`

*Background Color On (Inactive)*

Background color on (inactive)

Sets the background color on displayed when the `active` attribute is set to 0.

### blinktime `(int, get/set)`

*Blink Time in Milliseconds*

Blink time

Sets the blink time in milliseconds.

Default: `150`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the display color for the `live.tab` object's border in RGBA format.

### button `(int, get/set)`

*Button Mode*

Button mode enable

Toggles button mode for the `live.tab` object.

Default: `0`

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the border color in RGBA format to be used when the `live.tab` object has the focus.

### inactivelcdcolor `(float, size 4, get/set)`

*LCD Color (Inactive)*

LCD Color (Inactive)

Sets the background color on displayed when the `active` attribute is set to 0, and the `appearance` attribute is set to 1 (LCD).

### inactivetextoffcolor `(float, size 4, get/set)`

*Text Color (Off / Inactive)*

Text Color (Off / Inactive)

Sets the text color off displayed when the `active` attribute is set to 0.

### inactivetextoncolor `(float, size 4, get/set)`

*Text Color (On / Inactive)*

Text Color (On / Inactive)

Sets the text color on displayed when the `active` attribute is set to 0.

### lcdbgcolor `(float, size 4, get/set)`

*LCD Background Color*

LCD Background Color

Sets the background color off displayed when the `appearance` attribute is set to 1 (LCD).

### lcdcolor `(float, size 4, get/set)`

*LCD Color*

LCD Color

Sets the background color on displayed when the `appearance` attribute is set to 1 (LCD).

### livemode `(int, get/set)`

*Live Mode*

Adjusted margins and padding to match Live 10

TEXT_HERE

### mode `(int, get/set)`

*Spacing Mode*

Tab layout mode

Sets the text tab layout mode.

Default: `0`

Values:
- `Equal Spaced` — TEXT_HERE
- `Proportional` — Proportional spacing

### multiline `(int, get/set)`

*Allow Multiple Lines*

Multiple line enable

Toggles allowing multiple lines of text in a tab. When set, you can resize the object to create multi-column displays.

Default: `1`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### pictures `(symbol, size 64, get/set)`

*Images Files*

Images file path

Sets the paths for pictures used when the `usepicture` attribute is set to 1. Bitmap images such as PNG or vectorized images (SVG) can be used.

### remapsvgcolors `(int, get/set)`

*Remap SVG Colors*

Remap SVG Colors to use textcolor value

TEXT_HERE

Default: `0`

### rounded `(float, get/set)`

*Round-ness of Box Corners*

Round-ness of Box Corners

Set the roundness of the border

### spacing_x `(float, get/set)`

*Horizontal Spacing*

Horizontal spacing

Sets the horizontal spacing for the `live.tab` object in pixels.

Default: `6.`

### spacing_y `(float, get/set)`

*Vertical Spacing*

Vertical spacing

Sets the vertical spacing for the `live.tab` object in pixels.

Default: `6.`

### textcolor `(float, size 4, get/set)`

*Text Color (Off)*

Text color (off)

Sets the display color for the `live.tab` object's text in RGBA format.

### textoncolor `(float, size 4, get/set)`

*Text Color (On)*

Text color (on)

Sets the display color for the `live.tab` object's text when the tab is on in RGBA format.

### usepicture `(int, get/set)`

*Use Pictures*

Picture enable

Toggles the use of the pictures instead of text display. Note that you need to provide enough pictures by setting the `pictures` attribute properly.

Default: `0`

### usesvgviewbox `(int, get/set)`

*Use SVG ViewBox*

Use ViewBox attribute from the SVG file for formatting

TEXT_HERE

Default: `0`

## See Also

- [live.text](live.text.md)
- [live.toggle](live.toggle.md)
- [tab](tab.md)
