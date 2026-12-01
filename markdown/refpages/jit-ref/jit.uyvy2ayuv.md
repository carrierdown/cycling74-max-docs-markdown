# jit.uyvy2ayuv

**Module:** jit · **Category:** Jitter Colorspace

> Converts UYVY to AYUV

The `jit.uyvy2ayuv` object converts a 4-plane char UYVY (signed chroma blue, luminance left, signed chroma red, luminance right) matrix into a 4-plane char AYUV (alpha, luminance, signed chroma blue, signed chroma red) matrix.

A default alpha channel (all on) is added and horizontal dimension is doubled for the output to account for this half chroma, macro pixel input format. The UYVY format is typically useful for efficiently transfering chroma reduced codecs to the GPU without the expense of colorspace conversion, or bandwidth requirements of a full chroma format. However, to apply most spatial operations in Jitter on the CPU, a full chroma format like AYUV or ARGB is typically necessary.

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

## Attributes

### noalpha `(int, get/set)`

Disable alpha channel flag

Disable alpha channel flag. If this flag is set, a three-plane YUV matrix will be output instead of a four-plane AYUV matrix.

## See Also

- [jit.ayuv2uyvy](jit.ayuv2uyvy.md)
- [jit.colorspace](jit.colorspace.md)
- [jit.traffic](jit.traffic.md)
- [jit.uyvy2argb](jit.uyvy2argb.md)
- [jit.uyvy2luma](jit.uyvy2luma.md)
