# jit.resamp

**Module:** jit · **Category:** Jitter Spatial

> Resample spatially

`jit.resamp` spatially resamples the input matrix. This can be used to scale (zoom in/out) and offset (move) an image horizontally, vertically, or in both directions.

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

### interp_x `(int, get/set)`

*Interpolation X*

X value interpolation flag

X value interpolation flag (default = 0) When the flag is set, values are interpolated across the x (horizontal) dimension values.

### interp_y `(int, get/set)`

*Interpolation Y*

Y value interpolation flag

Y value interpolation flag (default = 0) When the flag is set, values are interpolated across the y (vertical) dimension values.

### wrap `(int, get/set)`

*Wrap*

Value wrap flag

Value wrap flag (default = 0) When the flag is set, values that exceed the limits are wrapped around to the opposite limit with a modulo operation. (1.1 wraps to.1, 1.2 wraps to.2, and -1.1 wraps to.9, -1.2 wraps to.8, etc.)

### xscale `(float, get/set)`

*X Scale*

Horizontal scaling factor

The scaling factor for the x (horizontal) dimension (default = 1.)

### xshift `(float, get/set)`

*X Shift*

Horizontal offset

The shift (offset) amount for x (horizontal) dimension values (default = 0.). Positive values shift right, negative values shift left.

### yscale `(float, get/set)`

*Y Scale*

Vertical scaling factor

The scaling factor for the y (vertical) dimension (default = 1.)

### yshift `(float, get/set)`

*Y Shift*

Vertical offset

The shift (offset) amount for the y (vertical) dimension values (default = 0.) Positive values shift down, negative values shift up.

## See Also

- [jit.matrix](jit.matrix.md)
- [jit.mxform2d](jit.mxform2d.md)
- [jit.rota](jit.rota.md)
