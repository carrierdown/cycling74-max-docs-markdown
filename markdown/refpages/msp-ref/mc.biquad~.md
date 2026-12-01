# mc.biquad~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Two-pole, two-zero filter (multichannel)

`biquad~` implements a two-pole, two-zero filter using the following equation: y[n] = a0 * x[n] + a1 * x[n-1] + a2 * x[n-2] - b1 * y[n-1] - b2 * y[n-2] You can specify the coefficients a0, a1, a2, b1, and b2 as signals or floats (if you make the filter explode by making the b coefficients too high, you can recover (after lowering them) with the `clear` message, or by turning the audio on and off).

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): Input
- **1** (signal/float): Input Gain (Filter coefficient a0)
- **2** (signal/float): Filter coefficient a1
- **3** (signal/float): Filter coefficient a2
- **4** (signal/float): Filter coefficient b1
- **5** (signal/float): Filter coefficient b2

## Outlets

- **0** (signal): Output

## Arguments

### a0 `float`

a0 coefficient initial value

Set the initial value for the a0 filter coefficient. If a signal is connected to the second inlet, the coefficient supplied as an argument is ignored.

### a1 `float`

a1 coefficient initial value

Set the initial value for the a1 filter coefficient. If a signal is connected to the third inlet, the coefficient supplied as an argument is ignored.

### a2 `float`

a2 coefficient initial value

Set the initial value for the a2 filter coefficient. If a signal is connected to the fourth inlet, the coefficient supplied as an argument is ignored.

### b1 `float`

b1 coefficient initial value

Set the initial value for the b1 filter coefficient. If a signal is connected to the fifth inlet, the coefficient supplied as an argument is ignored.

### b2 `float`

b2 coefficient initial value

Set the initial value for the b2 filter coefficient. If a signal is connected to the sixth inlet, the coefficient supplied as an argument is ignored.

## Messages

### `int filter-coefficient`

Function depends on inlet

Converted to `float`. The coefficients in inlets 2 to 6 may be specified by a number instead of a signal. If a signal is also connected to the inlet, the number value is ignored.

### `float filter-coefficient`

Function depends on inlet

The coefficients in inlets 2 to 6 may be specified by a `float` instead of a signal. If a signal is also connected to the inlet, the `float` is ignored.

### `list a0 a1 a2 b1 b2`

Set the filter using a list of five filter coefficients

The five filter coefficients can be provided as a `list` in the left inlet. The first number in the `list` is coefficient a0, the next is a1, and so on. If a signal is connected to a given inlet, the coefficient supplied in the `list` for that inlet is ignored.

### `clear`

Clear the `biquad~` object's memory

Clears the `biquad~` object's memory of previous inputs and outputs, resetting xn-1, xn-2, yn-1, and yn-2 to 0.

### `dictionary dictionary-name`

Use a `filterdesign` dictionary's filter coefficients

The word `dictionary`, followed by a symbol that references a named `filterdesign` object dictionary (set via the `name` attribute), will cause the `biquad~` object to use the dictionary values for filter coefficients.

### `signal`

Function depends on inlet

In left inlet: Signal to be filtered. The filter mixes the current input sample with the two previous input samples and the two previous output samples according to the formula: yn = a0xn + a1xn-1 + a2xn-2 - b1yn-1 - b2yn-2. In 2nd inlet: Amplitude coefficient a0, for scaling the amount of the current input to be passed directly to the output. In 3rd inlet: Amplitude coefficient a1, for scaling the amount of the previous input sample to be added to the output. In 4th inlet: Amplitude coefficient a2, for scaling the amount of input sample n-2 to be added to the output. In 5th inlet: Amplitude coefficient b1, for scaling the amount of the previous output sample to be added to the current output. In right inlet: Amplitude coefficient b2, for scaling the amount of output sample n-2 to be added to the current output..

### `stoke a0 a1 a2 b1 b2`

Preload filter coefficients

The word `stoke`, followed by a list that specifies a set of filter coefficient values, will preload the filter so that it starts in a given initial state, allowing the filter to be used for purposes such as a ringing oscillator.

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

### smooth `(int, get/set)`

*Smooth Coefficient Changes*

Filter coefficient smoothing toggle

Toggles the smoothing of filter coeffient changes.

Default: `1`

## See Also

- [buffir~](buffir~.md)
- [cascade~](cascade~.md)
- [comb~](comb~.md)
- [cross~](cross~.md)
- [filtercoeff~](filtercoeff~.md)
- [filtergraph~](filtergraph~.md)
- [lores~](lores~.md)
- [onepole~](onepole~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
- [teeth~](teeth~.md)
