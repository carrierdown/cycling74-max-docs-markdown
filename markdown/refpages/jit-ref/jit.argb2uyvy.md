# jit.argb2uyvy

**Module:** jit · **Category:** Jitter Colorspace

> Convert ARGB to UYVY

Converts a 4-plane char ARGB (alpha, red, green, blue) matrix into a 4-plane char UYVY (signed chroma blue, luminance left, signed chroma red, luminance right) matrix. Alpha channel is lost and horizontal dimension is halved to support this half chroma, macro pixel output format. The UYVY format is typically useful for efficiently transferring chroma reduced codecs to the GPU without the expense of colorspace conversion, or bandwidth requirements of a full chroma format.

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
- [jit.colorspace](jit.colorspace.md)
- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.traffic](jit.traffic.md)
- [jit.uyvy2argb](jit.uyvy2argb.md)
