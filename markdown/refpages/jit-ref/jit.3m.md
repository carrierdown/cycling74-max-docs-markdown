# jit.3m

**Module:** jit · **Category:** Jitter Analysis

> Report min/mean/max values

Reports the minimum, mean, and maximum values for each plane of a given input matrix as lists of size ~~ planecount ~~, one value for each plane. The list of minimum values are sent out the left outlet of the object, the list of mean values are sent out the middle outlet, and the list of maximum values is sent out the right outlet.

**Tags:** Jitter, Jitter Analysis

## Inlets

- **0** (matrix): in

## Outlets

- **0** (list): min
- **1** (list): mean
- **2** (list): max
- **3** (list): dumpout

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

### max `(atom, size 32, get)`

*Maximum*

Maximum values (per plane)

Displays the list of maximum values (per plane) calculated from the most recent input matrix.

### mean `(atom, size 32, get)`

*Mean*

Mean values (per plane)

Displays the list of mean values (per plane) calculated from the most recent input matrix.

### min `(atom, size 32, get)`

*Minimum*

Minimum values (per plane)

Displays the list of minimum values (per plane) calculated from the most recent input matrix.

## See Also

- [jit.histogram](jit.histogram.md)
- [jit.op](jit.op.md)
