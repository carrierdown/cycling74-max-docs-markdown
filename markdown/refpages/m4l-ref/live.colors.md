# live.colors

**Module:** m4l · **Category:** Live UI Objects

> Get the colors of the active Ableton Live Theme via a Max for Live device.

Get the [dynamic colors](dynamic_colors) from the active Ableton Live application color theme and use these color names to ensure compatibility between various Max objects and Ableton Live themes. These colors adapt dynamically to the active Live theme, eliminating the need to change RGBA values, since each color name is a token that references specific colors across Live themes. In Max 8.2 or later, you can change a Max object's color by setting dynamic colors using the color picker in the Max object's inspector window, instead of using live.colors.

**Tags:** Live, Live UI Objects

## Inlets

- **0**: Message in

## Outlets

- **0**: Color in RGBA Format (float numbers from 0. to 1.)
- **1**: Bang when the Live colors change

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `anything Color Name`

The dynamic color name in Live

Sends the color for `Color Name` from the `live.colors` object's left outlet in RGBA format (float numbers from 0. to 1.).

### `everything`

Report all current color RGBA values as a series of messages.

Sends all the available colors out the outlet as a series of messages. Each message consists of the color id followed by four floating-point values that describe the color scheme color in RGBA format (float numbers from 0. to 1.).

## See Also

- [dynamic_colors](dynamic_colors.md)
- [panel](panel.md)
- [colorpicker](colorpicker.md)
- [suckah](suckah.md)
