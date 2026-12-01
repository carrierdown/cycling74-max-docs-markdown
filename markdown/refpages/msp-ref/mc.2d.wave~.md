# mc.2d.wave~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Two-dimensional wavetable (multichannel)

`2d.wave~` is similar to `wave~`, but with an additional axis. A given ms range of an audio file will be divided into n rows. Y phase input will determine which row(s) will be used for playback. When the `2d.wave~` object is instantiated as `mcs.2d.wave~` its outputs are combined into a single multichannel output but otherwise it functions identically to `2d.wave~`.

Try loading a 16-bar loop and setting your rows to be 16 (or 7 for that matter). Try also using a short (150 ms or so) section of an audio file as a 2-d wave table. Set the phasor of one axis to be very fast, and one to be very slow.

**Tags:** MSP, oscillator, MSP Sampling

## Inlets

- **0** (signal): (signal) X Table Position (from 0 to 1)
- **1** (signal): (signal) Y Table Position (from 0 to 1)
- **2** (signal/float): (signal/float) Starting Table Location in ms
- **3** (signal/float): (signal/float) Ending Table Location in ms

## Outlets

- **0** (signal): (signal) Channel 1 Output

## Arguments

### buffer-name `symbol`

Buffer name

Obligatory. Names the `buffer~` object whose sample memory is used by `2d.wave~` for its stored waveform. Note that if the underlying data in a `buffer~` changes, the signal output of `2d.wave~` will change, since it does not copy the sample data in a `buffer~`. `2d.wave~` always uses the first n channels of a multi-channel `buffer~`, where n is the number of the `2d.wave~` object's output channels. The default number of channels, set by the third argument to the `2d.wave~` object, is `1`.

### start and end-points `number` *(optional)*

Waveform start/end points

After the `buffer~` name argument, you can type in values for the start and end points of the waveform, as millisecond offsets from the beginning of a `buffer~` object's sample memory. By default the start point is 0 and the end point is the end of the sample. If you want to set a non-zero start point but retain the sample end as the waveform end point, use only a single typed-in argument after the `buffer~` name. If a `signal` is connected to the start point (middle) inlet, the initial waveform start point argument is ignored. If a `signal` is connected to the end point (right) inlet, the initial waveform end point is ignored. The number of channels in the buffer~ file and the number of rows to be used may also be specified.

### number-of-output-channels `int` *(optional)*

Number of output channels

Sets the number of output channels, which determines the number of outlets that the `2d.wave~` object will have. The maximum number of channels is 8. The default is 1. If the audio file being played has more output channels than the `2d.wave~` object, higher-numbered channels will not be played. If the audio file has fewer channels, the signals coming from the extra outlets of `2d.wave~` will be 0.

### rows `int` *(optional)*

Default rows

Sets the inital number of `rows` to divide the file into.

## Messages

### `int start and end-points`

Function depends on inlet

In 3rd or 4th inlets: Numbers can be used instead of signal objects to control the start and end points of the waveform, provided a signal is not connected to the inlet that receives the number.

### `float start and end-points`

Function depends on inlet

In 3rd or 4th inlets: Numbers can be used instead of signal objects to control the start and end points of the waveform, provided a signal is not connected to the inlet that receives the number.

### `list ARG_NAME_0`

TEXT_HERE

### `(mouse)`

Open file buffer display window

Double-clicking on the `2d.wave~` object will open a window that displays the audio file loaded in the buffer associated with the object.

### `rows number-of-divisions`

Set the number of sections to divide the file into

The word `rows`, followed by an int, sets the number of rows a given range of an audio file will be divided into. The phase input signal value received in the 2nd inlet of `2d.wave~` determines which row(s) are used for playback. The default value is 0.

### `set buffer-name start-point? end-point?`

Set the `buffer~` used by `2d.wave~`

The word `set`, followed by a symbol, sets the `buffer~` used by `2d.wave~` for its stored waveform. The symbol can optionally be followed by two values setting new waveform start and end points. If the values are not present, the default start and end points (the start and end of the sample) are used. If signal objects are connected to the start and/or end point inlets, the start and/or end point values are ignored.

### `signal`

Function depends on inlet

In left inlet: Input signal values progressing from 0 to 1 are used to scan a specified range of samples in a `buffer~` object. The output of a `phasor~` can be used to control `2d.wave~` as an oscillator, treating the range of samples in the `buffer~` as a repeating waveform. However, note that when changing the frequency of a `phasor~` connected to the left inlet of `2d.wave~`, the perceived pitch of the signal coming out of 2d.wave~ may not correspond exactly to the frequency of `phasor~` itself if the stored waveform contains multiple or partial repetitions of a waveform. You can invert the `phasor~` to play the waveform backwards. In 2nd inlet: Input signal values progressing from 0 to 1 are used to determine which of the row(s) specified by the `rows` message will be used for playback. You can invert the `phasor~` to reverse the order in which rows are played. In 3rd inlet: The start of the waveform as a millisecond offset from the beginning of a `buffer~` object's sample memory. In 4th inlet: The end of the waveform as a millisecond offset from the beginning of a `buffer~` object's sample memory.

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

- [buffer~](buffer~.md)
- [groove~](groove~.md)
- [phasor~](phasor~.md)
- [play~](play~.md)
- [wave~](wave~.md)
