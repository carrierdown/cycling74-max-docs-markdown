# jit.brass

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Emboss image

Provides a quick and dirty embossing effect on an 4-plane char input matrix. You can specify the amount and direction of the emboss effect and apply an overall tint to the output matrix.

**Tags:** Jitter, Jitter Blur/Sharpen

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

### atint `(float, get/set)`

*Alpha Tint*

Alpha channel tinting

The amount of tinting to apply to the alpha channel (plane 0) (default = 0.)

### btint `(float, get/set)`

*Blue Tint*

Blue channel tinting

The amount of tinting to apply to the blue channel (plane 3) (default = 0.)

### gtint `(float, get/set)`

*Greeb Tint*

Green channel tinting

The amount of tinting to apply to the green channel (plane 2) (default = 0.)

### mask `(int, size 4, get/set)`

*Embossing Mask*

Embossing mask

The overall embossing mask (default = 0 0 0 0) The numbers in the list control the embossing amount for the four axes around each cell in the form *upperleft-to-lowerright* *top-to-bottom* *upperright-to-lowerleft* *across-the-middle*. Negative values will invert the direction of the effect.

### rtint `(float, get/set)`

*Red Tint*

Red channel tinting

The amount of tinting to apply to the red channel (plane 1) (default = 0.)

## See Also

- [jit.convolve](jit.convolve.md)
- [jit.op](jit.op.md)
