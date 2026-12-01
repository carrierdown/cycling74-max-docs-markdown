# jit.altern

**Module:** jit · **Category:** Jitter Special FX

> Color screen with threshold

Overlays a color screen onto incoming matrices. The original matrix values are revealed through "gaps" in the screen.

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

### bgcolor `(float, size 32, get/set)`

*Background Color*

Overlaid screen color

The overlaid screen color *alpha* *red* *green* *blue* (default = 0. 0. 0. 0.) All values are in the range 0.-1.

### colwidth `(int, get/set)`

*Column Width*

Vertical band width

The width of the vertical band "gaps" in the screen. (default = 1)

### ignore_zero `(int, get/set)`

*Ignore Zero*

Alpha channel mode

Alpha channel mode (default = 0 (include alpha channel)) 0 = Luminance calculation includes the alpha channel 1 = Plane 0 is ignored and the luminance threshold calculation uses the RGB value

### rowheight `(int, get/set)`

*Row Height*

Horizontal band height

The height of the horizontal band "gaps" in the screen. (default = 1)

### thresh `(float, get/set)`

*threshold*

Luminance threshold

The luminance threshold as an average of plane values (default = 0.) Input matrix values above this threshold are displayed as a grid of rectangular "gaps" between the overlaid horizontal and vertical screen stripes. Values below the threshold are displayed using the color specified by the `bgcolor` attribute.

### xinterval `(int, get/set)`

*X Interval*

Horizontal gap spacing

The spacing of "gaps" in the screen along the horizontal axis. (default = 1)

### yinterval `(int, get/set)`

*Y Interval*

Vertical gap spacing

The spacing of "gaps" in the screen along the vertical axis. (default = 1)

## See Also

- [jit.eclipse](jit.eclipse.md)
- [jit.hatch](jit.hatch.md)
- [jit.multiplex](jit.multiplex.md)
