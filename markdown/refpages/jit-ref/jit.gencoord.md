# jit.gencoord

**Module:** jit · **Category:** Jitter Generators

> Evaluate a procedural basis function graph

Generates spatial coordinates across a grid. The output matrix will contain coordinate dimensional values in each plane (eg. RGB == XYZ)

**Tags:** Jitter, Jitter Generators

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

### offset `(float, size 32, get/set)`

*Offset*

Dimensional offset

The dimensional offsets to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

### scale `(float, size 32, get/set)`

*Scale*

Dimensional scale factor

The dimensional scale factors to use for generating the spatial grid coordinates (only valid when an input matrix is not attached). (default = 0)

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.bfg](jit.bfg.md)
