# jit.rgb2luma

**Module:** jit · **Category:** Jitter Colorspace

> Converts RGB to monochrome (luminance)

`jit.rgb2luma` converts a 4-plane char ARGB (alpha, red, green, blue) matrix into a 1-plane char monochrome matrix containing the luminosity of the original matrix using the equation L = (.299 * R value) + (.587 * G value) + (.114 * B value).

**Tags:** Jitter, Jitter Colorspace

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### ascale `(float, get/set)`

*Alpha Scale*

Alpha scaling factor

The alpha scaling factor (default = 0.)

### bscale `(float, get/set)`

*Blue Scale*

Blue scaling factor (default = 0.114)

The blue scaling factor (default = 0.114)

### gscale `(float, get/set)`

*Green Scale*

Green scaling factor (default = 0.587)

The green scaling factor (default = 0.587)

### rscale `(float, get/set)`

*Red Scale*

Red scaling factor (default = 0.299)

The red scaling factor (default = 0.299)

## See Also

- [jit.colorspace](jit.colorspace.md)
- [jit.hue](jit.hue.md)
- [jit.hsl2rgb](jit.hsl2rgb.md)
- [jit.rgb2hsl](jit.rgb2hsl.md)
- [jit.traffic](jit.traffic.md)
