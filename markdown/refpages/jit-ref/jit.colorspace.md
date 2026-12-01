# jit.colorspace

**Module:** jit · **Category:** Jitter Colorspace

> Convert between colorspaces

Converts a 4-plane char matrix between two different colorspaces. Output matrices are always 4-plane char, even if the colorspace is normally described in a different format. The alpha channel (plane 0) remains untouched in all conversions except for the KCMY colorspace.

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

### input `(symbol, get/set)`

*Input Colorspace*

From colorspace

The name of the colorspace to convert **from** (default = RGB)

Values:
- `RGB` — TEXT_HERE
- `RetinalCone` — TEXT_HERE
- `XYZ` — TEXT_HERE
- `UVW` — TEXT_HERE
- `uvY` — TEXT_HERE
- `xyY` — TEXT_HERE
- `U*V*W*` — TEXT_HERE
- `S0W*` — TEXT_HERE
- `L*HoC*` — TEXT_HERE
- `YIQ` — TEXT_HERE
- `YUV` — TEXT_HERE
- `RGBcie` — TEXT_HERE
- `RGBsmpte` — TEXT_HERE
- `HSV` — TEXT_HERE
- `HLS` — TEXT_HERE
- `IHS` — TEXT_HERE
- `L*a*b*` — TEXT_HERE
- `L*u*v*` — TEXT_HERE
- `CMY` — TEXT_HERE
- `CMYK` — TEXT_HERE
- `KCMY` — TEXT_HERE
- `I1I2I3` — TEXT_HERE

### output `(symbol, get/set)`

*Output Colorspace*

To colorspace

The name of the colorspace to convert **to** (default = RGB) The options are the same as for the `input` attribute.

Values:
- `RGB` — TEXT_HERE
- `RetinalCone` — TEXT_HERE
- `XYZ` — TEXT_HERE
- `UVW` — TEXT_HERE
- `uvY` — TEXT_HERE
- `xyY` — TEXT_HERE
- `U*V*W*` — TEXT_HERE
- `S0W*` — TEXT_HERE
- `L*HoC*` — TEXT_HERE
- `YIQ` — TEXT_HERE
- `YUV` — TEXT_HERE
- `RGBcie` — TEXT_HERE
- `RGBsmpte` — TEXT_HERE
- `HSV` — TEXT_HERE
- `HLS` — TEXT_HERE
- `IHS` — TEXT_HERE
- `L*a*b*` — TEXT_HERE
- `L*u*v*` — TEXT_HERE
- `CMY` — TEXT_HERE
- `CMYK` — TEXT_HERE
- `KCMY` — TEXT_HERE
- `I1I2I3` — TEXT_HERE

## See Also

- [jit.rgb2luma](jit.rgb2luma.md)
- [jit.hsl2rgb](jit.hsl2rgb.md)
- [jit.traffic](jit.traffic.md)
- [jit.rgb2hsl](jit.rgb2hsl.md)
