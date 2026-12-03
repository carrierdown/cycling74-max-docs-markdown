# jit.coerce

**Module:** jit · **Category:** Jitter Data

> Coerce a matrix into different types/planecount

Coerces a matrix into different types/planecount without copying data (sometimes called "header munging"). This may be useful for treating integers as floating point data and vice versa, or treating a four-plane char matrix as a single plane long matrix.

In order to function the object requires both `type` and `planecount` provided as box arguments. Similar to `jit.submatrix`, jit.coerce only outputs a reference matrix and does not create a separate memory allocation. To use the resulting reference matrix with some jitter objects such as jit.cellblock, you may need to pass the output into another `jit.matrix` object first.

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

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.pack](jit.pack.md)
- [jit.unpack](jit.unpack.md)
- [jit.submatrix](jit.submatrix.md)
