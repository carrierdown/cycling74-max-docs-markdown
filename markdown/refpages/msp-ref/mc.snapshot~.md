# mc.snapshot~

**Module:** msp · **Category:** MSP Analysis, Multichannel

> Convert signal values to numbers (multichannel)

Use the `snapshot~` object to convert a signal value into a float message when a bang is received or according to a specified interval. The interval can be set to a fixed or tempo-relative rate using the Max [time format](time_value_syntax) syntax.

The `snapshot~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): In, bang Reports Signal Value
- **1** (signal): Internal Clock Interval in ms

## Outlets

- **0** (float): Signal Values

## Arguments

### reporting-interval `list` *(optional)*

Set the reporting interval

Set the reporting interval in ms or using the Max [time format](time_value_syntax) syntax. If the interval is 0 `snapshot~` will only output data when it receives a `bang` message.

## Messages

### `bang`

Reports the sample value in the most recently received signal vector at the offset specified by the `offset` attribute. If `offset` is 0 and the `bang` message is received at the high priority thread when Scheduler in Audio Interrupt is enabled, `snapshot~` will report the value at the sample offset of the current scheduler time.

### `int internal-clock-enable-flag`

Function depends on inlet

In left inlet: Any non-zero value turns on interval-based reporting, `0` turns it off. Reporting is on by default if a non-zero interval was specified. In right inlet: Set the reporting interval in ms. If the interval is 0, automatic reporting stops.

### `float internal-clock-enable-flag`

Function depends on inlet

In left inlet: Any non-zero value turns on interval-based reporting, `0` turns it off. Reporting is on by default if a non-zero interval was specified. In right inlet: Set the reporting interval in ms. If the interval is 0, automatic reporting stops.

### `list ITM-time-list`

Set interval in Max [time format](time_value_syntax) syntax.

### `anything ITM-time-list`

Set interval in Max [time format](time_value_syntax) syntax.

### `sampleinterval internal-clock-interval`

Set interval in samples per sampleinterval

### `signal`

Signal to sample

Connect a signal to sample

### `start`

Start periodic reporting

### `stop`

Stop periodic reporting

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

### active `(int, get/set)`

*Active*

Enable periodic reporting of the input

When `active` is enabled, `snapshot~` outputs sample values at a rate specified by the `interval` attribute.

### interval `(Time Value, get/set)`

*Sampling Interval*

Reporting interval

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### offset `(int, get/set)`

*Offset*

Offset

The index of the sample within a signal vector that will be reported. The index is constrained between 0 and the current signal vector size minus one.

## See Also

- [capture~](capture~.md)
- [number~](number~.md)
- [sig~](sig~.md)
