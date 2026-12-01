# jit.la.diagproduct

**Module:** jit · **Category:** Jitter Math

> Calculate the product across the main diagonal

`jit.la.diagproduct` calculates the product across the main diagonal of a given input matrix, and send the result out the leftmost outlet. The input matrices must be 1-plane or 2-plane matrices of the type `float32` or `float64`. If a 2-plane matrix is used, it is assumed that the data is from the set of complex numbers and the output product is a `list` of 2 floating point values. The first element is the real component and the second element is the imaginary component.

**Tags:** Jitter, Jitter Math

## Inlets

- **0** (matrix): in

## Outlets

- **0** (float/list): diagproduct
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

## See Also

- [jit.la.determinant](jit.la.determinant.md)
- [jit.la.inverse](jit.la.inverse.md)
- [jit.la.mult](jit.la.mult.md)
- [jit.la.trace](jit.la.trace.md)
- [jit.la.uppertri](jit.la.uppertri.md)
