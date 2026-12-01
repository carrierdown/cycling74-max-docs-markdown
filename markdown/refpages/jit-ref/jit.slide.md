# jit.slide

**Module:** jit · **Category:** Jitter Special FX

> Cellwise temporal envelope follower

The `jit.slide` object performs cellwise temporal envelope following.`

The `jit.slide` object uses the equation y(n) = y (n-1) + ((x (n) - y (n-1))/slide) For example, given a slide up/down value of 1, the output will always equal the input. Given a slide value of 10, the slide up/down value output will only change 1/10th as quickly as the input.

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

### slide_down `(float, get/set)`

*Slide Down*

The slide down factor (default = 1.)

The slide down factor (default = 1.) Note that down refers not to spatial change along the y axis, but rather with respect to amplitude (e.g. brightness of color channel for image data).

### slide_up `(float, get/set)`

*Slide Up*

The slide up factor (default = 1.)

The slide up factor (default = 1.) Note that up refers not to spatial change along the y axis, but rather with respect to amplitude (e.g. brightness of color channel for image data).

## See Also

- [jit.scanslide](jit.scanslide.md)
- [slide](slide.md)
- [slide~](slide~.md)
