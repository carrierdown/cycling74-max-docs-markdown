# mc.rect~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Antialiased rectangular (pulse) oscillator (multichannel)

Use the `rect~` object to generate an anti-aliased rectangle wave.

**Tags:** MSP, oscillator, MSP Synthesis

## Inlets

- **0** (signal/float): (signal/float) frequency
- **1** (signal/float): (signal/float) duty cycle
- **2** (signal): (signal) sync input

## Outlets

- **0** (signal): (signal) Output

## Arguments

### frequency `number` *(optional)*

Initial frequency

First argument sets the initial frequency of the oscillator. The default is 0.

### pulse-width `number` *(optional)*

Pulse width

An optional second argument sets the pulse width. The default is 0.5.

## Messages

### `int frequency`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the pulse width of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a rectangular wave that spends equal amounts of time on the positive and negative edges of its cycle.

### `float frequency`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the pulse width of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a rectangular wave that spends equal amounts of time on the positive and negative edges of its cycle.

### `signal`

Function depends on inlet

In left inlet: Sets the frequency of the oscillator. In middle inlet: Sets the pulse width of the oscillator. Signal is wrapped into the range 0-1. A value of 0.5 will produce a rectangular wave that spends equal amounts of time on the positive and negative edges of its cycle. In right inlet: (optional) A sync signal. When the control signal crosses from below 0.5 to above 0.5, the oscillator resets itself. A `phasor~` object works well for this purpose. The classic use is to set this control signal to your fundamental frequency and "sweep" the left frequency input in a range somewhere several octaves higher than the fundamental.

### `synctrig sync-value (0 through 1)`

Set the retrigger/reset threshold

The word `synctrig` followed by a floating-point number changes the value at which the object resets itself (i.e., when the input signal crosses from below the specified number to being above it, `rect~` will reset itself).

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
- [saw~](saw~.md)
- [techno~](techno~.md)
- [tri~](tri~.md)
