# jit.rubix

**Module:** jit · **Category:** Jitter Spatial

> Reorder grid of rectangles

`jit.rubix` segments a matrix into a grid of rectangular cells whose cells can be reordered, flipped both horizontally and vertically, frozen, and filled with a single color value derived from a cell in the grid area (monochromatic).

**Tags:** Jitter, Jitter Spatial

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `colrot column number-of-cells`

Rotate a column by a number of cells

Rotates the column specified by *column* the number of cells specified by *rotate-cells*.

### `freeze column row 0/1`

Freeze a cell's contents

Toggles the freeze flag for the cell specified by *column row*. If set, the cell's contents will be frozen.

### `hflip column row 0/1`

Flip a cell horizontally

Toggles the horizontal flip flag for the cell specified by *column row*. If set, the cell's contents will be flipped horizontally.

### `mono column row 0/1`

Fill the cell with the upper left corner cell's color

Toggles the mono flag for the cell specified by *column row*. If set, the cell's contents will be all the same value as the upper left most value in cell.

### `nomono column row 0/1`

Disable mono mode for a cell

Toggles the nomono flag for the cell specified by *column row*. If set, the cell's contents will not be monochromatic even if probmono has a non-zero value.

### `reset`

Replace and reorient all cells

Places all cells in their original position and orientation.

### `rowrot row number-of-cells`

Rotate a row by a number of cells

Rotates the row specified by *row* the number of cells specified by *number-of-cells*.

### `setcell output-column output-row input-column input-row`

Map an input cell to another location

Maps the input cell specified by *input-column input-row* to the output cell specified by *output-column* and *output-row*.

### `vflip column row 0/1`

Vertically flip a cell's contents

Toggles the vertical flip flag for the cell specified by *column row*. If set, the cell's contents will be flipped vertically.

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

### cols `(int, get/set)`

*Cols*

Number of columns

The number of columns (default = 1)

### dots `(int, get/set)`

*Dots*

Dot render flag

Dot render flag (default = 0) When the flag is set, dot rendering is used.

### prob `(float, get/set)`

*Prob*

Probability that a rectangular section will update with new data

The probability that a rectangular section will update with new data (default = 1.)

### probmono `(float, get/set)`

*Prob Mono*

Probability that a rectangular section will be monochromatic

The probability that a rectangular section will be monochromatic (default = 0.)

### rows `(int, get/set)`

*Rows*

Number of rows

The number of rows (default = 1)

## See Also

- [jit.glue](jit.glue.md)
- [jit.resamp](jit.resamp.md)
- [jit.scissors](jit.scissors.md)
- [jit.tiffany](jit.tiffany.md)
