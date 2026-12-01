# mc.%~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Divide two signals, output the remainder (multichannel)

`%~` is a signal remainder operator. If signals are connected to both inlets, the left signal is divided by the right signal, and the remainder is output. If a signal is only connected to left inlet, it is divided to the argument or a float in the right inlet. Note that multiple signals in the same inlet add together automatically.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal/float): (signal/float) This Right Inlet
- **1** (signal/float): (signal/float) Left Inlet This

## Outlets

- **0** (signal): (signal) Modulo Result

## Arguments

### initial-divisor `number` *(optional)*

Initial divisor

Sets an initial value by which to divide the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored. If no argument is present, and no signal is connected to the right inlet, the initial value is `1` by default.

## Messages

### `int dividend/divisor`

Function depends on inlet

In left inlet: The number is divided by the signal coming into the right inlet. If a signal is also connected to the left inlet, a `float` or `int` is ignored. In right inlet: A number by which to divide the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `float dividend/divisor`

Function depends on inlet

In left inlet: The number is divided by the signal coming into the right inlet. If a signal is also connected to the left inlet, a `float` or `int` is ignored. In right inlet: A number by which to divide the signal coming into the left inlet. If a signal is also connected to the right inlet, a `float` or `int` is ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is divided by a signal coming into the right inlet, or a constant value received in the right inlet, and the remainder is sent out the outlet. In right inlet: The signal is used as the divisor, to be divided into the signal coming into the left inlet, or the constant value received in the left inlet.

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
- [/~](/~.md)
