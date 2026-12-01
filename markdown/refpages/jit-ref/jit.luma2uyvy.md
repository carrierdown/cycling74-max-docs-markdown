# jit.luma2uyvy

**Module:** jit · **Category:** Jitter Colorspace

> Converts monochrome (luminance) to UYVY

The `jit.luma2uyvy` object converts a 1-plane monochrome (lumninance) matrix to a 4-plane char UYVY (signed chroma blue, luminance left, signed chroma red, luminance right) matrix.

Alpha channel is lost and the horizontal dimension is halved to account for this half chroma, macro pixel out format. The UYVY format is typically useful for efficiently transfering chroma reduced codecs to the GPU without the expense of colorspace conversion, or bandwidth requirements of a full chroma format.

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
