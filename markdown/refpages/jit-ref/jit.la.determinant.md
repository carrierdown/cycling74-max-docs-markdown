# jit.la.determinant

**Module:** jit · **Category:** Jitter Math

> Calculate the determinant of a matrix

`jit.la.determinant` calculates the determinant of a given input matrix, and send the result out the leftmost outlet. The input matrices must be 1-plane or 2-plane matrices of the type `float32` or `float64`. If a 2-plane matrix is used, it is assumed that the data is from the set of complex numbers and the output product is a `list` of 2 floating point values. The first element is the real component and the second element is the imaginary component.

**Tags:** Jitter, Jitter Math

## Inlets

- **0** (matrix): in

## Outlets

- **0** (float/list): determinant
- **1** (float/list): dumpout

## Jitter Messages

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### thresh `(float, get/set)`

*Thresh*

Zero threshold value

The threshold value beneath which the absolute value of the result of internal calculations are considered to be equal to zero (default = 0.000000001)

## See Also

- [jit.la.diagproduct](jit.la.diagproduct.md)
- [jit.la.inverse](jit.la.inverse.md)
- [jit.la.mult](jit.la.mult.md)
- [jit.la.trace](jit.la.trace.md)
- [jit.la.uppertri](jit.la.uppertri.md)
