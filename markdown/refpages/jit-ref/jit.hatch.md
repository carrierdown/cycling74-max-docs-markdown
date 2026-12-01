# jit.hatch

**Module:** jit · **Category:** Jitter Special FX

> Perform crosshatch filtering

Divides an incoming matrix into a grid. Along the central axes of each square, the color value of the original top-left pixel is visible.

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

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

The background color in the form *alpha red green blue* (default = 0. 0. 0. 0.) All values are in the range 0.-1.

### grid `(int, get/set)`

*Grid Spacing*

Grid size

The square size (default = 5)

### thresh `(float, get/set)`

*Threshold*

Luminance threshold

The luminance threshold (default = 0.) Color values above the threshold are eligible for hatching. Otherwise, they are replaced by the background color.

## See Also

- [jit.altern](jit.altern.md)
- [jit.eclipse](jit.eclipse.md)
- [jit.roy](jit.roy.md)
