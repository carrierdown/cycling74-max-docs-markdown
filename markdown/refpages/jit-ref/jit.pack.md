# jit.pack

**Module:** jit · **Category:** Jitter Data

> Make a multiplane matrix out of single plane matrices

The `jit.pack` object merges N single-plane matrices to make one N-plane matrix. This is useful for combining separate alpha, red, green, and blue matrices to make one ARGB matrix, and similar types of merging.

**Tags:** Jitter, Jitter Data

## Inlets

- **0** (matrix): in
- **1** (matrix): in2
- **2** (matrix): in3
- **3** (matrix): in4

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Arguments

### planecount `int`

Number of planes

The number of planes in the input matrix and the number of single plane matrix inlets for the `jit.unpack` object.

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

### index `(int, get/set)`

*Index*

Alias to *plane* attribute flag

Alias to the *plane* attribute for backwards compatibility. This attribute is only useful from Javascript or Java, the Max object inlet sets this attribute automatically.

### jump `(int, size 32, get/set)`

*Jump*

Jump planes

Number of planes to grab from input matrix (default = all ones)

### offset `(int, size 32, get/set)`

*Offset*

Input plane offset

Plane offset into input matrix (default = all zero)

### plane `(int, get/set)`

*Plane*

Target plane

Output matrix plane to which input is written. This attribute is only useful from Javascript or Java, since the Max object inlet sets this attribute automatically.

## See Also

- [jit.coerce](jit.coerce.md)
- [jit.concat](jit.concat.md)
- [jit.split](jit.split.md)
- [jit.unpack](jit.unpack.md)
