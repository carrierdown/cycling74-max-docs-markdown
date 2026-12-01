# mc.saw~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Antialiased sawtooth oscillator (multichannel)

Use the `saw~` object to generate an anti-aliased sawtooth wave.

**Tags:** MSP, oscillator, MSP Synthesis

## Inlets

- **0** (signal/float): (signal/float) frequency
- **1** (signal): (signal) sync trigger

## Outlets

- **0** (signal): (signal) Input signal

## Arguments

### initial-frequency `number` *(optional)*

Initial frequency

Sets the initial frequency of the oscillator. The default is 0.

## Messages

### `int frequency`

Set the oscillator frequency

In left inlet: Sets the frequency of the oscillator.

### `float frequency`

Set the oscillator frequency

In left inlet: Sets the frequency of the oscillator.

### `signal`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In right inlet: (optional) A sync signal. When the control signal crosses from below 0.5 to above 0.5, the oscillator resets itself. A `phasor~` object works well for this purpose. The classic use is to set this control signal to your fundamental frequency and "sweep" the left frequency input in a range somewhere several octaves higher than the fundamental.

### `synctrig trigger-value`

Set the threshold value for oscillator reset

Sets the value which an input signal crosses at which the oscillator will reset itself.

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

- [cycle~](cycle~.md)
- [phasor~](phasor~.md)
- [rect~](rect~.md)
- [saw~](saw~.md)
- [techno~](techno~.md)
- [tri~](tri~.md)
