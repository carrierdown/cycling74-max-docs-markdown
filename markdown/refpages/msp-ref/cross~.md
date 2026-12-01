# cross~

**Module:** msp · **Category:** MSP Filters

> Third-order crossover filter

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

## See Also

- [allpass~](allpass~.md)
- [biquad~](biquad~.md)
- [filtergraph~](filtergraph~.md)
- [lores~](lores~.md)
- [onepole~](onepole~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
