# jit.alphablend

**Module:** jit · **Category:** Jitter Compositing

> Blend two images with an alpha channel image

Accesses the alpha channel (plane 0) of the input matrix in the left inlet as a per-cell crossfade value, and crossfades between the input matrices in the left and right inlets. In mode 0, a low value means more of the right input matrix, while a high value means more of the left input matrix. In mode 1, a low value means more of the left input matrix, while a high value means more of the right input matrix.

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

### mode `(int, get/set)`

*Crossfade Mode*

Crossfade mode

Crossfade mode (default = 0 (left to right)) 0 = crossfade right to left 1 = crossfade left to right

Values:
- `Left-to-Right` — TEXT_HERE
- `Right-to-Left` — TEXT_HERE

## See Also

- [jit.op](jit.op.md)
- [jit.pack](jit.pack.md)
- [jit.unpack](jit.unpack.md)
- [jit.xfade](jit.xfade.md)
