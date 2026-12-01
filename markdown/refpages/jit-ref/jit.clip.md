# jit.clip

**Module:** jit · **Category:** Jitter Math

> Limit data to a range

Limits matrix values to a range specified the object's `min` and `max` attributes.

**Tags:** Jitter, Jitter Math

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

### max `(float, get/set)`

*Maximum*

Maximum value

The maximum value above which clipping occurs (default = 1.)

### min `(float, get/set)`

*Minimum*

Minimum value

The minimum value below which clipping occurs (default = 0.)

## See Also

- [jit.3m](jit.3m.md)
- [jit.op](jit.op.md)
