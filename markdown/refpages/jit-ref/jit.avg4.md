# jit.avg4

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Average four points

Replaces the values in each cell of an incoming matrix with average values derived from four cells at a specified distance from the original.

**Tags:** Jitter, Jitter Blur/Sharpen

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

### mode `(int, get/set)`

*Boundary Mode*

Boundary mode

Boundary handling mode (default = 0 (wrap)) 0 = wrap: Values that exceed the limits are wrapped around to the opposite limit with a modulo operation. (256 wraps to 0, 257 wraps to 1, and -1 wraps to 255, -2 wraps to 254, etc.) 1 = clip: Values are limited not to exceed min or max. (e.g. numbers greater than 255 are set to 255, and numbers less than 0 are set to 0.) 2 = fold: Values that exceed the limits are folded back in the opposite direction. (256 is folded back to 254, 257 is folded back to 253, and -1 is folded back to 1, -2 to 2, etc.)

Values:
- `Clip` — TEXT_HERE
- `Fold` — TEXT_HERE
- `Wrap` — TEXT_HERE

### x `(int, get/set)`

*X Offset*

Horizontal distance to the source cells

The horizontal distance from each incoming cell to the source cells used for averaging (default = 0)

### y `(int, get/set)`

*Y Offset*

Vertical distance to the source cells

The vertical distance from each incoming cell to the source cells used for averaging (default = 0)

## See Also

- [jit.convolve](jit.convolve.md)
- [jit.fastblur](jit.fastblur.md)
- [jit.op](jit.op.md)
