# tab

**Module:** max · **Category:** U/I

> Tab control

The `tab` can be used to create multiple button and multiple column displays and interfaces.

**Tags:** Max, U/I

## Inlets

- **0**: Messages in

## Outlets

- **0**: Item Index
- **1**: Item Symbol
- **2**: Idle Item Index

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output current tab value

`bang` message will retrigger the object's output.

### `int tab`

Select a tab, cause output

The number specifies a tab item to be sent out, and causes `tab` to display that item and send the index out the first outlet and the tab text out the second outlet. The items are numbered starting at 0. A tab can also be chosen with the mouse.

### `float tab`

Select a tab, cause output

Converted to `int`.

### `(mouse)`

Select a tab, cause output

Clicking on a tab button will highlight and set the selection and send the index out the first outlet and the tab text out the second outlet.

### `next`

Select the next tab, cause output

Selects the next index to the `tab` object and causes `tab` to display that item and send the new index out the first outlet and the tab text out the second outlet. If the last index is currently displayed, it wraps around to the first index.

### `prev`

Select the previous tab, cause output

Selects the previous index to the `tab` object and causes `tab` to display that item and send the new index out the first outlet and the tab text out the second outlet. If the first index is currently displayed, it wraps around to the last index.

### `set tab`

Select a tab with no output

The word `set`, followed by a number, specifies a tab item to be selected, and causes `tab` to display that item, but does not cause any output.

### `setsymbol tab`

Select a tab by name with no output

The word `setsymbol`, followed by a symbol that specifies a tab item, causes `tab` to display that item but does not send output.

### `symbol tab name`

Select a tab by name

The word `symbol`, followed by a symbol that specifies a tab item, causes `tab` to display that item and send the index out the first outlet and the tab text out the second outlet.

## Attributes

### activesafe `(int, get/set)`

*Protect Active Tab From Truncation*

Prevent text truncation

When set to one, protects the currently active tab from text truncation.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the `tab` objet in RGBA format.

### border `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### borderoncolor `(atom, get/set)`

TEXT_HERE

### button `(int, get/set)`

*Button Mode*

Button mode

Toggles button mode for the `tab` object.

Default: `0`

### clicktabcolor `(atom, get/set)`

TEXT_HERE

### clicktextcolor `(atom, get/set)`

TEXT_HERE

### colorselectedtext `(int, get/set)`

*Use Color for Text*

Use Contrasting Color for Selected Text

Toggles the coloring of a contrasting text color for selected and unselected text. When enabled, the selected text color is set using the `htabcolor` attribute, and the unselected text color is set using the `tabcolor` attribute.

Default: `0`

### contrastactivetab `(int, get/set)`

*Contrasting Text Color*

se Contrasting Color for Selected Tab

Toggles the use of a contrasting tab color.

Default: `1`

### fadetime `(atom, get/set)`

TEXT_HERE

### fadeunselect `(atom, get/set)`

TEXT_HERE

### gradient `(float, get/set)`

*Gradient*

Gradient

Toggles the application of a gradient effect to the tab buttons.

Default: `0.`

### hovertabcolor `(atom, get/set)`

TEXT_HERE

### hovertextcolor `(atom, get/set)`

TEXT_HERE

### htabcolor `(float, size 4, get/set)`

*Tab Color (Selected)*

Tab Color (Selected)

Sets the color of the selected tab in RGBA format. The `htabcolor` attribute is mapped to the `color` style color.

### htextcolor `(atom, get/set)`

TEXT_HERE

### margin `(int, get/set)`

*Text Margin*

Text margin

Sets the text margin, in pixels, for tab text.

Default: `4`

### mode `(int, get/set)`

*Spacing Mode*

Tab layout mode

Sets the text tab layout mode. The modes are: 0 separate tab entries are equally spaced. This is the default. 1 separate tab entries are proportionally spaced according to the text. Note: to add multiple words, use the backslash before a space (e.g. "one\ down")

Default: `0`

Values:
- `Equal Spaced` — TEXT_HERE
- `Proportional` — TEXT_HERE

### multiline `(int, get/set)`

*Allow Multiple Lines*

Multi-line mode

Toggles allowing multiple lines of text in a tab. When set, you can resize the object to create multicolumn displays.

Default: `1`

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

*Round-ness of Tab Corners*

Rounded tab radius

Sets the radius, in pixels for the `tab` object.

Default: `8.`

### segmented `(int, get/set)`

*Segmented*

Segmented

TEXT_HERE

Default: `0`

### spacing_x `(float, get/set)`

*Horizontal Spacing*

Horizontal spacing

Sets the horizontal spacing for the `tab` object in pixels.

Default: `4.`

### spacing_y `(float, get/set)`

*Vertical Spacing*

Vertical spacing

Sets the vertical spacing for the `tab` object in pixels.

Default: `4.`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### tabcolor `(float, size 4, get/set)`

*Tab Color (Unselected)*

Unselected tab color

Sets the tab color for unselected items in RGBA format. The `tabcolor` attribute is mapped to the `elementcolor` style color.

### tabs `(symbol, get/set)`

*Tab Items*

Tab text

Sets the tab text for each tab in the `tab` object.

Default: `one two three`

### textcolor `(float, size 4, get/set)`

*Text Color*

Unselected tab text color

Sets the text color for the `tab` object when the tab is unselected in RGBA format. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

### truncate `(int, get/set)`

*Text Truncation*

Text Truncation

Sets the truncation to be applied to tab text

Default: `1`

Values:
- `No truncation` — TEXT_HERE
- `Truncate from the right` — TEXT_HERE
- `Truncate from the middle` — TEXT_HERE

### valign `(int, get/set)`

*Tab Vertical Alignment*

Tab Vertical Alignment

Sets the vertical alignment for tabs

Default: `1`

Values:
- `Top` — TEXT_HERE
- `Center` — TEXT_HERE
- `Bottom` — TEXT_HERE

## See Also

- [matrixctrl](matrixctrl.md)
- [pictctrl](pictctrl.md)
- [pictslider](pictslider.md)
- [textbutton](textbutton.md)
- [ubutton](ubutton.md)
