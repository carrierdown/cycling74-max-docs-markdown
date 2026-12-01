# jit.dimmap

**Module:** jit · **Category:** Jitter Data

> Remap and/or invert matrix dimensions

Provides remapping and/or inversion of matrix dimensions. Similar to the `jit.transpose` object, however any dimension may be mapped to any other dimension as well as inverted. Note that the input to output map may not contain any duplicates. Redundant dimensions of size 1 may be inserted by using a map value of -1 at the corresponding dimension index.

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

## Attributes

### invert `(int, size 32, get/set)`

*Dimension Invert*

Invert dimension array

Invert dimension flag array (default = all zero)

### map `(int, size 32, get/set)`

*Dimension Map*

Input-to-output dimension map

Input to output dimension map (default = 0 1 2... 31)

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.transpose](jit.transpose.md)
