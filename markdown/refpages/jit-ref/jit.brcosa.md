# jit.brcosa

**Module:** jit · **Category:** Jitter Colorspace, Jitter Special FX

> Adjust image brightness/contrast/saturation

Permits you to simultaneously adjust an image's brightness, contrast and saturation. This is useful for achieving a variety of color effects.

**Tags:** Jitter, Jitter Colorspace, Jitter Special FX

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

### brightness `(float, get/set)`

*Brightness*

Brightness

Brightness (default = 1.) Values below 1. (to 0.) reduce brightness, while values above 1. increase it. 1. represents no change.

### contrast `(float, get/set)`

*Contrast*

Contrast

Contrast (default = 1.) Values below 1. (to 0.) decrease contrast, bringing the image closer to grey (which represents the average luminance of the image frame). Values above 1.0 increase contrast. 1.0 represents no change. Negative values affect a color inversion, but with similar results.

### saturation `(float, get/set)`

*Saturation*

Saturation

Saturation (default = 1.) Values below 1. (to 0.) decrease saturation, bringing the image closer to greyscale. Values above 1. increase saturation. 1. represents no change. Negative values affect a color inversion, but with similar results.

## See Also

- [jit.op](jit.op.md)
- [jit.scalebias](jit.scalebias.md)
- [jit.traffic](jit.traffic.md)
- [jit.qt.effect](jit.qt.effect.md)
