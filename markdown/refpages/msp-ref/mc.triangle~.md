# mc.triangle~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Triangle/ramp wavetable (multichannel)

`triangle~` is a triangle/ramp wavetable with signal input to change phase offset of the peak value. The default lo/hi points are -1. and 1., but may be changed using the lo/hi messages.

**Tags:** MSP, oscillator, MSP Functions

## Inlets

- **0** (signal): (signal) Phase
- **1** (signal/float): (signal/float) Point 1

## Outlets

- **0** (signal): (signal) Output

## Arguments

### peak-value-phase-offset `float` *(optional)*

Peak value phase offset

Peak value phase offset, expressed as a fraction of a cycle, from 0 to 1.0. The default is `0.5`. A value of 0 produces a ramp waveform when the triangle~ object is driven by a `phasor~`, and a value of 1.0 produces a sawtooth waveform.

## Messages

### `float triangular-control`

Function depends on inlet

In left inlet: Any signal, float, or an input signal progressing from 0 to 1 is used to scan the `triangle~` object's wavetable. The output of a `phasor~` or some other audio signal can be used to control `triangle~` as an oscillator, treating the contents of the wavetable as a repeating waveform. In right inlet: Peak value phase offset, expressed as a fraction of a cycle, from 0 to 1.0. The default is 0.5. Scanning through the `triangle~` object's wavetable using output of a `phasor~` with a phase offset value of 0 produces a ramp waveform, and a phase offset of 1.0 produces a sawtooth waveform.

### `signal`

Function depends on inlet

In left inlet: Any signal, float, or an input signal progressing from 0 to 1 is used to scan the `triangle~` object's wavetable. The output of a `phasor~` or some other audio signal can be used to control `triangle~` as an oscillator, treating the contents of the wavetable as a repeating waveform. In right inlet: Peak value phase offset, expressed as a fraction of a cycle, from 0 to 1.0. The default is 0.5. Scanning through the `triangle~` object's wavetable using output of a `phasor~` with a phase offset value of 0 produces a ramp waveform, and a phase offset of 1.0 produces a sawtooth waveform.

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

Sets the maximum value of `triangle~` for signal output. The default value is `1`

### lo `(float, get/set)`

*Minimum Value*

Minimum Value

Sets the minimum value of `triangle~` for signal output. The default value is `-1`

## See Also

- [buffer~](buffer~.md)
- [cos~](cos~.md)
- [phasor~](phasor~.md)
- [trapezoid~](trapezoid~.md)
- [tri~](tri~.md)
- [wave~](wave~.md)
