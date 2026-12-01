# jit.findbounds

**Module:** jit · **Category:** Jitter Analysis

> Locate bounding dimensions for a value range

Scans a matrix for values in the range [ `min`, `max`] and sends out the minimum and maximum points that contain those values. The minimum point is sent as a list out the leftmost outlet, and the maximum point is sent as a list out the second outlet. If both points are all -1 values, then there are no points within the range.

**Tags:** Jitter, Jitter Analysis

## Inlets

- **0** (matrix): in

## Outlets

- **0** (list): min bounds
- **1** (list): max bounds
- **2** (list): dumpout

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

### boundmax `(int, size 32, get)`

*Bounding Box Maximum*

Maximum bounding point

The maximum bounding point

### boundmin `(int, size 32, get)`

*Bounding Box Minimum*

Minimum bounding point

The minimum bounding point

### max `(float, size 32, get/set)`

*Maximum*

Maximum search value

The maximum value to search for (default = all 0.)

### min `(float, size 32, get/set)`

*Minimum*

Minimum search value

The minimum value to search for (default = all 0.)

## See Also

- [jit.3m](jit.3m.md)
- [jit.op](jit.op.md)
