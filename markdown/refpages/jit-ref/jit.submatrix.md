# jit.submatrix

**Module:** jit · **Category:** Jitter Data

> Reference a sub-region of a matrix

Use the `jit.submatrix` object when you want to reference a sub region of an input matrix without copying data. Some objects, such as `jit.cellblock`, are unable to use the reference matrix, so it may be necessary to pass the output through another `jit.matrix` in certain cases.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### offset `(int, size 32, get/set)`

*Offset*

Dimension offset into input matrix

Dimension offset into input matrix (default = 0 for all dimensions)

## See Also

- [jit.coerce](jit.coerce.md)
- [jit.matrix](jit.matrix.md)
- [jit.scissors](jit.scissors.md)
