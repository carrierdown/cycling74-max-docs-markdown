# jit.streak

**Module:** jit · **Category:** Jitter Special FX

> Probability lines

The `jit.streak` object uses a specified probability to determine the chance that a given matrix cell's value will be extended to subsequent cells (with an optional scaling factor). The result is a streaky good time.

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

### direction `(int, get/set)`

*Direction*

Direction of streak

Streaking direction (default = 0 (left)) 0 = left 1 = down 2 = right 3 = up

### mode `(int, get/set)`

*Mode*

Scanline wrap mode

Scanline wrapping mode (default = 0 (wrap)) 0 = streaking wraps from scanline to scanline 1 = streaking begins anew at each scanline

### prob `(float, get/set)`

*Prob*

Probability that a cell will be streaked

The probability that any given cell will be extended (streaked) (default = 0.)

### scale `(float, get/set)`

*Scale*

Scaling factor applied to streaked cells

The scaling factor applied to extended (streaked) cells (default = 0.75)

## See Also

- [jit.noise](jit.noise.md)
- [jit.repos](jit.repos.md)
- [jit.sprinkle](jit.sprinkle.md)
