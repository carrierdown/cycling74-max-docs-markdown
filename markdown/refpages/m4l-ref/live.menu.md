# live.menu

**Module:** m4l · **Category:** Live UI Objects

> Dropdown menu

The `live.menu` object can be used to display text associated with incoming numbers and provide a general user interface. Item numbering starts from zero (0).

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

Send the current item out the outlets

Sends the current item out the outlets.

### `int item-index`

Display a menu item and output its index and symbol

An integer specifies a menu item to be displayed, and causes the `live.menu` object to display that item and output information about its index and the symbol associated with that menu index. Menu item numbering starts at 0.

### `float item-index`

Display a menu item and output its index and symbol

Converted to `int`.

### `assign assign-input`

Display and output a value

The word `assign`, followed by a floating point value, causes that value to be displayed and sent out the `live.menu` object's outlet. The value, however, will not be stored. If the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `init`

Restore and output the initial value

Restore and output the initial value.

### `(mouse)`

Click to select a menu itam

Clicking with the mouse lets you select a menu item to be displayed and outputs information about its index and the symbol associated with that menu index.

### `outputvalue`

Send the current value out the outlet

Sends the current value out the outlet.

### `rawfloat input-value`

Store a raw normalized value, convert to real, display, and output

A raw normalized value (between 0. and 1.) received in the inlet is converted to a real value, stored, displayed by `live.menu`, and the current item is sent out the outlets.

### `set item index`

Display a menu item without triggering output

The word `set`, followed by a number, specifies a menu item to be displayed by the `live.menu` object without triggering any output.

### `setsymbol menu item`

Select a menu item for display without triggering output

The word `setsymbol`, followed by a message, selects a menu item to be displayed by name without triggering any output.

### `symbol menu item`

Select a menu item for display by name

The word `symbol`, followed by a message, selects a menu item to be displayed by name. If the item is found, the menu item is displayed and information about its index and the symbol associated with that menu index.

## Attributes

### active `(int, get/set)`

*Enabled*

Active mode enable

Toggles the object's active mode. When the `active` attribute is set to 0, the mouse action does not cause output and the inactive colors are used. The default is 1 (on).

Default: `1`

### activebgcolor `(float, size 4, get/set)`

*Background Color (Active)*

Background color (active)

Sets the background color of the display when the `active` attribute is set to 1.

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### appearance `(int, get/set)`

*Display Style*

Display Style

Defines the display style.

Default: `0`

Values:
- `Default` — TEXT_HERE
- `LCD` — TEXT_HERE

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the display color for the `live.menu` object's border in RGBA format.

### focusbordercolor `(float, size 4, get/set)`

*Border Color (Focus)*

Border color (focus)

Sets the border color in RGBA format to be used when the `live.menu` has the focus.

### hltcolor `(float, size 4, get/set)`

*Highlight Color*

Highlight color

Sets the highlight color in RGBA format to be used when you select an item with the mouse.

### hlttextcolor `(float, size 4, get/set)`

*Highlight Text Color*

Highlight Text Color

Sets the highlight text color in RGBA format to be used when you select an item with the mouse.

### inactivelcdcolor `(float, size 4, get/set)`

*LCD Color (Inactive)*

LCD Color (Inactive)

Sets the text and highlight color when the `appearance` attribute is set to 1:LCD, and the `active` attribute is set to 0.

### lcdbgcolor `(float, size 4, get/set)`

*LCD Background Color*

LCD Background Color

Sets the background color of the display when the `appearance` attribute is set to 1:LCD.

### lcdcolor `(float, size 4, get/set)`

*LCD Color*

LCD Color

Sets the text and highlight color when the `appearance` attribute is set to 1:LCD.

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### pictures `(symbol, size 256, get/set)`

*Images Files*

Images Files

Sets the paths of any pictures used when the `usepicture` attribute is set to 1. Bitmap images such as PNG or vectorized images (SVG) can be used.

### remapsvgcolors `(int, get/set)`

*Remap SVG Colors*

Remap SVG Colors

Sets the color that the SVG image will use. When `usepicture` is set to 1, and `remapsvgcolors` is set to 0, the color supplied by the SVG file are used; if set to 1, the color attributes for the appropriate display mode are used.

Default: `0`

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the display color for the `live.menu` object's text in RGBA format.

### tricolor `(float, size 4, get/set)`

*Triangle Color Default*

Triangle Color Default

Sets the triangle color in RGBA format.

### usepicture `(int, get/set)`

*Use Pictures*

Use Pictures

Toggles the use of the pictures instead of text display. Note that you need to provide enough pictures by setting the `pictures` attribute properly.

Default: `0`

### usesvgviewbox `(int, get/set)`

*Use SVG ViewBox*

Use SVG ViewBox

Sets the viewbox for the svg files when `usepicture` is set to 1. If `usesvgviewbox` is set to 0, Max determines the viewbox; if set to 1, uses the viewbox flag supplied by the svg file.

Default: `0`

## See Also

- [live.tab](live.tab.md)
- [umenu](umenu.md)
