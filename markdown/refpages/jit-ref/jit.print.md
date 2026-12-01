# jit.print

**Module:** jit · **Category:** Jitter Utilities

> Print a matrix in the Max Console

Use the `jit.print` object to print values for small matrices display and display them in the Max Console. For larger matrices, use `jit.fprint` which prints its contents to a file.

Delimiters may be set for plane, column and row. Dimensions are delimited by <DIM N>, where N = the current dimension.

**Tags:** Jitter, Jitter Utilities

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

### coldelim `(symbol, get/set)`

*Column Delimiter*

Column delimiter

TEXT_HERE

### fieldwidth `(int, get/set)`

*Field Width*

Number of characters to display per cell

TEXT_HERE

### info `(int, get/set)`

*Info*

Information mode

Information mode (default = 0 (matrix, no info)) 0 = display matrix contents, no info 1 = display matrix info and contents 2 = display matrix into only

### mode `(int, get/set)`

*Mode*

Character display mode

Character display mode (default = 0 (decimal)) 0 = decimal 1 = hexadecimal (used for `char` and `long` matrices only) 2 = ascii (used for `char` matrices only)

### planedelim `(symbol, get/set)`

*Plane Delimiter*

Plane delimiter

TEXT_HERE

### precision `(int, get/set)`

*Precision*

Floating-point precision characters

TEXT_HERE

### rowdelim `(symbol, get/set)`

*Row Delimiter*

Row delimiter

TEXT_HERE

### title `(symbol, get/set)`

*Title*

Matrix display title

TEXT_HERE

### zeropad `(int, get/set)`

*Zero Pad*

Zero padding flag

Zero padding flag (default = 0) When the flag is set, empty display spaces in a matrix are filled with zeros.

## See Also

- [jit.fpsgui](jit.fpsgui.md)
- [jit.fprint](jit.fprint.md)
- [jit.matrixinfo](jit.matrixinfo.md)
