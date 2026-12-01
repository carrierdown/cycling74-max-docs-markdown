# jit.split

**Module:** jit · **Category:** Jitter Data

> Split a matrix into two matrices

`jit.split` takes a single matrix, divides it along a specified dimension at a specified point, and outputs the two resulting matrices.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): out2
- **2** (matrix): dumpout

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

### autoclear `(int, get/set)`

*Auto Clear*

Autoclear flag

Autoclear flag (default = 1) When the flag is set, the matrix is cleared following output.

### splitdim `(int, get/set)`

*Split Dim*

Dimension across which splitting occurs

The dimension across which splitting occurs. (default = 0)

### splitpoint `(int, get/set)`

*Split Point*

Split point

The point along the dimension specified by the `splitdim` attribute where the split occurs. (default = 1)

## See Also

- [jit.concat](jit.concat.md)
- [jit.demultiplex](jit.demultiplex.md)
- [jit.glue](jit.glue.md)
- [jit.matrix](jit.matrix.md)
- [jit.multiplex](jit.multiplex.md)
- [jit.scissors](jit.scissors.md)
