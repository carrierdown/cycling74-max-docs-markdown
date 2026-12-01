# jit.sobel

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Sobel and Prewitt gradient edge detector

`jit.sobel` provides two different kinds of edge detection algorithms.

Both implemented edge detection modes use 3x3 convolution kernels to compute a 2-dimensional spatial gradient of an incoming matrix, brightening features with "high spatial frequency" -- a large amount of change from cell to cell -- and darkening features with less change. The Sobel detector is fairly good at detecting edges in all directions, while the Prewitt is more biased toward edges running vertically and horizontally along the matrix frame.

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

### mode `(int, get/set)`

*Mode*

Detection mode

The detection mode. (default = 0 (Sobel)) 0 = Sobel 1 = Prewitt

### thresh `(float, get/set)`

*Threshold*

Threshold

The threshold below which matrix values are set to 0. (default = 0.)

## See Also

- [jit.brass](jit.brass.md)
- [jit.qt.effect](jit.qt.effect.md)
- [jit.robcross](jit.robcross.md)
