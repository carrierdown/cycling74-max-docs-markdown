# mc.average~

**Module:** msp · **Category:** MSP Operators, MSP Analysis, Multichannel

> Multi-mode signal average (multichannel)

Use the `average~` to perform `bipolar`, `absolute`, or `rms` averaging on any input signal.

**Tags:** MSP, MSP Analysis, MSP Operators

## Inlets

- **0** (signal): (signal) Input and Messages

## Outlets

- **0** (signal): (signal) Running Mean Average Out

## Arguments

### max-averaging-interval `int` *(optional)*

Maximum averaging interval

Sets the maximum averaging interval in samples. The default value is 100.

### averaging-mode `symbol` *(optional)*

Averaging mode

Sets the averaging mode, as defined in the "Messages" section. The default is `bipolar`.

## Messages

### `int averaging-sample-interval`

Set the averaging sample interval

Sets the interval in samples used for each of the three modes of signal averaging. The default value is `100`.

### `absolute`

Set absolute averaging mode

Sets absolute averaging mode. This mode averages the absolute value of the incoming samples.

### `bipolar`

Set bipolar averaging mode (default)

Sets bipolar averaging mode (default). In bipolar mode, the sample values are averaged.

### `rms`

Set root mean square (RMS) averaging mode

Sets root mean square (RMS) averaging mode. This mode computes the square root of the average of the sample values squared. The RMS mode of the `average~` object is more CPU-intensive than the bipolar and absolute modes.While RMS values are often used to measure signal levels, the absolute mode often works as well as the RMS mode in many level-detection tasks.

### `signal`

The signal to be averaged

The signal to be averaged.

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

### mode `(symbol, get/set)`

*Averaging Mode*

Set averaging mode

Sets the averaging mode for the input signal.

Values:
- `bipolar` — Average input
- `absolute` — Average the absolute value of input
- `rms` — Root mean square input

## See Also

- [avg~](avg~.md)
- [meter~](meter~.md)
