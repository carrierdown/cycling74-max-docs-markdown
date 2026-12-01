# jit.ameba

**Module:** jit · **Category:** Jitter Special FX

> Downsample/upsample with non-obvious results

The `jit.ameba` object began life as a completely failed attempt at a linear interpolation object. As the Oblique Strategies say, "Honor thy error as a hidden intention." If you're interested in linear interpolation objects, try the `jit.plur` object. Otherwise, please enjoy the mess.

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

### gain `(float, get/set)`

*Gain*

Gain scaling factor

The overall gain scaling factor (default = 1.)

### mode `(int, get/set)`

*Saturation Mode*

Color handling mode

Color handling mode (default = 0 (wrap)) 0 = wrap: Values that exceed the limits are wrapped around to the opposite limit with a modulo operation. (256 wraps to 0, 257 wraps to 1, and -1 wraps to 255, -2 wraps to 254, etc.) 1 = clip: Values are limited not to exceed min or max. (E.g. numbers greater than 255 are set to 255, and numbers less than 0 are set to 0.) 2 = fold: Values that exceed the limits are folded back in the opposite direction. (256 is folded back to 254, 257 is folded back to 253, and -1 is folded back to 1, -2 to 2, etc.)

Values:
- `Wrap` — TEXT_HERE
- `Clip` — TEXT_HERE
- `Fold` — TEXT_HERE

### x `(int, get/set)`

*X Interval*

Horizontal quantization

The number of cells used for horizontal quantization (default = 1)

### y `(int, get/set)`

*Y Interval*

Vertical quantization

The number of cells used for vertical quantization (default = 1)

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.op](jit.op.md)
- [jit.plur](jit.plur.md)
