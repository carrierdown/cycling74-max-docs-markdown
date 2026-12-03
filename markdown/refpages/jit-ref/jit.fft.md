# jit.fft

**Module:** jit · **Category:** Jitter Analysis

> Perform a matrix-based FFT

Performs both the Fast Fourier Transform and Inverse Fast Fourier Transform on an input matrix. It requires that the input has two planes that represent complex numbers--plane 0 is the real component, and plane 1 is the imaginary component. Matrices of any size are supported; dimensions are not required to be powers of two. (Earlier versions of Max silently truncated each dimension down to the nearest power of two and left the remaining rows and columns untransformed.)

**Tags:** Jitter, Jitter Analysis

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

### inverse `(int, get/set)`

*Inverse*

Inverse transform calculation

Calculate inverse transform flag (default = 0)

## See Also

- [jit.convolve](jit.convolve.md)
- [jit.histogram](jit.histogram.md)
- [jit.op](jit.op.md)
