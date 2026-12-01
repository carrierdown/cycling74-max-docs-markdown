# jit.histogram

**Module:** jit · **Category:** Jitter Analysis

> Calculate matrix histogram

Calculates the histogram for a series of input matrices. The histogram is the distribution of values for each of the matrix's planes.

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

### autoclear `(int, get/set)`

*Auto-Clear*

Autoclear

Autoclear flag (default = 1) When the flag is set, the matrix is cleared following output.

### normalize `(int, get/set)`

*Normalize Histogram*

Normalization mode

Normalization mode. The normalization modes are: 0: no normalization 1: per channel normalization 2: channel-linked normalization Channel-linked normalization may be of limited value for video signals where the alpha channel is composed of all zero values.

### normval `(int, get/set)`

*Normalization Value*

Normalization

Normalization flag (default = 0) When the flag is set, histogram values to the range [0, `normval`] are normalized.

## See Also

- [jit.3m](jit.3m.md)
- [jit.fft](jit.fft.md)
