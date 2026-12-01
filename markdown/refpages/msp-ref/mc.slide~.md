# mc.slide~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Filter a signal logarithmically (multichannel)

Use the `slide~` object for envelope following and lowpass filtering.

The `slide~` object filters an input signal logarithmically between changes in signal value. The formula is y (n) = y (n-1) + ((x (n) - y (n-1))/slide).

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal, float): Slide up
- **2** (signal, float): Slide down

## Outlets

- **0** (signal): (signal) Output

## Arguments

### slide-up `float` *(optional)*

Slide up value

Specifies the slide up value. The default is 1. (Also accepts integers for these arguments as well as the associated messages which address these parameter settings.)

### slide-down `float` *(optional)*

Slide down value

A second argument specifies the slide down value. The default is 1. (Also accepts integers for these arguments as well as the associated messages which address these parameter settings.)

## Messages

### `int slide-up/down-value`

Set the slide up/down value

In middle inlet: Use an `int` to set the slide-up value. In right inlet: Use an `int` to set the slide-down value.

### `float slide-up/down-value`

Set the slide up/down value

In middle inlet: Use a `float` to set the slide-up value. In right inlet: Use a `float` to set the slide-down value.

### `reset`

Set the current output sample value to 0

Sets the current output sample value to 0 (the next incoming value will smoothly transition from that 0).

### `signal`

Signal to be filtered

In left inlet: A signal to be filtered. Whenever a new value is received, `slide~` filters the input signal logarithmically between changes in signal value using the formula: y (n) = y (n-1) + ((x (n) - y (n-1))/slide) A given sample output from `slide~` is equal to the last sample's value plus the difference between the last sample's value and the input divided by the slide value. Given a slide value of 1, the output will therefore always equal the input. Given a slide value of 10, the output will only change 1/10th as quickly as the input. This can be particularly useful for lowpass filtering or envelope following. In middle inlet: Use a signal to set the slide-up value. In right inlet: Use a signal to set the slide-down value.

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

## Attributes

### slidedown `(float, get/set)`

*Slide Down*

Set the slide down value

The `slidedown` attribute specifies the slide-down value to be used when an incoming value is less than the current value.

### slideup `(float, get/set)`

*Slide Up*

Set the slide up value

The `slideup` attribute specifies the slide-up value to be used when an incoming value is greater than the current value.

## See Also

- [rampsmooth~](rampsmooth~.md)
