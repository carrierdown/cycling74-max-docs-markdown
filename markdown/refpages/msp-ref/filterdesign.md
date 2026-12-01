# filterdesign

**Module:** msp · **Category:** MSP Filters

> Create a filter specification

Use the `filterdesign` object to create a [dictionary](dict) containing a specification for a filter that can be realized by several other objects including the `cascade~` object.

**Tags:** MSP, Audio, Filter, MSP Filters

## Inlets

- **0**: bang generates filter responses

## Outlets

- **0**: filter coefficients

## Messages

### `bang`

Generate filterdesign dictionary using current attributes and output it

Sending a `bang` will generate the filterdesign dictionary using current attributes and send it out the first outlet.

### `(mouse)`

Double-click to open filterdesign dictionary

Double-click the `filterdesign` object to open a dictionary editor window and view or edit the current attributes.

## Attributes

### frequency `(float, size 2, get/set)`

*Cutoff Frequencies*

Cutoff frequency/frequencies

Filter cutoff frequencies specified in units defined by the units attribute. For lowpass and highpass filters a single frequency will be used to define the cutoff. For bandpass and bandstop filters two frequencies are required.

### name `(symbol, get/set)`

*Dictionary Name*

Name to which the output dictionary is bound

TEXT_HERE

### order `(int, get/set)`

*Order*

Order of the filter

The order of the filter, which is to say the number of poles and zeroes. For reference, the `biquad~` object is a second-order filter (2 poles and 2 zeroes).

### passband_ripple `(float, get/set)`

*Frame Size*

Magnitude ripple in Chebyshev Type 1 filter passband

Magnitude ripple in the passband for Chebyshev Type 1 filters in decibels. Higher amounts of ripple will provide a narrower transition band given a constant order for the filter.

### response `(symbol, get/set)`

*Response*

Filter response shape

TEXT_HERE

Values:
- `lowpass` — Low frequencies pass through, high frequencies are attenuated
- `highpass` — High frequencies pass through, low frequencies are attenuated
- `bandpass` — A band of frequencies pass through, low and high frequencies are attenuated
- `bandstop` — A band of frequencies are attenuated, low and high frequencies pass through

### samplerate `(int, get/set)`

*Sample Rate*

Samplerate used when unit attribute is set to hertz

Samplerate used when unit attribute is set to hertz. If the samplerate is set to zero then MSP's samplerate will be used.

### sos_output `(int, get/set)`

*Second-Order Section Coefficients*

Inclusion of coefficients for second-order-sections in the output dictionary

Inclusion of coefficients for second-order-sections in the output dictionary. This is the native format used by `cascade~`, `zplane~`, and `filtergraph~`.

### stopband_attenuation `(float, get/set)`

*Chebyshev-II Stopband Attenuation*

Minimum attenuation in Chebyshev Type 2 filter stopband

Minimum attenuation in Chebyshev Type 2 filter stopband in decibels. For given order of filter, greater attenuation results in a wider transition band and less attenuation in the stopband results in a narrower transition band.

### tf_output `(int, get/set)`

*Transfer Function Coefficients*

Include single-section transfer function coefficients in the output dictionary

Include single-section transfer function coefficients in the output dictionary. This representation works well for low-ordered filters but quickly becomes subject to floating-point precision roundoff as the order of the filter increases.

### topology `(symbol, get/set)`

*Topology*

Organization of the zeroes and poles used to realize the filter

The organization of the zeroes and poles used to realize the filter.

Values:
- `butterworth` — Gentle transition, flat passband, monotonically decreasing stopband
- `chebyshev-1` — Steepest transition, definable ripple in passband, monotonically decreasing stopband
- `chebyshev-2` — Moderate transition, flat passband, definable ripple in the stopband

### units `(symbol, get/set)`

*Frequency Units*

Units of measurement for specifying frequencies

TEXT_HERE

Values:
- `hertz` — Cycles per second, based on the samplerate attribute
- `normalized` — Range from 0.0 to 1.0; 1.0 is the nyquist frequency
- `radians` — Range from 0.0 to pi; pi is the nyquist frequency

### zpk_output `(int, get/set)`

*Zeroes, Poles, and Gain*

Include zeroes-poles-gain representation in the output dictionary

Include zeroes-poles-gain representation in the output dictionary. Zeroes-poles-gain (ZPK) provides a more accurate representation of the filter's response than the single-section transfer function (see tf_output attribute) for higher-order filters. If calculating coefficients for second-order-sections (see sos_output attribute) the ZPK representation is calculated as an intermediary stage.

## See Also

- [filterdetail](filterdetail.md)
- [plot~](plot~.md)
- [cascade~](cascade~.md)
