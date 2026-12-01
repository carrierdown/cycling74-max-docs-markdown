# mc.sig~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Convert numbers into audio signals (multichannel)

Use the `sig~` object to convert regular numbers into audio signals.

The `sig~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Functions

## Inlets

- **0** (float): (signal) Order Forcing, float Sets Value

## Outlets

- **0** (signal): (signal) Output

## Arguments

### initial-output-value `number` *(optional)*

Initial signal values

One or more numbers set the initial output signal values. The number of values entered determines the number of outlets.

## Messages

### `int input`

Number to be output as a `signal`

TEXT_HERE

### `float input`

Number to be output as a `signal`

TEXT_HERE

### `list input`

Set output values

A list sets values for each output corresponding to the position of the number in the list.

### `set index value`

Set the value for each output

The message `set` followed by an int, then a float, sets the value for a specified index. The first `int` argument sets the index (outlet). The second `float` argument sets the value for that index. The index starts at 0 for the leftmost outlet.

### `signal`

Has no effect

If a signal patch cord is connected to the inlet of `sig~`, the value of the signal will be ignored. However, you can use the connection to influence the order of DSP operations. The connection guarantees that `sig~` and whatever is connected to it will occur after any objects connected to the inlet of `sig~`. This advanced technique is known as **order forcing**.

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

- [line~](line~.md)
- [mcs.sig~](mcs.sig~.md)
- [snapshot~](snapshot~.md)
