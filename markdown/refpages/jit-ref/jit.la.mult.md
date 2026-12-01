# jit.la.mult

**Module:** jit · **Category:** Jitter Math

> True matrix multiplication

`jit.la.mult` calculates the matrix product of two input matrices (as opposed to multiplication performed by the `jit.op` object, which is *pointwise* multiplication). The input matrices must be 1-plane or 2-plane matrices of the type `float32` or `float64`. If a 2-plane matrix is used, it is assumed that the data is from the set of complex numbers.

**Tags:** Jitter, Jitter Math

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

## See Also

- [jit.la.determinant](jit.la.determinant.md)
- [jit.la.diagproduct](jit.la.diagproduct.md)
- [jit.la.inverse](jit.la.inverse.md)
- [jit.la.trace](jit.la.trace.md)
- [jit.la.uppertri](jit.la.uppertri.md)
- [jit.op](jit.op.md)
