# jit.mxform2d

**Module:** jit · **Category:** Jitter Spatial

> Spatial transform using 3x3 matrix

The `jit.mxform2d` object performs a 2-dimensional matrix transform on an input matrix. It can be used to perform scaling, rotation, skewing, and perspective operations.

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

### boundmode `(int, get/set)`

*Boundmode*

Boundary handling mode

Boundary handling mode (default = 3 (clip)) 0 = ignore: Values that exceed the limits are ignored. 1 = clear: Values that exceed the limits are set to 0. 2 = wrap: Values that exceed the limits are wrapped around to the opposite limit with a modulo operation. 3 = clip: Values are limited not to exceed width or height. 4 = fold: Values that exceed the limits are folded back in the opposite direction.

### interp `(int, get/set)`

*Interp*

Interpolation flag

Interpolation flag (default = 0) If enabled, the object resamples the image and then interpolates back to the original size.

### mxform `(float, size 9, get/set)`

*Matrix Transform*

Matrix transform variables

A list of nine variables (*a b u c d v tx ty w*) used in the matrix transform calculations (default 1. 0. 0. 0. 1. 0. 0. 0. 1.)

### offset_x `(int, get/set)`

*Offset X*

Horizontal offset for the displayed matrix

The horizontal offset in pixels from the upper left corner for the displayed matrix (default = 0). Positive values shift right, negative values shift left.

### offset_y `(int, get/set)`

*Offset Y*

Vertical offset for the displayed matrix

The vertical offset in pixels from the upper left corner for the displayed matrix (default = 0). Positive values shift down, negative values shift up.

## See Also

- [jit.repos](jit.repos.md)
- [jit.rota](jit.rota.md)
