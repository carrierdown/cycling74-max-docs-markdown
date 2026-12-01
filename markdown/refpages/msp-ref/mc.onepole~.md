# mc.onepole~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Single-pole lowpass filter (multichannel)

The `onepole~` object implements the simplest of IIR filters, providing a 6dB per octave attenuation. This filter is very efficient and useful for gently rolling off harsh high end and for smoothing out control signals.

The standard difference equation for this filter is y(n) = a_{0} x(n) + b_{1} y(n-1) Where b_{1} = 1 - a_{0} which can be factored down to y(n) = y(n-1) + a_{0}[ x(n) - y(n-1) ] As the value of the a_{0} coefficient is lowered (b_{1} increases) the input will be increasingly smoothed and the effective cutoff frequency (f_c) lowered. Calculating the a_0 coefficient from the f_c cutoff frequency is performed with the equation a_{0} = sin(f_c * (pi/nyquist)) where f_s is the sampling frequency and f_c the cutoff frequency expressed in Hertz. `onepole~` is a more efficient implementation of a `biquad~` object with the following coefficients: a_{0} &= a_{0} a_{1} &= 0 a_{2} &= 0 b_{1} &= -b_{1} b_{2} &= 0 Note the sign flip for b_{1} as biquad uses flipped signs for the feedback coefficients.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) filter input
- **1** (signal or float): (signal or float) Cutoff Frequency (Hz)

## Outlets

- **0** (signal): (signal) filter output

## Arguments

### center-frequency `float` *(optional)*

Center frequency

Sets the center frequency for the filter, as described above.

### Hz/linear/radians `symbol` *(optional)*

Frequency input mode

Using the symbols `Hz`, `linear`, or `radians` for an optional second argument sets the frequency input mode. The default mode is Hz (which is the same as providing no mode argument). Using the `linear` argument sets the frequency input mode to linear (0 - 1). Using the `radians` argument sets the frequency input mode to radians (0 - 1).

## Messages

### `int center-frequency (Hz)`

Set the filter frequency

In right inlet: Sets the frequency for the filter (if no signal is connected). By default, frequency is expressed in Hz, where the allowable range is from 0 to one fourth of the current sampling rate. For convenience, `onepole~` has two additional input modes that use the more conventional input range, 0 - 1 (see the `linear` and `radians` messages).

### `float center-frequency (Hz or 0 through 1 specified by object-argument)`

Set the filter frequency

In right inlet: Sets the frequency for the filter (if no signal is connected). By default, frequency is expressed in Hz, where the allowable range is from 0 to one fourth of the current sampling rate. For convenience, `onepole~` has two additional input modes that use the more conventional input range, 0 - 1 (see the `linear` and `radians` messages).

### `Hz`

Set the frequency input mode to Hz.

In either inlet: Sets the frequency input mode to Hz (the default).

### `clear`

Clear the filter's internal state

In either inlet: Clears the internal state of onepole~. Since onepole~ does not have the inherent instability of other filter types, this should never be necessary.

### `linear`

Set the frequency input mode to linear

In either inlet: Sets the frequency input mode to linear (0 - 1). Linear mode is simply a scaled version of the standard Hz mode, except that values in the 0-1 range traverses the full frequency range.

### `radians`

Set the frequency input mode to radians

In either inlet: Sets the frequency input mode to radians (0 - 1). Radians mode lets you set the center frequency (f_c) of the equation directly, while the input has the same range (0-1), the output has a curved frequency response that is closer to the exponential pitch scale of the human ear.

### `signal`

Function depends on inlet

In left inlet: Signal to be filtered. In right inlet: A signal can be used to set the frequency for the filter, with the same effect as a float. If a signal is connected to this inlet, its value is sampled once every signal vector.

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
- [reson~](reson~.md)
- [svf~](svf~.md)
