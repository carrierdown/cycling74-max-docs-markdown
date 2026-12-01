# jit.fastblur

**Module:** jit · **Category:** Jitter Blur/Sharpen

> Blur/sharpen using optimized algorithm

Performs several special-case convolution blur/sharpen operations on incoming matrices. Although it is less flexible than the `jit.convolve` object, the `jit.fastblur` object will be quicker and easier to set up for the equivalent convolution, in most cases.

**Tags:** Jitter, Jitter Blur/Sharpen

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

### center `(float, get/set)`

*Center Weight*

Center pixel weighting

The mathematical weighting of the center pixel when performing convolution (default = 1.)

### mode `(int, get/set)`

*Blur Mode*

Kernel shape

The kernel shape (default = 0 (row)) 0 = row 1 = column 2 = cross 3 = diagonal 4 = square

Values:
- `Row` — TEXT_HERE
- `Column` — TEXT_HERE
- `Cross` — TEXT_HERE
- `Diagonal` — TEXT_HERE
- `Square` — TEXT_HERE

### range `(int, get/set)`

*Range*

Center-to-edge pixel count

The number of pixels from the center pixel of the convolution kernel to its edge (default = 1)

### ring `(float, get/set)`

*Ring Weight*

Adjoining cell weighting

The mathematical weighting of cells adjoining the center pixel when performing convolution (default = 1.)

### ripple `(float, get/set)`

*Ripple Weight*

Outer cell scaling

The scaling applied to outer cells when performing convolution (default = 1.) The second ring of pixels is scaled by this factor in relation to the `ring` attribute when performing convolution, while the third ring is scaled in relation to the second.

## See Also

- [jit.convolve](jit.convolve.md)
- [jit.op](jit.op.md)
