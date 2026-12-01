# jit.rota

**Module:** jit · **Category:** Jitter Spatial

> Scale/rotate in 2D

Use the `jit.rota` object for quick 2-dimemsional scaling and rotation of matrices.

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

### anchor_x `(int, get/set)`

*Anchor X*

Horizontal anchor point

The horizontal anchor point for rotation (default = 0) The anchor point is horizontally offset in pixels from the upper left corner of the display.

### anchor_y `(int, get/set)`

*Anchor Y*

Vertical anchor point

The vertical anchor point for rotation (default = 0) The anchor point is vertically offset in pixels from the upper left corner of the display.

### boundmode `(int, get/set)`

*Boundmode*

Boundary mode

Boundary handling mode (default = 0 (ignore)) 0 = ignore: Values that exceed the limits are ignored. 1 = clear: Values that exceed the limits are set to 0. 2 = wrap: Values that exceed the limits are wrapped around to the opposite limit with a modulo operation. (256 wraps to 0, 257 wraps to 1, and -1 wraps to 255, -2 wraps to 254, etc.) 3 = clip: Values are limited not to exceed min or max. (e.g. numbers greater than 255 are set to 255, and numbers less than 0 are set to 0.) 4 = fold: Values that exceed the limits are folded back in the opposite direction. (256 is folded back to 254, 257 is folded back to 253, and -1 is folded back to 1, -2 to 2, etc.)

### cosoffset_x `(float, get/set)`

*Cos Offset X*

Horizontal cosine offset

Horizontal cosine offset (default = 0.)

### cosoffset_y `(float, get/set)`

*Cos Offset Y*

Vertical cosine offset

Vertical cosine offset (default = 0.)

### cosscale_x `(float, get/set)`

*Cos Scale X*

Horizontal cosine scale

Horizontal cosine scale (default = 0.)

### cosscale_y `(float, get/set)`

*Cos Scale Y*

Vertical cosine scale

Vertical cosine scale (default = 0.)

### interp `(int, get/set)`

*Interp*

Interpolation flag

Interpolation flag (default = 0) When the flag is set, the incoming matrix is interpolated when scaling to display.

### offset_x `(int, get/set)`

*Offset X*

Horizontal offset

The horizontal offset (default = 0) The horizontal offset is specified in pixels from the upper left corner of the display.

### offset_y `(int, get/set)`

*Offset Y*

Vertical offset

The vertical offset (default = 0) The vertical offset is specified in pixels from the upper left corner of the display.

### sinoffset_x `(float, get/set)`

*Sin Offset X*

Horizontal sine offset

Horizontal sine offset (default = 0.)

### sinoffset_y `(float, get/set)`

*Sin Offset Y*

Vertical sine offset

Vertical sine offset (default = 0.)

### sinscale_x `(float, get/set)`

*Sin Scale X*

Horizontal sine scale

Horizontal sine scale (default = 0.)

### sinscale_y `(float, get/set)`

*Sin Scale Y*

Vertical sine scale

Vertical sine scale (default = 0.)

### theta `(float, get/set)`

*Theta*

Rotation angle in radians

The rotation angle in radians (default = 0.)

### thetaoffsetcos_x `(float, get/set)`

*Theta Offset Cos X*

Horizontal theta cosine offset

`theta`-dependent horizontal cosine offset (default = 0.)

### thetaoffsetcos_y `(float, get/set)`

*Theta Offset Cos Y*

Vertical theta cosine offset

`theta`-dependent vertical cosine offset (default = 0.)

### thetaoffsetsin_x `(float, get/set)`

*Theta Offset Sin X*

Horizontal theta sine offset

`theta`-dependent horizontal sine offset (default = 0.)

### thetaoffsetsin_y `(float, get/set)`

*Theta Offset Sin Y*

Vertical theta sine offset

`theta`-dependent vertical sine offset (default = 0.)

### thetascalecos_x `(float, get/set)`

*Theta Scale Cos X*

Horizontal theta cosine scaling

`theta`-dependent horizontal cosine scale (default = 0.)

### thetascalecos_y `(float, get/set)`

*Theta Scale Cos Y*

Vertical theta cosine scaling

`theta`-dependent vertical cosine scale (default = 0.)

### thetascalesin_x `(float, get/set)`

*Theta Scale Sin X*

Horizontal theta sine scaling

`theta`-dependent horizontal sine scale (default = 0.)

### thetascalesin_y `(float, get/set)`

*Theta Scale Sin Y*

Vertical theta sine scaling

`theta`-dependent vertical sine scale (default = 0.)

### zoom_x `(float, get/set)`

*Zoom X*

Horizontal image scaling

The horizontal image scaling (default = 1.)

### zoom_y `(float, get/set)`

*Zoom Y*

Vertical image scaling

The vertical image scaling (default = 1.)

## See Also

- [jit.mxform2d](jit.mxform2d.md)
- [jit.repos](jit.repos.md)
- [jit.resamp](jit.resamp.md)
