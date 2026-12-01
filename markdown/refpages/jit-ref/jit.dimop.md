# jit.dimop

**Module:** jit · **Category:** Jitter Spatial

> Downsample using operators across dimensions

Applies an operator to elements within a subregion, across one or more dimensions, downsampling the input matrix in the process.

For example, to downsample an incoming matrix to half the width and a quarter of the height, averaging all the values in each incoming 2 x 4 cell sub-region to a single output cell, use a `step` of 2 4, and an `op` of `avg`.

**Tags:** Jitter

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

### op `(symbol, get/set)`

*Operator*

Operator

The operator to be used in the downsampling process (default = avg).

Values:
- `avg` — TEXT_HERE
- `+` — TEXT_HERE
- `*` — TEXT_HERE
- `min` — TEXT_HERE
- `max` — TEXT_HERE

### step `(int, size 32, get/set)`

*Downsample Step Size*

Step size

Step size across each dimension (default = 1). A step size of -1 will span the entire dimension.

## See Also

- [jit.op](jit.op.md)
- [jit.planeop](jit.planeop.md)
- [jit.expr](jit.expr.md)
