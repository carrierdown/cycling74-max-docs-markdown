# mc.log~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Logarithm of a signal (multichannel)

Use the `log~` object to output a signal composed of the logarithms of its input values. You can specify the logarithmic base.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): Base

## Outlets

- **0** (signal): (signal) log of Input to Base

## Arguments

### logarithmic-base `number` *(optional)*

Logarithmic base

Sets the base of the logarithm. The default value is 0.

## Messages

### `float logarithmic-base`

Set the base of the logarithm

In right inlet: Sets the base of the logarithm. The default is 0, which is equivalent to the natural logarithm (log to the base e, or 2.71828182). log to the base of 1 is always 0.

### `signal`

Signal input to be evaluated

In left inlet: `log~` sends out a signal that is the logarithm of the input signal, to the base specified by the typed-in argument or the value most recently received in the right inlet. If a value in the signal is less than or equal to 0, `log~` sends out a value of 0.00000001.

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

- [pow~](pow~.md)
- [curve~](curve~.md)
- [sqrt~](sqrt~.md)
