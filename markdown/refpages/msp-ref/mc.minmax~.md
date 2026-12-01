# mc.minmax~

**Module:** msp · **Category:** MSP Analysis, MSP Modifiers, Multichannel

> Compute minimum/maximum signal values (multichannel)

`minmax~` computes the minimum and maximum values of an input signal and outputs signals which are the maximum signal and the minimum signal as well as outputs of the minimum and maximum floats.

**Tags:** MSP, MSP Analysis, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (signal): Reset Input

## Outlets

- **0** (signal): (signal) Minimum
- **1** (signal): (signal) Maximum
- **2** (double): (float) Minimum
- **3** (double): (float) Maximum

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output minimum/maximum values

Sends floating-point values corresponding to the minimum and maximum signal values out the 3rd and 4th outputs.

### `reset`

Reset minimum/maximum values to zero

Resets the current minimum and maximum values to the default (0).

### `signal`

Evaluate this signal for minimum/maximum values

In left inlet: signal to be evaluated for minimum and maximum values. In right inlet: A non-zero signal value will reset the current minimum and maximum.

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

- [meter~](meter~.md)
- [peakamp~](peakamp~.md)
- [snapshot~](snapshot~.md)
