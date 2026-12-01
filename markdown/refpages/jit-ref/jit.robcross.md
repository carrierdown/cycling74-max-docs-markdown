# jit.robcross

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Robert's Cross edge detection

`jit.robcross` implements the Robert's Cross method of edge detection.

This particular edge detector uses a 2x2 convolution kernel to compute a 2-dimensional spatial gradient of an incoming matrix, brightening features with "high spatial frequency" -- a large amount of change from cell to cell -- and darkening features with less change.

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

### thresh `(float, get/set)`

*Threshold*

Edge detection threshold

Edge detection threshold (default 0.). Cell values below this threshold are set to 0.

## See Also

- [jit.brass](jit.brass.md)
- [jit.qt.effect](jit.qt.effect.md)
- [jit.sobel](jit.sobel.md)
