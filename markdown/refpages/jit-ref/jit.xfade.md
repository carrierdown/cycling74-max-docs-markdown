# jit.xfade

**Module:** jit · **Category:** Jitter Compositing

> Crossfade between 2 matrices

Use the `jit.xfade` object to crossfade between two matrices. A crossfade value of 0. results in output values equivalent to the left input values, while a crossfade value of 1.0 results in output values equivalent to the right input matrix.

**Tags:** Jitter, Jitter Compositing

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

### xfade `(float, get/set)`

Crossfade amount

The crossfade amount. A crossfade value of 0. (the default) results in output values equivalent to the left input values, while a crossfade value of 1.0 results in output values equivalent to the right input matrix.

## See Also

- [jit.alphablend](jit.alphablend.md)
- [jit.op](jit.op.md)
