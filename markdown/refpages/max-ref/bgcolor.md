# bgcolor

**Module:** max · **Category:** Patching

> Set background color

Set the background color of the patcher window. The `bgcolor` object's functionality is equivalent to a `brgb` message sent to `thispatcher`.

**Tags:** Max, Patching

## Inlets

- **0**: Red Value or list of RGB Values
- **1**: Green Value
- **2**: Blue Value
- **3**: Alpha Value (0.-1.)

## Arguments

### red `int` *(optional)*

Set the red value

A number in the range 0-255 sets the red value for the background color of the patcher.

### green `int` *(optional)*

Set the green value

A number in the range 0-255 sets the green value for the background color of the patcher.

### blue `int` *(optional)*

Set the blue value

A number in the range 0-255 sets the blue value for the background color of the patcher.

## Messages

### `bang`

Reset background to recent colors

`bang` will reset the patcher's background to the RGB values most currently received by `bgcolor`.

### `int red`

Set the red value

A number in the range 0-255 sets the red value of the patcher background color.

### `list red green blue`

Set the background color

A list of three numbers in the range 0-255 sets the background color of the patcher in RGB format.

### `ft3 alpha`

Set the alpha value

A floating-point number in the range 0.0 to 1.0 sets the alpha value of the patcher background color.

### `in1 green`

Set the green value

A number in the range 0-255 sets the green value of the patcher background color.

### `in2 blue`

Set the blue value

A number in the range 0-255 sets the blue value of the patcher background color.

### `set red green blue`

Set the background color

The word `set` followed by a list of three numbers in the range 0-255 sets the background color of the patcher in RGB format.

## See Also

- [dynamic_colors](dynamic_colors.md)
- [thispatcher](thispatcher.md)
