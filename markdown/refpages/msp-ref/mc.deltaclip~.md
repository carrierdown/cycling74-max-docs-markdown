# mc.deltaclip~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Limit changes in signal amplitude (multichannel)

`deltaclip~` limits the change between samples in an incoming signal. It is similar to the `clip~` object, but it limits amplitude changes with respect to slope rather than amplitude.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (double): (float) Delta min
- **2** (double): (float) Delta max

## Outlets

- **0** (signal): (signal) Output

## Arguments

### minimum-slope-value `float` *(optional)*

Minimum slope value

Initial minimum slope value for the rate of change of the output signal. If no argument is supplied, the minimum limit is initially set to `0`. If a signal is connected to the middle inlet, the corresponding argument is ignored.

### minimum and maximum-slope-values `float` *(optional)*

Maximum slope value

Initial maximum slope value for the rate of change of the output signal. If no argument is supplied, the maximum limit is initially set to `0`. If a signal is connected to the right inlet, the corresponding argument is ignored.

## Messages

### `int minimum and maximum-slope-value`

Function depends on inlet

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative. In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `float minimum and maximum-slope-value`

Function depends on inlet

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative. In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `ft1 minimum-slope-value`

Set the minimum slope value

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative.

### `ft2 maximum-slope-value`

Set the maximum slope value

In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `reset`

Reset minimum/maximum slope values

Resets the minimum and maximum slope values to the default value of 0.

### `signal`

In left inlet: Any signal

In left inlet: Any signal.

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

- [clip~](clip~.md)
