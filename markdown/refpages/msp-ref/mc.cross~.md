# mc.cross~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Third-order crossover filter (multichannel)

Use the `cross~` object as a pair of symmetrical low+high pass 3rd order filters with lowpass and highpass outlets you can use separately or in combination to form a crossover filter.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Crossover Frequency (Hz)

## Outlets

- **0** (signal): (signal) Lowpass Filtered Output
- **1** (signal): (signal) Highpass Filtered Output

## Arguments

### cutoff-frequency `float`

Initial cutoff frequency

Obligatory. The argument sets the initial cutoff frequency for the lowpass and the highpass parts of the output signal.

## Messages

### `int cutoff-frequency`

Set the lowpass and highpass cutoff frequencies

In right inlet: Converted to `float`. Sets the filter cutoff frequency for both the lowpass and the highpass parts of the output signal.

### `float cutoff-frequency`

Set the lowpass and highpass cutoff frequencies

In right inlet: Sets the filter cutoff frequency for both the lowpass and the highpass parts of the output signal.

### `clear`

Set the filters' output memories to 0

Sets the filters' output memories to 0(this is helpful in case you blow it up).

### `signal`

Function depends on inlet

In left inlet: Any signal to be filtered. In right inlet: Sets the filter cutoff frequency for both the lowpass and the highpass parts of the output signal.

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

- [allpass~](allpass~.md)
- [biquad~](biquad~.md)
- [filtergraph~](filtergraph~.md)
- [lores~](lores~.md)
- [onepole~](onepole~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
