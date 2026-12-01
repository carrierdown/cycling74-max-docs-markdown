# jit.thin

**Module:** jit · **Category:** Jitter Data

> Remove redundant dimensions of size 1

The `jit.thin` object removes redundant dimensions of size 1.

Example: a 320 x 240 x 1 matrix will be converted to a 320 x 240 matrix, and a 10 x 1 x 1 x 2 x 1 x 4 matrix will be converted to a 10 x 2 x 4 matrix. Redundant dimensions of size 1 may be inserted using the `jit.dimmap` object.

**Tags:** Jitter, Jitter Data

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

## See Also

- [jit.concat](jit.concat.md)
- [jit.dimmap](jit.dimmap.md)
- [jit.matrix](jit.matrix.md)
- [jit.split](jit.split.md)
