# mc.+=~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Signal accumulator (multichannel)

`+=~` adds all the values it receives. The result can grow very large, very fast.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) Accumulator Input
- **1** (signal): (signal) Accumulator Input

## Outlets

- **0** (signal): (signal) Accumulator Output

## Arguments

### initial-sum `float` *(optional)*

Initial value

Sets the initial value for the sum. The default is 0.

## Messages

### `bang`

Reset the sum to 0

Resets the sum to 0.

### `set stored-sum`

Set the stored value without triggering output

The word `set`, followed by a number, sets the stored value to that number, without triggering output.

### `signal`

Add input sample added to all previous samples

Each sample of the input is added to all previous samples to produce a running sum. For instance, assuming the sum started at 0, an input signal consisting of 1, 1, 1, 1 would produce 1, 2, 3, 4 as an output signal.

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
