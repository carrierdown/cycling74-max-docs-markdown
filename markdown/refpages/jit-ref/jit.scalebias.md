# jit.scalebias

**Module:** jit · **Category:** Jitter Math

> Multiply and add

`jit.scalebias` scales the values of a 4-plane input matrix of `type` `char` (ARGB) and adds to an offset value (bias).

**Tags:** Jitter, Jitter Math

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

### abias `(float, get/set)`

*Alpha Bias*

Alpha bias (offset)

The alpha bias (offset) value (default = 0.)

### ascale `(float, get/set)`

*Alpha Scale*

Alpha scale value

The alpha scale value (default = 1.)

### bbias `(float, get/set)`

*Blue Bias*

Blue bias (offset)

The blue bias (offset) value (default = 0.)

### bias `(float, get/set)`

*Bias*

Bias (offset)

The bias (offset) value for all colors if channel summing is set using the `mode 1` message (default = 0.)

### bscale `(float, get/set)`

*Blue Scale*

Blue scale value

The blue scale value (default = 1.)

### gbias `(float, get/set)`

*Green Bias*

Green bias (offset)

The green bias (offset) value (default = 0.)

### gscale `(float, get/set)`

*Green Scale*

Green scale value

The green scale value (default = 1.)

### mode `(int, get/set)`

*Mode*

Channel summing mode

Channel summing mode (default = 0 (normal)) 0 = normal 1 = sum all the channels together

### rbias `(float, get/set)`

*Red Bias*

Red bias (offset)

The red bias (offset) value (default = 0.)

### rscale `(float, get/set)`

*Red Scale*

Red scale value

The red scale value (default = 1.)

### scale `(float, get/set)`

*Scale*

All scale value if channel summing is set

The all scale value if channel summing is set using the `mode 1` message (default = 0.)

## See Also

- [jit.charmap](jit.charmap.md)
- [jit.map](jit.map.md)
- [jit.op](jit.op.md)
- [jit.rgb2luma](jit.rgb2luma.md)
