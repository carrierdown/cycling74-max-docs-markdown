# jit.ayuv2argb

**Module:** jit · **Category:** Jitter Colorspace

> Convert AYUV to ARGB

Converts 4-plane char AYUV (alpha, luminance, signed chroma blue, signed chroma red) matrix into a 4-plane char ARGB (alpha, red, green, blue) matrix. Unlike UYVY data, AYUV data has an alpha channel and full resolution chroma data.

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

- [jit.argb2ayuv](jit.argb2ayuv.md)
- [jit.ayuv2uyvy](jit.ayuv2uyvy.md)
- [jit.ayuv2luma](jit.ayuv2luma.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.traffic](jit.traffic.md)
