# jit.normalize

**Module:** jit · **Category:** Jitter Analysis

> Normalizes a matrix.

`jit.normalize` examines a `jit.matrix` and scales the minimum and maximum values to a normalized range.

**Tags:** Jitter, Jitter Analysis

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

### amp `(float, size 32, get/set)`

*Amp*

Amplitude to scale the normalized range

The amplitude to scale the normalized range. (default = 1)

### global `(int, get/set)`

*Global*

Global normalization flag

Flag to enable or disable global normalization across all planes. (default = 0)

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.bfg](jit.bfg.md)
