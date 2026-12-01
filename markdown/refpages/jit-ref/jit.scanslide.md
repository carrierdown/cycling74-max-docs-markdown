# jit.scanslide

**Module:** jit · **Category:** Jitter Special FX

> Cellwise spatial envelope follower

Use the `jit.scanslide` object to perform cellwise spatial envelope following across dimension 0 or 1.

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

### dimmode `(int, get/set)`

*Dimension Mode*

Dimension across which the envelope following is performed

The dimension across which the envelope following is performed (default = 0) 0 = horizontal 1 = vertical

### mode `(int, get/set)`

*Mode*

Filter mode

Filter mode (default = 0 (filter cells with greater than offset)) 0 = filter cells with a position greater than the value of the `offset` attribute. 1 = filter cells with a position less than the value of the `offset` attribute. 2 = filter cells with a position both greater than and less than the value of the `offset` attribute.

### offset `(int, get/set)`

*Offset*

Dimensional position offset

The position offset along the dimension specified by the `dimmode` attribute. (default = 0)

### slide_down `(float, get/set)`

*Slide Down*

Slide down factor

The slide down factor (default = 1). Note that down does not refer not to change along the y axis, but rather with respect to amplitude (e.g. brightness of color channel for image data).

### slide_up `(float, get/set)`

*Slide Up*

Slide up factor

The slide up factor (default = 1). Note that up does not refer not to change along the y axis, but rather with respect to amplitude (e.g. brightness of color channel for image data).

## See Also

- [jit.op](jit.op.md)
- [jit.slide](jit.slide.md)
- [slide](slide.md)
- [slide~](slide~.md)
