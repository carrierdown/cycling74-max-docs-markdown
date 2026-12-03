# abl.dsp.compander~

> Compressor/expander

An ALaw compression/expanding compander.

**Tags:** utility

## Inlets

- **0** (signal): input

## Outlets

- **0** (signal): output

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### mode `(int, get/set)`

*Mode*

Mode

Values:
- `Compress` — TEXT_HERE
- `Expand` — TEXT_HERE

### shape `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the compression parameter. For shape = 0, no effect occurs, for shape = 1, the standard A-Law parameter is used. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.compressor~](abl.device.compressor~.md)
