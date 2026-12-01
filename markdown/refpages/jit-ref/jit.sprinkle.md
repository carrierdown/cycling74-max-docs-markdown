# jit.sprinkle

**Module:** jit · **Category:** Jitter Spatial

> Introduce spatial noise

`jit.sprinkle` probabilistically determines whether a matrix cell will be displaced by a random amount along the horizontal or vertical axes to produce a "cloud" of data surrounding the original cell values.

**Tags:** Jitter, Jitter Spatial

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

### prob `(float, get/set)`

*Prob*

Probability of cell displacement

The probability that any given cell will be displaced (default = 0.)

### x_range `(int, get/set)`

*X Range*

Horizontal displacement range

The displacement range along the horizontal axis (default = 0)

### y_range `(int, get/set)`

*Y Range*

Vertical displacement range

The displacement range along the vertical axis (default = 0)

## See Also

- [jit.noise](jit.noise.md)
- [jit.repos](jit.repos.md)
- [jit.streak](jit.streak.md)
