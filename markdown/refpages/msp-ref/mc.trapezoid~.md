# mc.trapezoid~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Trapezoidal wavetable (multichannel)

`trapezoid~` is a trapezoidal wavetable with signal inputs to change ramp up/down phase position. The default lo/hi points are 0. and 1., but may be changed using the lo/hi messages.

**Tags:** MSP, oscillator, MSP Functions

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Point 1
- **2** (signal/float): (signal/float) Point 2

## Outlets

- **0** (signal): (signal) Output

## Arguments

### ramp-up `float` *(optional)*

Ramp up value

A floating-point value can be used to specify the ramp up value. The arguments `0. 0.` produce a ramp waveform, and `0.5 0.5` produces a triangle waveform.

### ramp-down `float` *(optional)*

Ramp down value

A floating-point value can be used to specify the ramp down value. The arguments `0. 0.` produce a ramp waveform, and `0.5 0.5` produces a triangle waveform.

## Messages

### `float trapezoidal-control`

Function depends on inlet

In left inlet: Any float or signal or an input signal progressing from 0 to 1 is used to scan the `trapezoid~` object's wavetable. The output of a `phasor~` or some other audio signal can be used to control `trapezoid~` as an oscillator, treating the contents of the wavetable as a repeating waveform. In middle inlet: The ramp up portion of the trapezoidal waveform, specified as a fraction of a cycle between 0 and 1.0. The default is.1. In right inlet: The ramp up portion of the trapezoidal waveform, specified as a fraction of a cycle between 0 and 1.0. The default is 0.9.

### `signal`

Function depends on inlet

In left inlet: Any float or signal or an input signal progressing from 0 to 1 is used to scan the `trapezoid~` object's wavetable. The output of a `phasor~` or some other audio signal can be used to control `trapezoid~` as an oscillator, treating the contents of the wavetable as a repeating waveform. In middle inlet: The ramp up portion of the trapezoidal waveform, specified as a fraction of a cycle between 0 and 1.0. The default is.1. In right inlet: The ramp up portion of the trapezoidal waveform, specified as a fraction of a cycle between 0 and 1.0. The default is 0.9.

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

### hi `(float, get/set)`

*Maximum Value*

Maximum value for signal output

Sets the maximum value of `trapezoid~` for signal output. The default value is `1`

### lo `(float, get/set)`

*Minimum Value*

Minimum Value

Sets the minimum value of `trapezoid~` for signal output. The default value is `0`

### wrapmode `(int, get/set)`

*Wrap Behavior*

Wrap Behavior

Controls how the leftmost phase signal input is handled when it is outside the range 0 - 1.

Default: `1`

Values:
- `Clip` — Clip input
- `Wrap` — Wrap Input

## See Also

- [buffer~](buffer~.md)
- [cos~](cos~.md)
- [phasor~](phasor~.md)
- [updown~](updown~.md)
- [wave~](wave~.md)
