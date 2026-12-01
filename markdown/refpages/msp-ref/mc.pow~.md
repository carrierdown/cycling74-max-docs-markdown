# mc.pow~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Signal power function (multichannel)

`pow~` raises the base value (set in the right inlet) to the power of the exponent (set in the left inlet). Either inlet can receive a `signal`, `float` or `int`.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal/float): (signal/float) Input
- **1** (signal/float): (signal/float) Base

## Outlets

- **0** (signal): (signal) Base raised to Input

## Arguments

### base-value `number` *(optional)*

Base value

Sets the base value. The default value is 0. If a `signal` is connected to the right inlet, the argument is ignored.

## Messages

### `int ARG_NAME_0`

TEXT_HERE

### `float exponent/base-value`

Function depends on inlet

In left inlet: Sets the exponent. If there is a `signal` connected to the left inlet, a number received in the left inlet is ignored. In right inlet: Sets the base value. If there is a signal connected to the right inlet, a number received in the right inlet is ignored.

### `signal`

Function depends on inlet

In left inlet: Sets the exponent. In right inlet: Sets the base value.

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

- [log~](log~.md)
- [curve~](curve~.md)
