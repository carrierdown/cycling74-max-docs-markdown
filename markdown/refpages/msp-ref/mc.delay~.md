# mc.delay~

**Module:** msp · **Category:** MSP Delays, Multichannel

> Delay a signal (multichannel)

Use the `delay~` object to delay a signal by a certain amount of time. The delay time can be specified in samples (determined by the sampling rate), or using the Max [time format](time_value_syntax) syntax for tempo-relative values.

The differences between `delay~` and `tapin~`/ `tapout~` are as follows: First, delay times with `delay~` are specified in terms of samples rather than milliseconds, so they will change duration if the sampling rate changes. Second, the `delay~` object can reliably delay a signal a number of samples that is less than a vector size. Finally, unlike `tapin~` and `tapout~`, you cannot feed the output of `delay~` back to its input. If you wish to use feedback with short delays, consider using the `comb~` object. Note: While the `delay~` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `interval` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues (e.g. `delay 22050 @interval 11025 samples`). If notevalue, ticks, or bars.beats.units are specified for the delay interval, the object will not operate unless the transport is running.

**Tags:** MSP, MSP Delays

## Inlets

- **0** (signal): Input to be Delayed
- **1** (int/signal): Delay Time in Samples

## Outlets

- **0** (signal): Delayed Output

## Arguments

### maximum-delay-memory `int`

Maximum delay time

Set maximum delay time in samples. This determines the amount of memory allocated for the delay line.

### initial-delay-time `list` *(optional)*

Initial delay time

Set the initial delay time. The delay time can be either a number which specifies time in samples (e.g. delay~ 44100 200) or a [notevalue](time_value_syntax) (e.g. delay~ 2000 2n).

### ramp-time `int` *(optional)*

Delay ramp time

Set the delay ramp time, in milliseconds. If the delay time is controlled using a float rather than a signal value, the delay time will be crossfaded.

## Messages

### `int delay-time`

Set delay time

In right inlet: set delay time. The delay time cannot be less than 0 (no delay) nor can it be greater than the maximum delay time.

### `float delay-time`

Set delay time (converted to int)

### `list time/transport-settings`

Set delay time in a Max [time format](time_value_syntax).

### `anything time/transport-settings`

Set delay time in a Max [time format](time_value_syntax).

### `clear`

Zero the delay memory

### `maxsize maximum-delay-memory`

Set maximum delay time

### `ramp ramp-time`

Set the time to ramp to a new delay time

### `signal`

Function depends on inlet

In left inlet: Signal to be delayed. In right inlet: Set delay time. Signal-based delay uses interpolation, which introduces a one-sample delay.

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

### delay `(Time Value, get/set)`

*Delay Time*

Delay time

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

## See Also

- [comb~](comb~.md)
- [tapin~](tapin~.md)
- [tapout~](tapout~.md)
- [mstosamps~](mstosamps~.md)
- [sampstoms~](sampstoms~.md)
- [pipe](pipe.md)
- [transport](transport.md)
