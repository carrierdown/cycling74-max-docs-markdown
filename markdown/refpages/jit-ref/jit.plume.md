# jit.plume

**Module:** jit · **Category:** Jitter Spatial

> Displace points based on luminance

`jit.plume` takes two input matrices and uses an average value of all planes for each cell in a second input (control) matrix to displace the corresponding cell of the first (input) matrix.

**Tags:** Jitter, Jitter Spatial

## Inlets

- **0** (matrix): in
- **1** (matrix): in2

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `planeselect plane-list`

Select planes to average for offset in the input matrix

Chooses which planes on the second matrix (inlet 2) are averaged to offset the first matrix. The `planeselect` message takes the following arguments: -2 = Average all planes -1 = Average all planes except plane 0 (default) 0-x = A single `int` argument specifies a single plane (no average) A list of `int` arguments specifies a multiplane average of the planes listed (e.g., 0 2 3)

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

### intervalmode `(int, get/set)`

*Interval Mode*

Interval mode for *x_interval*

Interval mode for *x_interval* only (default = 0 (entire frame)) 0 = interval calculated over the entire frame 1 = new interval count for each scanline

### wrap `(int, get/set)`

*Wrap*

Wrap mode

Wrap mode (default = 0 (normal)) 0 = normal: Cells displaced off the edge of the frame are disregarded 1 = wrap: Cells displaced off the edge of the frame wrap to the other edge 2 = reflect: Cells displaced off the edge of the frame are reflected 3 = clip: Cells are clipped to the edge of the frame

### x_interval `(int, get/set)`

*X Intervl*

Frequency of displacement calculation along the horizontal axis

The frequency of displacement calculation along the horizontal axis (default = 1)

### xamount `(int, get/set)`

*X Amount*

Horizontal displacement amount

The horizontal amount of displacement (multiplied by luminance) (default = 0)

### xinterval `(int, get/set)`

*X Interval*

Frequency of displacement calculation along the horizontal axis

The frequency of displacement calculation along the horizontal axis (default = 1)

### xoffset `(int, get/set)`

*X Offset*

Horizontal offset of displacement

The horizontal offset of displacement (default = 0)

### y_interval `(int, get/set)`

*Y Interval*

Frequency of displacement calculation along the vertical axis

The frequency of displacement calculation along the vertical axis (default = 1)

### yamount `(int, get/set)`

*Y Amount*

T Vertical displacement amount

The vertical amount of displacement (multiplied by luminance) (default = 0)

### yinterval `(int, get/set)`

*Y Interval*

Frequency of displacement calculation along the vertical axis

The frequency of displacement calculation along the vertical axis (default = 1)

### yoffset `(int, get/set)`

*Y Offset*

Vertical displacement offset

The vertical offset of displacement (default = 0)

## See Also

- [jit.repos](jit.repos.md)
