# jit.glop

**Module:** jit · **Category:** Jitter Special FX

> Produce feedback with gain staging

Performs feedback on either the input matrix or the output matrix, and provides a gain stage for control.

**Tags:** Jitter, Jitter Special FX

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

### gain `(float, size 32, get/set)`

*Gain*

Gain factor for feedback

The per-plane gain factor for feedback (default = 1.)

### mode `(int, get/set)`

*Gain Mode*

Feedback mode

Feedback mode (default = 0 (feedback output)) 0 = perform feedback on output matrix 1 = perform feedback on input matrix

Values:
- `Apply to Output` — TEXT_HERE
- `Apply to Input` — TEXT_HERE

## See Also

- [jit.op](jit.op.md)
- [jit.wake](jit.wake.md)
