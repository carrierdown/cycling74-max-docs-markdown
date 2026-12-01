# jit.iter

**Module:** jit · **Category:** Jitter Lists

> Iterate a matrix as lists or values

Iterates through all the cells of a matrix, sending a message or list for each cell out the object's left outlet. Output is one item per plane of data. A list of ints is sent out the middle outlet that containing the current cell coordinates.

**Tags:** Jitter, Jitter Lists

## Inlets

- **0** (matrix): in

## Outlets

- **0** (list): values
- **1** (list): coordinates
- **2** (list): dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### mode `(int, get/set)`

*Iteration Mode*

Traversal mode

Traversal mode (default = 0 (horizontal)) 0 = horizontal traversal 1 = vertical traversal

Values:
- `Horizontal Traversal` — TEXT_HERE
- `Vertical Traversal` — TEXT_HERE

## See Also

- [iter](iter.md)
- [jit.fill](jit.fill.md)
- [jit.matrix](jit.matrix.md)
- [jit.spill](jit.spill.md)
