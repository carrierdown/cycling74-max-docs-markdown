# mc.allpass~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Apply an allpass filter effect (multichannel)

Use the `allpass~` object to filter an input with an allpass filter. The allpass filter has a flat magnitude response but a complex phase response, typically delaying sharp transients.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Delay in ms
- **2** (signal/float): (signal/float) Gain Coefficient

## Outlets

- **0** (signal): (signal) Filter Output

## Arguments

### max-delay `float` *(optional)*

Maximum delay time

The maximum delay time. Defaults to 10 ms if not specified.

### initial-delay `float` *(optional)*

Initial delay time

### gain `float` *(optional)*

Gain coefficient

## Messages

### `float filter-parameter`

Function depends on inlet

Middle inlet: The delay time in milliseconds Right inlet: The gain coefficient

### `clear`

Reset the filter state

TEXT_HERE

### `signal`

Function depends on inlet

Left inlet: The signal to be filtered Middle inlet: The delay time in milliseconds Right inlet: The gain coefficient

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

- [biquad~](biquad~.md)
- [comb~](comb~.md)
- [cross~](cross~.md)
- [lores~](lores~.md)
- [phaseshift~](phaseshift~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
- [teeth~](teeth~.md)
