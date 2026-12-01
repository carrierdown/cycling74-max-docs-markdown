# jit.rgb2hsl

**Module:** jit · **Category:** Jitter Colorspace

> Convert RGB to HSL

`jit.hsl2rgb` converts a 4 plane matrix of ARGB (alpha, red, green, blue) data to AHSL (alpha, hue, saturation, lightness) data. An offset and a scaling factor can be applied to the hue, saturation, and lightness data individually.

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

### hoffset `(float, get/set)`

*Hue Offset*

Hue offset

The hue offset (default = 0.)

### hscale `(float, get/set)`

*Hue Scale*

Hue scaling

The hue scaling (default = 1.) Hue scaling values above 1. wrap to 0.

### loffset `(float, get/set)`

*Luminance Offset*

Lightness offset

The lightness offset (default = 0.)

### lscale `(float, get/set)`

*Luminance Scale*

Lightness scale

The lightness scale (default = 1.) Lightness scaling values above 1. clip to 1.

### soffset `(float, get/set)`

*Saturation Offset*

Saturation offset

The saturation offset (default = 0.)

### sscale `(float, get/set)`

*Saturation Scale*

Saturation scale

The saturation scale (default = 1.) Saturation scaling values above 1. clip to 1.

## See Also

- [jit.colorspace](jit.colorspace.md)
- [jit.hue](jit.hue.md)
- [jit.hsl2rgb](jit.hsl2rgb.md)
- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.traffic](jit.traffic.md)
