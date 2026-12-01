# allpass~

**Module:** msp · **Category:** MSP Filters

> Apply an allpass filter effect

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

## See Also

- [biquad~](biquad~.md)
- [comb~](comb~.md)
- [cross~](cross~.md)
- [lores~](lores~.md)
- [phaseshift~](phaseshift~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
- [teeth~](teeth~.md)
