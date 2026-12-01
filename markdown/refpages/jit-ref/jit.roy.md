# jit.roy

**Module:** jit · **Category:** Jitter Special FX

> Convert image to halftone image

`jit.roy` is a halftone screen emulator. It takes an input matrix and splits it into a grid. Each element in the grid is then replaced by regions of a second matrix based on the mean value of each slot in the grid.

The second matrix (which defines the halftone screen) is a series of submatrices set next to one another along a horizontal axis. These matrices replace regions of the first matrix in ascending order.

**Tags:** Jitter, Jitter Special FX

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

## Attributes

### shades `(int, get/set)`

*Shades*

Number of shades in the halftone matrix

The number of shades present in the halftone matrix (i.e. the number of regions to split the matrix into as individual halftone images) (default = 11)

### x `(int, get/set)`

*X*

Width of each halftone screen

The width of each halftone screen (default = 8)

### y `(int, get/set)`

*Y*

Height of each halftone screen

The height of each halftone screen (default = 8)

## See Also

- [jit.eclipse](jit.eclipse.md)
- [jit.hatch](jit.hatch.md)
