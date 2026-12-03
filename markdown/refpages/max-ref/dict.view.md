# dict.view

**Module:** max · **Category:** U/I

> View the contents of a dictionary

Use the `dict.view` object to view the contents of a dictionary.

**Tags:** Max, Dictionary

## Messages

### `bang`

Refresh the display

TEXT_HERE

### `dictionary name`

Display a dictionary

Display a dictionary.

### `expand level`

Set expand level

The word `expand`, when followed by a number, sets the display of `dict.view` to show the specified level of hierarchy. `expand 0` will collapse all levels; `expand 1` will expand only the first level, etc. When `expand` is followed by the name of a key associated with a sub-dictionary, `dict.view` will expand the associated dictionary. If multiple dictionaries are associated with the key argument to `expand` only the first one encountered will be expanded.

### `expandall ARG_NAME_0`

Show all levels

The word `expandall` expands `dict.view` to show all levels of all sub-dictionaries.

### `(mouse)`

Naviagate dictionary view

Clicking on a triangle will expand or collapse that element in the dictionary hierarchy. You can scroll the view of the dictionary using the mousewheel or trackpad or by clicking and dragging the scrollbar on the right.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the display color for even numbered rows using the RGBA format in the range 0. - 1.

### stripecolor `(float, size 4, get/set)`

*Background Color 2*

Background Color 2

Sets the display color for odd numbered rows using the RGBA format in the range 0. - 1.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the display color for text using the RGBA format in the range 0. - 1.

## See Also

- [dictionaries](dictionaries.md)
- [dict](dict.md)
- [dict.print](dict.print.md)
- [messageview](messageview.md)
