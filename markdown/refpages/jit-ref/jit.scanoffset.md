# jit.scanoffset

**Module:** jit · **Category:** Jitter Special FX

> Uses a 1-dimensional matrix to offset scanlines

`jit.scanoffset` uses a 1-dimensional slice of one matrix as a map for the offset and scale of the scanlines of another matrix.

**Tags:** Jitter, Jitter Special FX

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

### displacement_map `(int, size 3, get/set)`

*Displacement Map*

Scanline/dimension/plane of the offset/scale map matrix

The scanline, dimension, and plane of the matrix (in2_matrix) used as the offset/scale map (default = 0 0 0)

### interp `(int, get/set)`

*Interp*

Interpolation flag

Interpolation flag (default = 0) When the flag is set, the incoming matrix is interpolated when scaling to display.

### mode `(int, get/set)`

*Mode*

Input matrix axis along which to apply the offset

The axis of the in1_matrix along which to apply the offset. (default = 0 (horizontal)) 0 = apply offset along the horizontal axis 1 = apply offset along the vertical axis

### offset `(float, get/set)`

*Offset*

Offset amount

The offset amount. (default = 0.)

### scale `(float, get/set)`

*Scale*

Scale amount

The scale amount. (default = 0.)

## See Also

- [jit.repos](jit.repos.md)
- [jit.scanwrap](jit.scanwrap.md)
