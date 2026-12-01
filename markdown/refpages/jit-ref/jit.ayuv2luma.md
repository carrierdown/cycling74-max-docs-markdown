# jit.ayuv2luma

**Module:** jit · **Category:** Jitter Colorspace

> Convert AYUV to monochrome (luminance)

Converts 4-plane char AYUV (alpha, luminance, signed chroma blue, signed chroma red) matrix into into a 1-plane char monochrome matrix containing the luminosity of the original matrix.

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

- [jit.ayuv2uyvy](jit.ayuv2uyvy.md)
- [jit.luma2ayuv](jit.luma2ayuv.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.traffic](jit.traffic.md)
