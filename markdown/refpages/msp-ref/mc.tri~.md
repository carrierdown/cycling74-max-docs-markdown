# mc.tri~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Antialiased triangular oscillator (multichannel)

`tri~` generates a triangle wave whose component frequencies are resistant to aliasing.

**Tags:** MSP, oscillator, MSP Synthesis

## Inlets

- **0** (signal/float): (signal/float) Frequency
- **1** (signal/float): (signal/float) Duty Cycle
- **2** (signal): (signal/float) Sync Input

## Outlets

- **0** (signal): (signal) Output

## Arguments

### initial-frequency `number` *(optional)*

Initial oscillator frequency

The first argument sets the initial frequency of the oscillator. The default is 0.

### duty-cycle `float` *(optional)*

Duty Cycle

The second argument sets the duty cycle. The default is 0.5. Input values are constrained to be between 0.05 and 0.95.

## Messages

### `int frequency`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the duty cycle of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a triangular wave that spends equal amounts of time sloping positively and negatively. Input values are constrained to be between 0.05 and 0.95.

### `float frequency`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the duty cycle of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a triangular wave that spends equal amounts of time sloping positively and negatively. Input values are constrained to be between 0.05 and 0.95.

### `signal`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the duty cycle of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a triangular wave that spends equal amounts of time sloping positively and negatively. Input values are constrained to be between 0.05 and 0.95. In right inlet: (optional) A sync signal. When the control signal crosses from below 0.5 to above 0.5, the oscillator resets itself. A `phasor~` object works well for this purpose. The classic use is to "sweep" this control signal in a frequency range somewhere at least three or four octaves higher than the fundamental frequency.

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
- [triangle~](triangle~.md)
