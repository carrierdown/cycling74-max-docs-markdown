# colorpicker

**Module:** max · **Category:** System

> Select and output a color

The `colorpicker` object uses an Operating System color picker dialog that lets you choose a color to be output as a Max RGB color. On the Mac OS, the Color Picker dialog that lets you choose colors in several different color spaces--red-green-blue (RGB), hue-saturation-value (HSV), web-safe colors, and the nostalgia-inducing crayon mode. On Windows, you are presented with a standard color picker dialog, including a selection of basic colors, custom colors, a color swatch and numerical input for red-green-blue (RGB), hue-saturation-luminance (HSL)

**Tags:** Max, System

## Inlets

- **0**: bang opens picker, list sets initial color value

## Outlets

- **0**: List of RGB Color Values
  Out left outlet: a list of the RGBA or RGB color values that correspond to the color selected (the output format is set using the `compatibility` attribute.
- **1**: bang when mouse is released and when color window closes
  Out right outlet: A bang message is sent out the right outlet when the user releases their mouse after picking a color, and when the user closes the color window.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Open the color picker dialog

Same as double-clicking the object. See the entry for `(mouse)`.

### `list red green blue alpha?`

Set the selected color

A list of numbers can be used to set the RGB or RGBA color components of the default color that initially appears in the Color Picker dialog when it is opened. A list of four floating poing numbers in the range 0. - 1.0 will specify the default color in RGBA format. For compatibility, a list of three integers in the range 0 - 255 will specify the color in the old style RGB format.

### `(mouse)`

Open the color picker dialog

Double-clicking the object opens the Color Picker dialog box. If the patcher is unlocked, hold down the Command key on Macintosh or the Control key on Windows while double-clicking to open the dialog.

## Attributes

### compatibility `(int, get/set)`

*Output Old Style 0-255 Values*

Compatibility mode

Sets the output format used by the `colorpicker` object. When set to zero, the output will be in RGBA format (four floating point numbers in the range 0. - 1.0). Setting this attribute to 1 (the default) will output RGB format (three integer values in the range 0 - 255).

Default: `1`

### currentcolor `(float, size 4, get/set)`

*Picker Initial Color*

Picker Initial Color

Sets the initial color in the Color Picker dialog.

## See Also

- [dynamic_colors](dynamic_colors.md)
- [panel](panel.md)
- [swatch](swatch.md)
