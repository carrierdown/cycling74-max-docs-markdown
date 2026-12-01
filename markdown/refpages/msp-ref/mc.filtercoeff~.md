# mc.filtercoeff~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Signal-rate filter coefficient generator (multichannel)

The `filtercoeff~` object is a signal-rate filter coefficient calculator for the `biquad~` object. It calculates the filter coefficients from three higher-level parameters: frequency, amplitude and resonance (Q) or slope (S). Its internal calculations are based on those of the `filtergraph~` object.

**Tags:** MSP

## Inlets

- **0** (signal/float): (signal/float) Frequency
- **1** (signal/float): (signal/float) Gain
- **2** (signal/float): (signal/float) Q

## Outlets

- **0** (signal): (signal) Gain (FF Coefficient 0)
- **1** (signal): (signal) FF Coefficient 1
- **2** (signal): (signal) FF Coefficient 2
- **3** (signal): (signal) FB Coefficient 1
- **4** (signal): (signal) FB Coefficient 2

## Arguments

### default-filter-type `symbol` *(optional)*

Default filter type

A symbol argument may be used to set the default filter type (highpass, lowpass, etc...).

### resampling-factor `int` *(optional)*

Resampling factor

An optional second argument can be used to specify a resampling factor.

## Messages

### `int filter-parameters`

Function depends on inlet

Integer values are converted to `float`. In 1st inlet: Sets the center or cutoff frequency parameter for the filter and causes output. In 2nd inlet: Sets the gain parameter for the filter and causes output. In 3rd inlet: Sets the Q (resonance) or S (slope) parameter for the filter and causes output. (note that the term slope is only used for the third parameter of shelving filters, and is roughly equivalent to resonance).

### `float filter-parameters`

Function depends on inlet

In 1st inlet: Sets the center or cutoff frequency parameter for the filter and causes output. In 2nd inlet: Sets the gain parameter for the filter and causes output. In 3rd inlet: Sets the Q (resonance) or S (slope) parameter for the filter and causes output. (note that the term slope is only used for the third parameter of shelving filters, and is roughly equivalent to resonance)

### `list center-frequency initial-gain Q`

Set the filter parameters

A list of up to 3 floats will specify the center-frequency, the gain, and the Q-factor respectively. A signal connected to any inlet where these parameters would normally be received will override any input from a `list` and the effects of these parameters are completely dependent on what type of filter is chosen.

### `allpass center-frequency Q`

Set the filter to allpass mode

In left inlet: The word `allpass` sets the filter type to allpass mode. The frequency response of the filter is based on two parameters: center/cutoff frequency and Q (resonance). The gain parameter is set to unity gain (1.0). An allpass filter is designed to modify the phase response, leaving a flat amplitude response

### `bandpass center-frequency Q`

Set the filter to bandpass mode

In left inlet: The word `bandpass` sets the filter type to bandpass mode. The frequency response of the filter is based on two parameters: center frequency and Q (resonance). The gain parameter is set to unity gain (1.0).

### `bandstop center-frequency Q`

Set the filter to bandstop mode

In left inlet: The word `bandstop` sets the filter type to bandstop mode. The frequency response of the filter is based on two parameters: center frequency and Q (resonance). The gain parameter is set to unity gain (1.0).

### `gainapass center-frequency initial-gain Q`

Set the filter to allpass mode with user-controllable gain

In left inlet: The word `gainapass` sets the filter type to allpass mode with user-controllable gain. The frequency response of the filter is based on three parameters: center/cutoff frequency, gain, and Q (resonance), although only the gain parameter has an effect on the amplitude response. An allpass filter is designed to modify the phase response, leaving a flat amplitude response

### `gainbpass center-frequency initial-gain Q`

Set the filter to bandpass mode with user-controllable gain

In left inlet: The word `gainbpass` sets the filter type to bandpass mode with user-controllable gain. The frequency response of the filter is based on three parameters: center frequency, gain, and Q (resonance).

### `gainbstop center-frequency initial-gain Q`

Set the filter to bandstop mode with user-controllable gain

In left inlet: The word `gainbstop` sets the filter type to bandstop mode with user-controllable gain. The frequency response of the filter is based on three parameters: center frequency, gain, and Q (resonance).

### `gainhpass center-frequency initial-gain Q`

Set the filter to high mode with user-controllable gain

In left inlet: The word `gainhpass` sets the filter type to highpass mode with user-controllable gain. The frequency response of the filter is based on three parameters: cf (cutoff frequency) gain, and Q (resonance).

### `gainlpass center-frequency initial-gain Q`

Set the filter to lowpass mode with user-controllable gain

In left inlet: The word `gainlpass` sets the filter type to lowpass mode with user-controllable gain. The frequency response of the filter is based on three parameters: cf (cutoff frequency) gain, and Q (resonance).

### `gainresonant center-frequency initial-gain Q`

Set the filter to resonant bandpass mode

In left inlet: The word `gainrtesonant` sets the filter type to resonant mode (resonant bandpass filter) with user-controllable gain. The frequency response of the filter is based on three parameters: center frequency, gain, and Q (resonance).

### `highpass center-frequency Q`

Set the filter to highpass mode

In left inlet: The word `highpass` sets the filter type to highpass mode. The frequency response of the filter is based on two parameters: cf (cutoff frequency) and Q (resonance). The gain parameter is set to unity gain (1.0).

### `highshelf center-frequency initial-gain Q`

Set the filter to highshelf mode

In left inlet: The word `highshelf` sets the filter type to highshelf mode. The frequency response of the filter is based on three parameters: cutoff frequency, gain, and S (slope).

### `lowpass center-frequency Q`

Set the filter to lowpass mode

In left inlet: The word `lowpass` sets the filter type to lowpass mode. The frequency response of the filter is based on two parameters: cf (cutoff frequency) and Q (resonance). The gain parameter is set to unity gain (1.0).

### `lowshelf center-frequency initial-gain Q`

Set the filter to lowshelf mode

In left inlet: The word `lowshelf` sets the filter type to lowshelf mode. The frequency response of the filter is based on three parameters: cutoff frequency, gain, and S (slope).

### `off filter-type`

Pass the unfiltered signal to the outputs

In left inlet: The word `off` sets the filter type to off mode whereby the dry, unfiltered signal is passed to the outputs.

### `peaknotch center-frequency initial-gain Q`

Set the filter to peaknotch mode

In left inlet: The word `peaknotch` sets the filter type to peaknotch mode. The frequency response of the filter is based on three parameters: center/cutoff frequency, gain, and Q (resonance).

### `resamp resampling-factor`

Set the resampling factor

### `resonant center-frequency Q`

Set the filter to resonant bandpass mode

In left inlet: The word `resonant` sets the filter type to resonant mode (resonant bandpass filter). The frequency response of the filter is based on two parameters: center frequency and Q (resonance). The gain parameter is set to unity gain (1.0).

### `signal`

Function depends on inlet

In 1st inlet: Sets the center or cutoff frequency parameter for the filter and causes output. In 2nd inlet: Sets the gain parameter for the filter and causes output. In 3rd inlet: Sets the Q (resonance) or S (slope) parameter for the filter and causes output. (note that the term slope is only used for the third parameter of shelving filters, and is roughly equivalent to resonance)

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
- [cascade~](cascade~.md)
- [delay~](delay~.md)
- [filtergraph~](filtergraph~.md)
- [lores~](lores~.md)
- [reson~](reson~.md)
- [teeth~](teeth~.md)
