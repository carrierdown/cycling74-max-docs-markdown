# jit.gradient

**Module:** jit · **Category:** Jitter Generators

> Generate Chebyshev gradients

Generates a 4-plane char matrix containing a gradient curve that runs along the horizontal axis (i.e. it smoothly fades from left to right). You can select the cell values to fade between as well as Chebyshev coefficients to generate more complex curves and ripples.

**Tags:** Jitter, Jitter Generators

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

### `outputmatrix`

### `summary`

## Attributes

### cheby `(float, size 64, get/set)`

*Chebyshev Coefficients*

Chebyshev coefficients

A list of Chebyshev coefficients to generate the curve for the gradient (default = 1.)

### end `(float, size 4, get/set)`

*End*

Ending gradient cell

The cell value for the end of the gradient (default = 1. 1. 1. 1.)

### start `(float, size 4, get/set)`

*Start*

Starting gradient cell

The cell value for the start of the gradient (default = 0. 0. 0. 0.)

## See Also

- [jit.alphablend](jit.alphablend.md)
- [jit.charmap](jit.charmap.md)
