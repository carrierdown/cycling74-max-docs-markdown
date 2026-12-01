# attrui

**Module:** max · **Category:** U/I

> Inspect attributes

Use `attrui` object to inspect the attribute values of the object(s) it is connected to.

**Tags:** U/I

## Inlets

- **0**: Messages In

## Outlets

- **0**: Connect to Objects whose Attribute you Want to Explore
  When `attrui` is connected to an object, its menu reflects the attributes in that object. If connected to multiple objects, the menu contains attributes common to all objects.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int input`

Set attribute value

The currently selected attribute of all connected objects will be set to the `int` value.

### `float input`

Set attribute value

The currently selected attribute of all connected objects will be set to the `float` value.

### `list input`

Set attribute value

The currently selected attribute of all connected objects will be set to the `list` value.

### `anything input`

Set attribute value

The currently selected attribute of all connected objects will be set to the incoming value.

### `(mouse)`

Edit attribute values

Choose an attribute from the popup menu on the left half of `attrui` to inspect. Use the controls on the right half to view or change the attribute's value.

## Attributes

### align `(atom, get/set)`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### arrowcolor `(atom, get/set)`

TEXT_HERE

### attr `(symbol, get/set)`

*Inspected Attribute*

Inspected Attribute

Sets the name of the inspected attribute

Default: `nothing`

### attr_display `(int, get/set)`

*Attribute Display*

Attribute Display

Sets whether the attribute name or its label is displayed on the left side of the object

Default: `0`

Values:
- `Name` — TEXT_HERE
- `Label` — TEXT_HERE

### attrfilter `(symbol, size 64, get/set)`

*Attribute Filter*

Attribute Filter

The `attrfilter` attribute can contain one or more attribute names that determine the contents of the object's attribute selection popup menu. For example, if `attrfilter` is set to `bgcolor elementcolor` only those two attributes will appear in the menu. Send the message `attrfilter` with no arguments to show all attributes in the menu.

Default: `none`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### displaymode `(int, get/set)`

*Display Mode*

Display Mode

Configures the attribute value display

Default: `0`

Values:
- `Automatic` — Display is based on the attribute style
- `Single Number (int)` — Display is always a single number
- `Single Number (float)` — Display is always a single number
- `Multi Number (int)` — Display is always multiple numbers
- `Multi Number (float)` — Display is always multiple numbers
- `List` — Display is always a list text field
- `Color (RGBA)` — Display is always a color picker
- `Color (ARGB)` — Display is always a color picker
- `Checkbox` — Display is always a checkbox

### htricolor `(float, size 4, get/set)`

*Highlighted Triangle Color*

Highlighted Triangle Color

Set the highlighted triangle color (when the numbers are focused)

### lock `(int, get/set)`

*Lock Attribute*

Lock Attribute

When enabled, the selected attribute cannot be changed

Default: `0`

### menu_display `(int, get/set)`

*Menu Display*

Menu Display

Sets whether the attribute menu shows attribute names, labels, or both

Default: `0`

Values:
- `Label` — TEXT_HERE
- `Name` — TEXT_HERE
- `Label & Attribute` — TEXT_HERE

### orientation `(atom_long, get/set)`

*Orientation*

Orientation

Display `attrui` horizontally or vertically

Default: `0`

Values:
- `Horizontal` — TEXT_HERE
- `Vertical` — TEXT_HERE

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### paramonly `(int, get/set)`

*Show Only Object Parameters*

Show Only Object Parameters

When `paramonly` is enabled, only attributes of objects such as `gen~` and `rnbo~` that are defined with `param` objects are included in the attribute popup menu.

Default: `0`

### rounded `(atom, get/set)`

TEXT_HERE

### showcaption `(int, get/set)`

*Show Caption*

Show Caption

Display attribute label on mouse over

### showgetonly `(int, get/set)`

*Show Read-Only Attributes*

Show Read-Only Attributes

When enabled, attributes that cannot be changed are included in the object's popup menu and can be selected for display

Default: `0`

### storeinpreset `(int, get/set)`

*Store in Preset*

Store in Preset

Toggles on/off the ability to store an `attrui`'s data with the `preset` object or `pattrstorage`. The default is 1 (on).

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### text_width `(float, get/set)`

*Text Width*

Text Width

Set the with of the attribute name in horizontal mode. You can also click and drag in the middle line to change it.

Default: `100.`

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Set the text color

### textjustification `(int, get/set)`

*Text Justification*

Text Justification

Sets the attribute name text justification

Default: `0`

Values:
- `left` — TEXT_HERE
- `center` — TEXT_HERE
- `right` — TEXT_HERE

### tricolor `(float, size 4, get/set)`

*Triangle Color*

Triangle Color

Sets the color of the number box triangle

## See Also

- [dynamic_colors](dynamic_colors.md)
- [getattr](getattr.md)
- [pattr](pattr.md)
