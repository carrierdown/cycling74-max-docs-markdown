# jit.spill

**Module:** jit · **Category:** Jitter Lists

> Unroll a matrix into a list

`jit.spill` outputs matrix values as a Max list, starting from a specified offset. The object will only wrap around two dimensions.

**Tags:** Jitter, Jitter Lists

## Inlets

- **0** (matrix): in

## Outlets

- **0** (list): spill
- **1** (list): spill

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### listlength `(int, get/set)`

*List Length*

Output list length

The length of the output list (default = 128)

### offset `(int, size 32, get/set)`

*Offset*

x/y offsets from the start of matrix

The x and y offsets from the start of matrix (default = 0 0)

### plane `(int, get/set)`

*Plane*

Plane whose values will be reported

The plane whose values will be reported (default = 0)

## See Also

- [jit.fill](jit.fill.md)
- [jit.iter](jit.iter.md)
- [jit.matrix](jit.matrix.md)
- [zl](zl.md)
