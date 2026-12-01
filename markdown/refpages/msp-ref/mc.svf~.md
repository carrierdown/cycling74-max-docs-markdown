# mc.svf~

**Module:** msp · **Category:** MSP Filters, Multichannel

> State-variable filter with simultaneous outputs (multichannel)

The `svf~` object is an implementation of a state-variable filter algorithm described in Hal Chamberlin's book, "Musical Applications of Microprocessors." A unique feature of this filter object is that it produces lowpass, highpass, bandpass, and bandreject (notch) output simultaneously - all four are available as outlets.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Cutoff Frequency (Hz)
- **2** (signal/float): (signal/float) Resonance (0-1)

## Outlets

- **0** (signal): (signal) Low-pass Output
- **1** (signal): (signal) High-pass Output
- **2** (signal): (signal) Band-pass Output
- **3** (signal): (signal) Notch Output

## Arguments

### center-frequency `float` *(optional)*

Center frequency for filter

Sets the initial center frequency for the filter. The default value is 0.

### resonance `float` *(optional)*

Resonance for filter

Sets the initial resonance value for the filter. The default value is 0.01.

### Hz `symbol` *(optional)*

Set Hz frequency input mode

Sets the frequency input mode to Hz (the default mode - hence this is the same as providing no mode argument).

### linear `symbol` *(optional)*

Set linear frequency input mode

Sets the frequency input mode to linear (0 -1).

### radians `symbol` *(optional)*

Set frequency input mode in radians

Sets the frequency input mode to radians (0 -1).

## Messages

### `int center-frequency/resonance`

Function depends on inlet

In middle and right inlets: Integer values are converted to floats and can be sent in the two right inlets to change the center frequency and resonance of the filter. By default, the center frequency is expressed in Hz, where the allowable range is from 0 to one quarter of the current sampling rate. If a signal is connected to one of the inlets, a number received in that inlet is ignored. The values are sampled once every signal vector.

### `float center-frequency/resonance`

Function depends on inlet

In middle and right inlets: A `float` can be sent in the two right inlets to change the center frequency and resonance of the filter. By default, the center frequency is expressed in Hz, where the allowable range is from 0 to one quarter of the current sampling rate. For convenience, `svf~` has two additional input modes that use the more conventional input range, 0 - 1. (see the `linear` and `radians` messages). If a signal is connected to one of the inlets, a number received in that inlet is ignored. The values are sampled once every signal vector.

### `Hz`

Set the frequency input mode to Hz

In either inlet: Sets the frequency input mode to Hz (the default).

### `clear`

Clear the sample memory

Clears the object's sample-memory in case of a blow-up.

### `linear`

Set the frequency input mode to linear

In any inlet: Sets the frequency input mode to linear (0 - 1). Linear mode is simply a scaled version of the standard Hz mode, except that values in the 0-1 range traverse the full frequency range.

### `radians`

Set the frequency input mode to radians

In any inlet: Sets the frequency input mode to radians (0 - 1). Radians mode lets you set the center frequency directly -- while the input has the same range (0-1), the output has a curved frequency response that is closer to the exponential pitch scale of the human ear.

### `signal`

Function depends on inlet

In left inlet: Signal to be filtered. In middle inlet: Sets the filter center frequency in Hz. In right inlet: Sets the bandpass filter "Q" - roughly, the sharpness of the filter - where Q is defined as the filter bandwidth divided by the center frequency. Useful Q values for svf~ are typically between 0.01 and 1.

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
- [onepole~](onepole~.md)
- [lores~](lores~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
