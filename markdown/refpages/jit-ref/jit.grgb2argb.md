# jit.grgb2argb

**Module:** jit · **Category:** Jitter Colorspace

> Convert GRGB to ARGB

Converts a 4-plane char GRGB (green left, red, green right, blue) matrix into a 4-plane char ARGB (alpha, red, green, blue) matrix. A default alpha channel (all on) is added and horizontal dimension is doubled for the output to account for this half red and blue chroma, macro pixel input format.

The GRGB format is typically useful for conserving memory and/or bandwidth for continuous tone images with less expense than colorspace conversion.

**Tags:** Jitter, Jitter Colorspace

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

## See Also

- [jit.argb2grgb](jit.argb2grgb.md)
- [jit.argb2uyvy](jit.argb2uyvy.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.traffic](jit.traffic.md)
