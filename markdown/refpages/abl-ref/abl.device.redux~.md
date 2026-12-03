# abl.device.redux~

> Downsampling and bit-reduction effect

An effect for creating a wide range of jagged and edgy sounds.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): rate
- **3** (signal): shape
- **4** (signal): jitter

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### rate `number` *(optional)*

Resampling rate

### shape `number` *(optional)*

Quantizer shape

### jitter `number` *(optional)*

Resampling jitter

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### bitdepth `(int, get/set)`

*Bit Depth*

Bit Depth

Sets the bit depth of the output. [1, 16]

### jitter `(float, get/set)`

*Resampling Jitter*

Resampling Jitter

Sets the amount of resampling jitter. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### post_filter `(int, get/set)`

*Post-filter*

Post-filter

Enables or disables post-filtering to reduce aliasing.

### post_filter_octave `(float, get/set)`

*Post-filter Tuning Octave*

Post-filter Tuning Octave

Tunes the position of the post-filter with respect to the resampling frequency. When zero, the filter is located at half the resampling rate. [0., 1.]

### prefilter `(int, get/set)`

*Pre-filter*

Pre-filter

Enables or disables pre-filtering a little below half the resampling frequency to avoid imaging.

### quantizer_dc_shift `(int, get/set)`

*Quantizer DC Shift*

Quantizer DC Shift

Enables or disables DC shift during quantization in order to produce symmetrical output.

### rate `(float, get/set)`

*Resampling Rate*

Resampling Rate

Sets the resampling frequency in Hz. [40., 40000.]

### resamplingquality `(int, get/set)`

*Resampling Quality*

Resampling Quality

Sets the quality of resampling.

Values:
- `eco` — Eco
- `high` — High

### shape `(float, get/set)`

*Quantizer Shape*

Quantizer Shape

Morphs between linear quantization and A-Law compressed quantization. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.distortion~](abl.dsp.distortion~.md)
- [abl.dsp.fuzz~](abl.dsp.fuzz~.md)
