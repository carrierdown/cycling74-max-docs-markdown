# jit.convolve

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Convolve two matrices

Computes the correlation between two matrices (an image and a kernel). For true convolution, rotate the kernel 180º. This may be used for typical image processing tasks like blurring, sharpening, and edge detection. By default, the convolution kernel is a 3 by 3 float32 matrix.

**Tags:** Jitter, Jitter Blur/Sharpen

## Inlets

- **0** (matrix): in
- **1** (matrix): in2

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

### boundmode `(int, get/set)`

*Boundary Mode*

Boundary handling mode

Boundary case handling mode (default = 0 (clip)) 0 = clip: cells which lie outside the domain of the input data will clip to the nearest cell within the domain of the input data (e.g. a convolution which would need to use cell (0,-1) would instead use cell (0,0)). 1 = wrap: cells which lie outside the domain of the input data will wrap via modulus arithmetic within the domain of the input data (e.g. a convolution on a 320 by 240 matrix which would need to use cell (0,-1) would instead use cell (0,239)). 2 = ignore: cells which lie outside the domain of the input data will not be used in calculating the convolution.

Values:
- `Clip` — TEXT_HERE
- `Wrap` — TEXT_HERE
- `Ignore` — TEXT_HERE

### origin `(int, size 2, get/set)`

*Origin*

Convolution kernel

The origin of the convolution kernel (default = 1 1)

## See Also

- [jit.fastblur](jit.fastblur.md)
- [jit.op](jit.op.md)
