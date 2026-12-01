# suckah

**Module:** max · **Category:** U/I

> Get a pixel from the display

Creates a click-able area that returns an RGB color, or can accept any screen coordinates to get the RGB values of that pixel.

Note -- while [cmd]-clicking on the `suckah` when the patch is unlocked, the `suckah` sees itself.

**Tags:** Max

## Inlets

- **0**: Coordinates in

## Outlets

- **0**: RGBA list Out (0. -1.)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `list screen-x screen-y`

Output colors from screen coordinates

A list of two integers specifying x and y offset values from the upper left corner of the screen will cause the `suckah` object to report the color at the specified screen location in RGB format.

### `(mouse)`

Report a color beneath the object

Clicking on the `suckah` object causes it to report the color of the pixel at the current mouse position to be reported in RGB format (i.e., as a list of three ints).

## Attributes

### boundmode `(int, get/set)`

*Constrain Output to Object Bounds*

Constrain Output to Object Bounds

When enabled, the `suckah` object will only output color values within the bounds of the object's box. Coordinates outside of the object's bounds will be ignored.

Default: `0`

### compatibility `(int, get/set)`

*Output Old Style 0-255 Values*

Output color format

Toggles the output of the `suckah` object in old-style integer values in the range 0-255 (0) or 0.-1.0 floating-point values (1).

Default: `0`

### outputalpha `(int, get/set)`

*Output Alpha Value*

Alpha output flag

Toggles the output of 3-element RGB lists (0) or 4-element RGBA lists that include alpha channel values (1).

Default: `1`

## See Also

- [route](route.md)
- [sprintf](sprintf.md)
- [zl](zl.md)
