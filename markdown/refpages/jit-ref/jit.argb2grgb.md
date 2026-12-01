# jit.argb2grgb

**Module:** jit · **Category:** Jitter Colorspace

> Convert ARGB to GRGB

Converts a 4-plane char ARGB (alpha, red, green, blue) matrix into a 4-plane char GRGB (green left, red, green right, blue) matrix. Alpha channel is lost and horizontal dimension is halved to support this half red and blue chroma, macro pixel output format. The GRGB format is typically useful for conserving memory and/or bandwidth for continuous tone images with less expense than colorspace conversion.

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

- [jit.argb2uyvy](jit.argb2uyvy.md)
- [jit.grgb2argb](jit.grgb2argb.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.traffic](jit.traffic.md)
