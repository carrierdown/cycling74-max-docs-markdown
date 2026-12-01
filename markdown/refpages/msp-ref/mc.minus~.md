# mc.-~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Signal subtraction (multichannel)

Use the `-~` object to perform signal subtraction (to output a signal which is the difference between two signals).

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal/float): (signal/float) This - Right Inlet
- **1** (signal/float): (signal/float) Left Inlet - This

## Outlets

- **0** (signal): (signal) Subtraction Result

## Arguments

### initial-subtraction-value `number` *(optional)*

Initial subtraction value

Sets an initial amount to subtract from the signal coming into the left inlet. If a signal is connected to the right inlet, the argument is overidden. If no argument is present, and no signal is connected to the right inlet, the initial value is `0` by default.

## Messages

### `int input`

Function depends on inlet

In left inlet: Subtracts the signal coming into the right inlet from this value. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: An amount to subtract from the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `float input`

Function depends on inlet

In left inlet: Subtracts the signal coming into the right inlet from this value. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored. In right inlet: An amount to subtract from the signal coming into the left inlet. If a signal is connected to both left and right inlets, a `float` or `int` connected to either inlet will be ignored.

### `signal`

Function depends on inlet

In left inlet: The signal coming into the right inlet or a constant value received in the right inlet is subtracted from this signal. All signal inputs to a single inlet are summed. If a signal and number are both sent to the left inlet, the specified operation will be performed with those values. In right inlet: The signal is subtracted from the signal coming into the left inlet, or a constant value received in the left inlet. All signal inputs to a single inlet are summed.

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

- [+~](+~.md)
- [!-~](!-~.md)
