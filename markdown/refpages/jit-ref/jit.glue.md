# jit.glue

**Module:** jit · **Category:** Jitter Data

> Glue many matrices into one

Composites multiple input matrices together as if they were rectangular pieces of a whole.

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

### columns `(int, get/set)`

*Columns*

Number of columns

The number of columns to use when gluing the matrix together (default = 1) If you specify the `columns` attribute in the object box, The number of inlets will be equal to the number of rows multiplied by the number of columns. If you change the `rows`* `columns` attributes later, the size of the split regions will change, but the number of inlets will not change.

### syncinlet `(int, get/set)`

Inlet number to force a new composite

The inlet number which will cause the `jit.glue` object to output a new composite matrix when a matrix is received at the specified inlet (default = 0) A value of -1 will cause the object to output a new matrix in response to a matrix received at **all** inlets

### rows `(int, get/set)`

*Rows*

Number of rows

The number of rows to use when gluing the matrix together (default = 1) If you specify the `rows` attribute in the object box, The number of inlets will be equal to the number of rows multiplied by the number of columns. If you change this value later you will change the compositing effect, but the number of inlets will not change.

## See Also

- [jit.concat](jit.concat.md)
- [jit.demultiplex](jit.demultiplex.md)
- [jit.matrix](jit.matrix.md)
- [jit.multiplex](jit.multiplex.md)
- [jit.scissors](jit.scissors.md)
- [jit.split](jit.split.md)
