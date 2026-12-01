# mc.wave~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Variable size wavetable (multichannel)

`wave~` reads from a portion of a `buffer~` to produce a repeating waveform, given a signal input that goes between 0 and 1 (for example, using a `phasor~`) to define the position in the buffer. When the `wave~` object is instantiated as `mcs.wave~` its outputs are combined into a single multichannel output but otherwise it functions identically to `wave~`.

**Tags:** MSP, oscillator, MSP Sampling

## Inlets

- **0** (signal): (signal) Table Position (from 0 to 1)
- **1** (signal/float): ((signal/float) Starting Table Location in ms
- **2** (signal/float): (signal/float) Ending Table Location in ms

## Outlets

- **0** (signal): (signal) Output

## Arguments

### buffer-name `symbol`

Set the buffer name

Obligatory. Names the `buffer~` object whose sample memory is used by `wave~` for its stored waveform. Note that if the underlying data in a `buffer~` changes, the signal output of `wave~` will change, since it does not copy the sample data in a `buffer~`. `wave~` always uses the first channel of a multi-channel `buffer~`.

### start-point `number` *(optional)*

Set waveform start point

After the `buffer~` name argument, you can type in a value for the start and end points of the waveform as millisecond offset from the beginning of a `buffer~` object's sample memory. By default, the start point is 0. If you want to set a non-zero start point but retain the sample end as the waveform end point, use only a single typed-in argument after the `buffer~` name. The `wave~` object uses the `buffer~` sampling rate to determine loop points. If a `signal` is connected to the start point (middle) inlet, the initial waveform start point argument is ignored.

### end-point `number` *(optional)*

Set waveform end point

After the start point argument, you can type in a value for the end point of the waveform, as a millisecond offsets from the beginning of a `buffer~` object's sample memory. By default, the end point is the end of the sample. If a `signal` is connected to the end point (right) inlet, the initial waveform end point is ignored.

### number-of-output-channels `int` *(optional)*

Set number of output channels

Sets the number of output channels, which determines the number of outlets that the `wave~` object will have. If the `buffer~` object being played by `wave~` has more channels than the number of outputs of `wave~`, the extra channels are not played. If the `buffer~` object has fewer channels, the extra `wave~` signal outputs are 0.

## Messages

### `int start/end-point`

Function depends on inlet

In middle or right inlets: Numbers can be used instead of signal objects to control the start and end points of the waveform, provided a `signal` is not connected to the inlet that receives the number. The `wave~` object uses the `buffer~` sampling rate to determine loop points.

### `float start/end-point`

Function depends on inlet

In middle or right inlets: Numbers can be used instead of signal objects to control the start and end points of the waveform, provided a `signal` is not connected to the inlet that receives the number. The `wave~` object uses the `buffer~` sampling rate to determine loop points.

### `list start/end-point`

Start/end points

A list message sent to the left inlet with two values will set the start and end points of the waveform in milliseconds. The first value determines the start point and the second value determines the endpoint.

### `(mouse)`

Open a file buffer display window

Double-clicking on the `wave~` object will open a window that displays the audio file loaded in the buffer associated with the object.

### `set buffer-name start-point (millisecond-offset) end-point (millisecond-offset)`

Set the `buffer~` used by `wave~` for its stored waveform

The word `set`, followed by a `symbol`, sets the `buffer~` used by `wave~` for its stored waveform. The `symbol` can optionally be followed by two values setting new waveform start and end points. If the values are not present, the default start and end points (the start and end of the sample) are used. If signal objects are connected to the start and/or end point inlets, the start and/or end point values are ignored.

### `signal`

Function depends on inlet

In left inlet: Input signal values progressing from 0 to 1 are used to scan a specified range of samples in a `buffer~` object. The output of a `phasor~` can be used to control `wave~` as an oscillator, treating the range of samples in the `buffer~` as a repeating waveform. However, note that when changing the frequency of a `phasor~` connected to the left inlet of `wave~`, the perceived pitch of the signal coming out of `wave~` may not correspond exactly to the frequency of `phasor~` itself if the stored waveform contains multiple or partial repetitions of a waveform. You can invert the `phasor~` to play the waveform backwards. In middle inlet: The start of the waveform as a millisecond offset from the beginning of a `buffer~` object's sample memory. In right inlet: The end of the waveform as a millisecond offset from the beginning of a `buffer~` object's sample memory.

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

### interp `(int, get/set)`

*Interpolation mode*

Set the wavetable interpolation mode

The interpolation modes are: `Value`- `Description` `0`- No interpolation. Wavetable interpolation is disabled using the interp 0 message. `1`- High-quality linear interpolation (default) `2`- Low-quality linear interpolation. This mode uses the interpolation method found in MSP 1.x versions of the `wave~` object. While this mode is faster than mode 1, it cannot play `buffer~` objects of arbitrary length and produces more interpolation artifacts. `3`- Cosine interpolation `4`- Cubic interpolation `5`- Spline interpolation `6`- Hermite interpolation

Values:
- `None` — No interpolation
- `Linear` — TEXT_HERE
- `Low-Quality` — TEXT_HERE
- `Cosine` — Cosine interpolation
- `Cubic` — Cubic interpolation
- `Spline` — Spline interpolation
- `Hermite` — Hermite interpolation

### interp_bias `(float, get/set)`

*Hermite interpolation bias*

Set the bias parameter for Hermite interpolation

TEXT_HERE

### interp_tension `(float, get/set)`

*Hermite interpolation tension*

Set the tension parameter for Hermite interpolation

TEXT_HERE

## See Also

- [2d.wave~](2d.wave~.md)
- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [groove~](groove~.md)
- [phasor~](phasor~.md)
- [play~](play~.md)
- [sync~](sync~.md)
