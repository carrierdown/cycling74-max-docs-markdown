# mc.cascade~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Cascaded series of biquad filters (multichannel)

Use the `cascade~` to filter an input signal using a series of biquad filters.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) signal to be filtered
- **1** (list): (signal) list of filter coefficients

## Outlets

- **0** (signal): (signal) filtered signal out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `list filter-coefficients`

Set the filter coefficients using sets of five biquad coefficients

The filter coefficients can be provided as a `list` in the left or right inlet. The coefficients should be in sets of five, each set corresponding to a second-order section or biquad. The first five coefficients in the `list` are used for the first second-order section in the series, the next five for the second, and so on.

### `bypass operational-flag`

Bypass the filter and output a dry signal

The word `bypass` followed by a nonzero number will turn bypass mode on and cause the dry unfiltered signal to pass through to the object's outlet; followed by a 0 will output the filtered signal.

### `clear`

Reset all filter coefficients and sample memory

Resets all coefficients and sample-memory to 0.

### `dictionary dictionary-name`

Use a `filterdesign` dictionary's filter coefficients

The word `dictionary`, followed by a symbol that references a named `filterdesign` object dictionary (set via the `name` attribute), will cause the `cascade~` object to use the dictionary values for filter coefficients.

### `signal`

Signal to be filtered

In left inlet: Signal to be filtered. The signal is filtered by a series of two-pole two-zero (i.e. biquad) filters, often referred to as "second order sections".

### `zero operational-flag`

Mute the filtered signal

The word `zero` followed by a nonzero number will cause the filtered signal to be muted; followed by a 0 will output the filtered signal (this will not prevent the unfiltered signal from appearing at the outlet when bypass mode is turned on).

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
- [buffir~](buffir~.md)
- [comb~](comb~.md)
- [filtergraph~](filtergraph~.md)
- [lores~](lores~.md)
- [onepole~](onepole~.md)
- [reson~](reson~.md)
- [teeth~](teeth~.md)
