# mc.rand~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Band-limited random signal (multichannel)

Use the `rand~` object to generate a signal consisting of random values between -1 and 1 generated at a frequency specified by its input. It interpolates linearly between these values.

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal/float): (signal/float) Frequency

## Outlets

- **0** (signal): (signal) The Noise Path

## Arguments

### initial-frequency `number` *(optional)*

Initial frequency

Sets the initial frequency. The default value is 0. If a signal is connected to the inlet, the argument is ignored.

## Messages

### `int input`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate. If there is a signal connected to the inlet, the `int` is ignored.

### `float input`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate. If there is a signal connected to the inlet, the `float` is ignored.

### `signal`

Random number generation frequency

The frequency at which a new random number between -1 and 1 is generated. `rand~` interpolates linearly between random values chosen at the specified rate.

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

## See Also

- [line~](line~.md)
- [noise~](noise~.md)
- [pink~](pink~.md)
