# mc.!/~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Signal division (inlets reversed) (multichannel)

The `!/~` object functions just like the `/~` object, but the inlet order is reversed.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Right Operand in Left Inlet!
- **1** (signal/float): (signal/float) Left Operand in Right Inlet!

## Outlets

- **0** (signal): (signal) Quotient Out

## Arguments

### initial-divisor `number` *(optional)*

Set initial divisor value

Sets an initial value by which to divide the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is ignored. If no argument is present, and no signal is connected to the right inlet, the initial value is `1` by default.

## Messages

### `int input`

Function depends on inlet

In left inlet: A number by which to divide the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: The number is divided by the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `float input`

Function depends on inlet

In left inlet: A number by which to divide the signal coming into the right inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: The number is divided by the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `signal`

Function depends on inlet

In left inlet: The signal is used as the divisor, to be divided into the signal coming into the right inlet, or the constant value received in the right inlet. All signal inputs to a single inlet are summed. If a signal and number are both sent to the left inlet, the specified operation will be performed with those values. In right inlet: The signal is divided by a signal coming into the left inlet, or a constant value received in the left inlet. All signal inputs to a single inlet are summed.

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

- [*~](*~.md)
