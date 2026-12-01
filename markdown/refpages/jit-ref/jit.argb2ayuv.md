# jit.argb2ayuv

**Module:** jit · **Category:** Jitter Colorspace

> Convert ARGB to AYUV

Converts 4-plane char matrix a 4-plane char ARGB (alpha, red, green, blue) matrix into a 4-plane AYUV (alpha, luminance, signed chroma blue, signed chroma red) matrix. Unlike UYVY data, AYUV data has an alpha channel and full resolution chroma data.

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
- [jit.ayuv2argb](jit.ayuv2argb.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.traffic](jit.traffic.md)
