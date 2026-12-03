# abl.device.spectraltime~

> Spectral delay

Spectral freeze and delay effect

**Tags:** spectral

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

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

### crossfade_pct `(float, get/set)`

*Crossfade Percent*

Crossfade Percent

When `freeze_mode` is 'retrigger', `retrigger_mode` is 'sync', and `fade` is 'crossfade', controls the crossfade time as a percentage of `interval.` [0., 1.]

### delay_mix `(float, get/set)`

*Delay Mix*

Delay Mix

Sets the delay dry/wet amount. [0., 1.]

### delay_time `(float, get/set)`

*Delay Time*

Delay Time

Sets the delay time in seconds. [0.01, 3.]

### fade `(int, get/set)`

*Freeze Fade Type*

Freeze Fade Type

Sets the freeze fade type.

Values:
- `Crossfade` — Crossfade
- `Envelope` — Envelope

### fade_in `(float, get/set)`

*Fade In*

Fade In

When `freeze_mode` is 'retrigger', `retrigger_mode` is onsets, and `fade` is 'crossfade', controls the crossfade time (in seconds). If `fade` is 'envelope' instead, controls the fade in time. [0.002, 10.]

### fade_out `(float, get/set)`

*Fade Out*

Fade Out

Sets the time over which a freeze will fade out (default = 0.04). [0.02, 10.]

### feedback `(float, get/set)`

*Feedback*

Feedback

Sets the amount of output that is fed back to the delay input. [0., 1.]

### freeze `(int, get/set)`

*Freeze*

Freeze

Enables/disables the freezer effect. Re-enabling when in manual freeze mode will re-freeze the audio.

### freeze_mode `(int, get/set)`

*Freeze Mode*

Freeze Mode

Sets the main freeze mode.

Values:
- `Manual` — Manual
- `Retrigger` — Retrigger

### mask `(float, get/set)`

*Mask*

Mask

Limit the effect of `tilt` and `spray.` Negative values limit the effects on lower frequencies, and positive values limit the effect on higher frequencies. [-1., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### order `(int, get/set)`

*Processing Order*

Processing Order

Sets the processing order of the freezer and delay stages.

Values:
- `Freeze -> Delay` — TEXT_HERE
- `Delay -> Freeze` — TEXT_HERE

### pregain `(float, get/set)`

*Pre-gain*

Pre-gain

Sets the gain of the input signal in dB. [-70.6, 0.]

### resolution `(int, get/set)`

*Resolution*

Resolution

Sets the resolution the device uses to process the incoming signal. Lower resolutions reduce the overall latency at the cost of accuracy and fidelity.

Values:
- `Low` — TEXT_HERE
- `Mid` — TEXT_HERE
- `High` — TEXT_HERE
- `Ultra` — TEXT_HERE

### retrig_mode `(int, get/set)`

*Freeze Retrigger Mode*

Freeze Retrigger Mode

Sets the freeze retrigger mode.

Values:
- `Onsets` — TEXT_HERE
- `Sync` — TEXT_HERE

### sensitivity `(float, get/set)`

*Sensitivity*

Sensitivity

When `freeze_mode` is 'retrigger' and `retrigger_mode` is 'onsets', controls sensitivity of onset detection. [0., 1.]

### shift `(float, get/set)`

*Shift*

Shift

Shift the frequency of the delayed signal. [-400., 400.]

### spray `(float, get/set)`

*Spray*

Spray

Distribute the delay times for different frequencies within a given time range. [0., 0.4]

### spread `(float, get/set)`

*Spread*

Spread

Sets the stereo width of `tilt` and `spray.` [0., 1.]

### tilt `(float, get/set)`

*Tilt*

Tilt

Skew the delay times for different frequencies. At positive values, high frequencies are delayed more than low frequencies. At negative values, low frequencies are delayed more than high frequencies. [-2., 2.]

### time_sync_interval `(float, get/set)`

*Freeze Time Sync Interval*

Freeze Time Sync Interval

When `freeze_mode` is 'retrigger' and `retrigger_mode` is 'sync', controls the retrigger time (in seconds). [0.02, 10.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.spectralresonator~](abl.device.spectralresonator~.md)
