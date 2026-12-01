# jit.uyvy2luma

**Module:** jit · **Category:** Jitter Colorspace

> Converts UYVY to monochrome (luminance)

The `jit.uyvy2luma` object converts a 4-plane char UYVY (signed chroma blue, luminance left, signed chroma red, luminance right) matrix into a 1-plane char monochrome (luma) matrix.

Horizontal dimension is doubled for the output to account for this half chroma, macro pixel input format. The UYVY format is typically useful for efficiently transfering chroma reduced codecs to the GPU without the expense of colorspace conversion, or bandwidth requirements of a full chroma format. However, to apply most spatial operations in Jitter on the CPU, a full chroma format like AYUV or ARGB is typically necessary.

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

- [jit.colorspace](jit.colorspace.md)
- [jit.luma2uyvy](jit.luma2uyvy.md)
- [jit.traffic](jit.traffic.md)
- [jit.uyvy2ayuv](jit.uyvy2ayuv.md)
- [jit.uyvy2argb](jit.uyvy2argb.md)
