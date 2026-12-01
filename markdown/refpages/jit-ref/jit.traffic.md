# jit.traffic

**Module:** jit · **Category:** Jitter Colorspace

> Multiply the planar vector by a matrix

The `jit.traffic` object takes an input matrix and multiplies its cells using an N x N+1 float32 matrix (where N is the planecount of the input matrix). The left input matrix can be of any type.

Example: for an input cell (a, r, g, b), an output cell (A, R, G, B) and a multiplicaton matrix m0...m19 (4 X 5 float32 matrix) the object multiplies using the following formula: A = m0*a + m4*r + m8*g + m12*b + m16 R = m1*a + m5*r + m9*g + m13*b + m17 G = m2*a + m6*r + m10*g + m14*b + m18 B = m3*a + m7*r + m12*g + m15*b + m19

**Tags:** Jitter, Jitter Colorspace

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

## See Also

- [jit.colorspace](jit.colorspace.md)
- [jit.hsl2rgb](jit.hsl2rgb.md)
- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.rgb2hsl](jit.rgb2hsl.md)
