# jit.eclipse

**Module:** jit · **Category:** Jitter Special FX

> Create images from images

Divides a matrix sent into the left inlet into a grid with a specified number of rows and columns. Each box in the grid contains a scaled-down representation of the overall matrix. Each box is then tinted so that the overall image resembles a second matrix (sent into the right inlet). If the same image is used in both inputs, the result is a self-similar (or meta-) image.

Additional features such as threshold inversion, scalar tinting, and a choice of additive or multiplicative tinting are supported. There are also four modes that switch between color and monochrome treatment of the two matrices.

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

### blue `(float, get/set)`

*Blue Tinting*

Additional blue channel scaling

The amount of additional scaling applied to the blue channel (plane 3) of the output matrix (default = 0.)

### columns `(int, get/set)`

*Columns*

Number of columns

The number of columns in the meta-image (default = 1)

### green `(float, get/set)`

*Green Tinting*

Additional green channel scaling

The amount of additional scaling applied to the green channel (plane 2) of the output matrix (default = 0.)

### inv `(int, get/set)`

*Invert*

Invert color

Invert color flag (default = 0) When the flag is set, RGB attributes are inverted in regions of the output image that are inverted.

### mode `(int, get/set)`

*Eclipse Mode*

Color mode

Color mode by which the object tints the output matrix (default = 0 (both matrices color)) 0 = both matrices are color 1 = matrix 1 is converted to greyscale 2 = matrix 2 is converted to greyscale 3 = both matrices are converted to greyscale

Values:
- `Color Tint Color Frames` — TEXT_HERE
- `Color Tint Monochrome Frames` — TEXT_HERE
- `Monochrome Tint Color Frames` — TEXT_HERE
- `Monochrome Tint Monochrome Frames` — TEXT_HERE

### op `(int, get/set)`

*Operator*

Mathematical tinting operation

The mathematical operation used for tinting (default = 0 (addition)) 0 = addition 1 = multiplication

Values:
- `Add` — TEXT_HERE
- `Multiply` — TEXT_HERE

### red `(float, get/set)`

*Red Tinting*

Additional red channel scaling

The amount of additional scaling applied to the red channel (plane 1) of the output matrix (default = 0.)

### rows `(int, get/set)`

*Rows*

Number of rows

The number of rows in the meta-image (default = 1)

### thresh `(float, get/set)`

*Threshold*

Luminosity threshold

The threshold luminosity value around which grid regions in the meta-image are inverted in color (default = -1.01)

### tint `(int, get/set)`

*Tint*

Tint mode

Tint mode flag (default = 1) When the flag is set, tinting is based on the second input matrix.

## See Also

- [jit.altern](jit.altern.md)
- [jit.roy](jit.roy.md)
