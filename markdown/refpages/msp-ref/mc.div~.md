# mc./~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Divide one signal by another (multichannel)

Use the `/~` object is to multiply a signal coming into the left inlet by the reciprocal of either the initial argument or an `int` or `float` received in the right inlet.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal/float): (signal/float) This / Right Inlet
- **1** (signal/float): (signal/float) Left Inlet / This

## Outlets

- **0** (signal): (signal) Division Result

## Arguments

### initial-divisor `number` *(optional)*

Divisor

Sets an initial value by which to divide the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored. If no argument is present, and no signal is connected to the right inlet, the initial value is `1` by default.

## Messages

### `int dividend/divisor`

Function depends on inlet

In left inlet: The number is divided by the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: A number by which to divide the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `float dividend/divisor`

Function depends on inlet

In left inlet: The number is divided by the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: A number by which to divide the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is divided by a signal coming into the right inlet, or a constant value received in the right inlet. All signal inputs to a single inlet are summed. If a signal and number are both sent to the left inlet, the specified operation will be performed with those values. In right inlet: The signal is used as the divisor, to be divided into the signal coming into the left inlet, or the constant value received in the left inlet. All signal inputs to a single inlet are summed.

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

- [!/~](!/~.md)
- [*~](*~.md)
- [%~](%~.md)
