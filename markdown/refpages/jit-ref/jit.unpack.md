# jit.unpack

**Module:** jit · **Category:** Jitter Data

> Make multiple single plane matrices out of a multiplane matrix

The `jit.unpack` object splits one N-plane matrix into N single-plane matrices. This is useful for splitting one ARGB matrix into separate alpha, red, green, and blue matrices, and similar types of splitting.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in

## Outlets

- **0** (matrix): out
- **1** (matrix): out2
- **2** (matrix): out3
- **3** (matrix): out4
- **4** (matrix): dumpout

## Arguments

### planecount `int`

Number of planes

The number of planes in the input matrix and the number of single plane matrix outlets for the `jit.unpack` object (default = 4).

## Messages

### `anything`

Forwards MOP Attribute messages to the underlying outputs

The `anything` message forwards any MOP Attribute messages to the underlying outputs -- e.g. out1_dim, out1_name, out1_planecount, out1_type.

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

### jump `(int, size 32, get/set)`

*Jump*

Jump planes

Number of planes to grab from input matrix (default = all ones)

### offset `(int, size 32, get/set)`

*Offset*

Input plane offset

Offset into input matrix (default = 0 1 2... 31)

## See Also

- [jit.coerce](jit.coerce.md)
- [jit.concat](jit.concat.md)
- [jit.pack](jit.pack.md)
- [jit.split](jit.split.md)
