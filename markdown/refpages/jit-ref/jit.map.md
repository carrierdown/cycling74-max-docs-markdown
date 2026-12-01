# jit.map

**Module:** jit · **Category:** Jitter Math

> Map input range to output range

The `jit.map` object maps input range to output range as specified by `map` attribute settings that specify input and output value ranges.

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

### clip `(int, get/set)`

*Clip Values*

Clipping flag

Clipping flag (default = 1) When the flag is set, any input whose mapped value falls outside the range specified by the `output_lo` and `output_hi` values is set to the lower or upper boundary value.

### map `(float, size 4, get/set)`

*Input to Output Map*

Input to output map

Input to output map `input_lo input_hi output_lo output_hi` (default = 0. 1. 0. 1.) The range specified by `input_lo` to `input_hi` is mapped to the range specified by `output_lo` to `output_hi`.

## See Also

- [jit.charmap](jit.charmap.md)
- [jit.clip](jit.clip.md)
- [jit.op](jit.op.md)
- [jit.scalebias](jit.scalebias.md)
