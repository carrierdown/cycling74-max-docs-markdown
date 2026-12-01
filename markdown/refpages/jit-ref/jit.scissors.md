# jit.scissors

**Module:** jit · **Category:** Jitter Data

> Cut up a matrix into evenly spaced sub matrices

`jit.scissors` takes a single matrix and cuts it into uniform rectangular regions, outputting each one out a separate outlet as a new matrix.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `anything`

Forwards MOP Attribute messages to the underlying outputs

The `anything` message forwards any MOP Attribute messages to the underlying outputs -- e.g. out1_dim, out1_name, out1_planecount, out1_type.

## Jitter Messages

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### columns `(int, get/set)`

*Columns*

Number of columns

The number of columns to split the input matrix into (default = 1) If you specify the `columns` attribute in the object box, The number of outlets will be equal to the number of rows multiplied by the number of columns. If you change the `rows`* `columns` attributes later, the size of the split regions will change, but the number of outlets will not change.

### rows `(int, get/set)`

*Rows*

Number of rows

The number of rows to split the input matrix into (default = 1) If you specify the `columns` attribute in the object box, The number of outlets will be equal to the number of rows multiplied by the number of columns. If you change the `rows`* `columns` attributes later, the size of the split regions will change, but the number of outlets will not change.

## See Also

- [jit.concat](jit.concat.md)
- [jit.demultiplex](jit.demultiplex.md)
- [jit.glue](jit.glue.md)
- [jit.matrix](jit.matrix.md)
- [jit.multiplex](jit.multiplex.md)
- [jit.split](jit.split.md)
