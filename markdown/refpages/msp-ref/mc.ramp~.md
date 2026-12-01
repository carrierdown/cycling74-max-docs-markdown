# mc.ramp~

**Category:** Multichannel

> Trigger a Single Ramp With an Audio Signal (multichannel)

The `ramp~` object generates a single signal ramp between a start and end value when it detects a change in an audio signal connected to its left inlet. The duration of the ramp can be a fixed value or based on the signal in `ramp~`'s second inlet.

**Tags:** MSP

## Inlets

- **0** (signal): Trigger Input
  An output ramp is triggered when the incoming signal goes from a zero to non-zero value.
- **1** (signal, float, timevalue): Duration Input
  If a signal is connected to the second inlet, the ramp duration is set according to the current setting of the `mode` attribute. If `mode` is 0, the value of the duration signal at the moment it starts becomes the unchanging duration of the ramp. If `mode` is 1, the duration can be updated over the course of the ramp if the value of the signal changes.
- **2** (signal, float): Start
- **3** (signal, float): End

## Outlets

- **0** (signal): Ramp Output
  A signal ramp from the `start` to `end` values. After the ramp completes, the value is 0 if the `reset` attribute is enabled, otherwise it remains at the `end` value.
- **1** (signal): bang When Ramp Completes

## Arguments

### duration `float` *(optional)*

Duration

If a float argument to `ramp` is present, it sets the initial value of the `duration` attribute. If a signal is connected to the second inlet, the `duration` attribute value is ignored in favor of the value of the signal.

## Messages

### `int ARG_NAME_0`

Converted to `float`

TEXT_HERE

### `float ARG_NAME_0`

Set duration or ramp start and end values

In left or second inlet: sets the ramp duration (only used if no signal is connected to the second inlet) In third inlet: Sets the ramp start value In right inlet: Sets the ramp end value

### `anything ARG_NAME_0`

TEXT_HERE

### `signal`

Trigger ramp, set duration, or set ramp start and end values

A signal connected to the left inlet triggers the ramp when it goes from zero to non-zero A signal connected to the second inlet sets the ramp duration A signal connected the third inlet sets the ramp start value A signal connected the right inlet sets the ramp end value

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### curve `(float, get/set)`

*Curvature*

Curvature

The `curve` attribute sets the parameters of the exponential function that generates the non-linear output. It can range between -1 and 1. For ascending ramps, values of `curve` less than 1 produce values above the linear input and values of `curve` greater than 1 produce values below the linear input. As `curve` values near -1 or 1, the curavture becomes more extreme.

### duration `(atom, get/set)`

*Duration*

Duration

Sets the duration of the ramp in milliseconds. The `ramp` object uses this value only when a signal is *not* connected to the second inlet.

### end `(float, get/set)`

*End Value*

End Value

Set the final value of the ramp.

### interval `(int, get/set)`

*Curve Sample Interval*

Sample Interval

The curved output is a piecewise linear approximation of the exponential function. The `interval` attribute sets the number of samples used for each line segement. Values of `interval` must be a power of 2 between 2 and 64 samples. Larger values will produce a less accurate approximation but could be more efficient. If the signal vector size is less than `interval`, the actual segment length will be the signal vector size.

Values:
- `2` — 2 sample segment length
- `4` — 4 sample segment length
- `8` — 8 sample segment length
- `16` — 16 sample segment length
- `32` — 32 sample segment length
- `64` — 64 sample segment length

### mode `(int, get/set)`

*Duration Mode*

Duration Mode

Sets whether the duration of the ramp is recomputed if the value of the signal connected to the second (duration) inlet changes.

Values:
- `Set Duration at Start` — Duration is set at the start of the ramp and remains constant
- `Update Duration Continuously` — Duration can change if the signal value connected to the right inlet changes.

### reset `(int, get/set)`

*Reset After Ramp*

Reset After Ramp

Sets whether the value of the ramp resets to zero after it completes (`reset` equal to 1) or remains at the `end` value (`reset` equal to 0).

### retrigger `(int, get/set)`

*Allow Retrigger During Ramp*

Allow Retrigger During Ramp

When `retrigger` is set to 0 (off), it is not possible to retrigger a ramp while a current ramp is in progress. When set to 1 (on), you may retrigger a ramp during the current ramp. The default value is 0 (off).

### start `(float, get/set)`

*Start Value*

Start Value

Set the initial value of the ramp.

## See Also

- [click~](click~.md)
- [line~](line~.md)
- [mc.snowphasor~](mc.snowphasor~.md)
- [rate~](rate~.md)
- [phasor~](phasor~.md)
- [pong~](pong~.md)
- [trapezoid~](trapezoid~.md)
- [triangle~](triangle~.md)
- [zigzag~](zigzag~.md)
