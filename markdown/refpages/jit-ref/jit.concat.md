# jit.concat

**Module:** jit · **Category:** Jitter Data

> Concatenate two matrices

Accepts two matrices as input, and sends a single concatenated matrix out.

**Tags:** Jitter, Jitter Data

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

### autoclear `(int, get/set)`

*Automatically Clear*

Clear following output

Matrix clear following output flag (default = 1)

### concatdim `(int, get/set)`

*Dimension to Concatenate*

Concatenation dimension

The dimension across which concatenation occurs (default = 0)

### mode `(int, get/set)`

*Concatenation Order Mode*

Concatenation order

Concatenation order flag (default = 0) 0 = append the matrix entering the right inlet to the matrix entering the left inlet 1 = append the matrix entering the left inlet to the matrix entering the right inlet

Values:
- `Append Right to Left` — TEXT_HERE
- `Append Left to Right` — TEXT_HERE

### truncate `(int, get/set)`

*Truncate*

Matrix truncation

Matrix truncation flag (default = 1) When the flag is set, the right input's dimensions are truncated to the left input's dimensions if the right dimensions are greater than the left for all dimensions except the concatenation dimension.

## See Also

- [jit.demultiplex](jit.demultiplex.md)
- [jit.glue](jit.glue.md)
- [jit.matrix](jit.matrix.md)
- [jit.multiplex](jit.multiplex.md)
- [jit.scissors](jit.scissors.md)
- [jit.split](jit.split.md)
