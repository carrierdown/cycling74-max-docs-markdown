# mc.maximum~

**Module:** msp · **Category:** MSP Analysis, MSP Modifiers, Multichannel

> Compare two signals, output the maximum (multichannel)

`maximum~` outputs a signal which is the maximum of two input signals.

**Tags:** MSP, MSP Analysis, MSP Modifiers

## Inlets

- **0** (Signal): (signal) Signal to be compared with Right Inlet
- **1** (Signal): (signal) Signal to be compared with Left Inlet

## Outlets

- **0** (Signal): (signal) Maximum of Left and Right Signals

## Arguments

### initial-comparison-value `number` *(optional)*

Comparison value

Sets an initial comparison value for the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored.

## Messages

### `int comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `float comparison-value`

Compare value with left input signal

In right inlet: A number to be used for comparison with the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is compared to a signal coming into the right inlet, or a constant value received in the right inlet. The greater of the two values is sent out the outlet. In right inlet: The signal is used for comparison with the signal coming into the left inlet.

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

- [<=~](<=~.md)
- [>~](>~.md)
- [>=~](>=~.md)
- [==~](==~.md)
- [!=~](!=~.md)
- [minimum~](minimum~.md)
