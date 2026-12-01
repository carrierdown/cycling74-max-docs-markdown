# jit.fluoride

**Module:** jit · **Category:** Jitter Special FX

> Add a neon glow

Provides an approximation of a neon glow effect. Individual cell values fade into a specified color as they approach a luminance value. Cell values greater than the luminance value fade to black. Values outside of a tolerance boundary are passed.

The `jit.fluoride` object can work on an input matrix in either greyscale or color, depending on the setting of its `mode` attribute.

**Tags:** Jitter, Jitter Special FX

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

### glow `(float, size 3, get/set)`

*Glow Color*

Glow color

The color of the glow in the form *red green blue* (default = 0. 1. 0.) All color values should be in the range 0.-1.

### lum `(float, get/set)`

*Luminosity*

Luminosity threshold

The luminosity threshold for the glow effect (default = 0.88)

### mode `(int, get/set)`

*Color Mode*

Output mode

Output mode setting (default = 0 (greyscale)) 0 = output is converted to greyscale after glow is applied 1 = output retains its color after glow is applied

Values:
- `Black and White` — TEXT_HERE
- `Color` — TEXT_HERE

### tol `(float, get/set)`

*Tolerance*

Tolerance level

Tolerance level (or width) of the color range affected by the glow (default = 0.2)

## See Also

- [jit.chromakey](jit.chromakey.md)
- [jit.lumakey](jit.lumakey.md)
