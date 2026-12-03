# jit.fill

**Module:** jit · **Category:** Jitter Lists

> Fill a matrix with a list

Fills one plane of a named matrix with the values of a list received in its left inlet. The `offset` and `plane` attributes determine the cells to be filled. Upon completion, the `jit.fill` object sends a `bang` message out its left outlet. The object can only reference one plane per list, and it will only fill up to 2 dimensions.

**Tags:** Jitter, Jitter Lists

## Inlets

- **0**: list

## Outlets

- **0**: bang when done
- **1**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int`

Load the cell at the current offset

Fills the cell at the current offset with an `int` value

### `float`

Load the cell at the current offset

Fills the cell at the current offset with a `float` value

### `list`

Load cells with list contents

Fills the cells beginning at the current offset with list values

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### matrix_name `(symbol, get/set)`

*Matrix Name*

Target matrix

The name of target matrix

### plane `(int, get/set)`

*Plane*

Matrix plane

The plane in matrix to be filled (default = 0)

### offset `(int, size 32, get/set)`

*Offset*

Dimension offset

The dimension offset into matrix to be filled (default = all zero)

## See Also

- [jit.iter](jit.iter.md)
- [jit.matrix](jit.matrix.md)
- [jit.spill](jit.spill.md)
- [zl](zl.md)
