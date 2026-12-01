# jit.la.inverse

**Module:** jit · **Category:** Jitter Math

> Calculate the inverse of a matrix

`jit.la.inverse` calculates the inverse with respect to multiplication of a given input matrix. The input matrices must be 1-plane or 2-plane matrices of the type `float32` or `float64`. If a 2-plane matrix is used, it is assumed that the data is from the set of complex numbers.

**Tags:** Jitter, Jitter Math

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

*Thresh*

Zero threshold value

The threshold value beneath which the absolute value of the result of internal calculations are considered to be equal to zero (default = 0.000000001)

## See Also

- [jit.la.determinant](jit.la.determinant.md)
- [jit.la.diagproduct](jit.la.diagproduct.md)
- [jit.la.inverse](jit.la.inverse.md)
- [jit.la.mult](jit.la.mult.md)
- [jit.la.trace](jit.la.trace.md)
- [jit.la.uppertri](jit.la.uppertri.md)
