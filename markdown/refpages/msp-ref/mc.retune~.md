# mc.retune~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Ztx-based pitch detection and pitchshift (multichannel)

TEXT_HERE

**Tags:** TEXT_HERE

## Inlets

- **0** (Signal): original signal
- **1** (Signal): pitch (Hz)
- **2** (Signal): detune modulation (Cents)

## Outlets

- **0** (Signal): retuned signal
  The retuned output signal.
- **1** (Signal): detected frequency
  The detected frequency.
- **2** (Signal): closest note
  The closest note detected.
- **3** (Signal): deviation in cents
  The deviation in cents from the closest note detected.
- **4** (List): closest note and deviation in cents
  A list composed of the closest note and the deviation in cents from the closest note detected.

## Arguments

### standard pitch `int`

Standard pitch

Reference tuning in Hz, the default is 440 Hz.

## Messages

### `list MIDI note`

Enable/disable notes in scale via MIDI notes

MIDI notes as list e.g. “60 100” and “60 0” to enable/disable notes in the current notelist. If the default 12 tone chromatic scale is active, sending the note C3 (60) will enable note 0 (60 modulo 12), which is C.

### `defaulttuning`

Reset to default tuning

Go back to the default 12 note chromatic tuning.

### `flush`

Clear current notelist

The `flush` message is used in conjunction with sending MIDI notes and will re-enable all notes in a scale.

### `getlatency`

Report current latency

Report the latency in samples introduced by the retune~ object out the rightmost outlet.

### `signal`

Specify pitch or detune modulation

Signal values in the second or third inlets are used to lock the retuned signal to a specific pitch (Hz) (inlet 2) or to de fine detune modulation (inlet 3) values (Cents).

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

### correction_ambience_threshold `(float, get/set)`

*Correction Ambience Threshold*

Correction Ambience Threshold

Set the automatic bypass when the signal contains too much noise or background ambience (reverb). A value between 0.2 and 0.4 is usually a good starting point. Range: (-10...10).

Default: `0.3`

### correction_amount `(float, get/set)`

*Correction Amount*

Correction Amount

Set the amount of pitch correction. 0 means no correction, 100 means full correction.

Default: `100.`

### correction_bypass `(float, get/set)`

*Correction Autobypass Threshold*

Correction Autobypass Threshold

Define the sibilance threshold at which the original signal is passed through unaffected. This bypass switch is required to make sure that sibilances in vocal recordings don’t sound too processed. A default setting of 100 is good.

Default: `100.`

### correction_threshold `(float, get/set)`

*Correction Threshold*

Correction Threshold

Define the threshold at which the correction takes effect. For most applications this should be set to 0 as this will correct notes that are more that 0 cent off, wrt their ideal pitch. A setting of 10 will allow a pitch deviation of 10 cents in either direction before the correction takes effect.

Default: `0.`

### enablednotes `(atom, size 36, get/set)`

*Enabled Notes*

Enabled Notes

Either the keyword “all” or a list of notes in the range from 0 to the size of the current scale minus 1 (0.. 11 in the case of a chromatic scale) determines which notes retune will quantize to. That list may also be sent in the form of a message (e.g. enablednotes 0 2 3 5 7 9 10).

Default: `all`

### notebase `(int, get/set)`

*Note Base*

Base note for the currently used scale.

TEXT_HERE

Values:
- `C` — TEXT_HERE
- `C#` — TEXT_HERE
- `D` — TEXT_HERE
- `D#` — TEXT_HERE
- `E` — TEXT_HERE
- `F` — TEXT_HERE
- `F#` — TEXT_HERE
- `G` — TEXT_HERE
- `G#` — TEXT_HERE
- `A` — TEXT_HERE
- `A#` — TEXT_HERE
- `B` — TEXT_HERE

### notelist `(symbol, size 36, get/set)`

*Notes in Octave*

Notes in Octave

A list of note values or relations is used to specified the scale values used for retuning. The format follows the format used in the Scala definition standard. e.g.: Chromatic Scale: 100 200 300 400 500 600 700 800 900 1000 1100 Major Scale: 200 400 500 700 900 1100 Pythagorean Major Scale: 9/8 81/64 4/3 3/2 27/16 243/128

### pitchdetection `(int, get/set)`

*Detect pitch*

Detect pitch

Returns the average pitch of the segment that is currently being analyzed. This can be used as a pitch detector. A return value of 0.0 means that no coherent pitch could be estimated. You should expect an output fundamental frequency in the range of 50 Hz to 1000 Hz. Please note that this feature is experimental and might produce unpredictable results. In particular, it might introduce octave errors for the measured pitch depending on the input signal. Output as a signal from the second outlet.

### quality `(int, get/set)`

*Retune Quality*

Retune Quality

Sets the relative quality for retuning operations.

Values:
- `basic` — Basic quality for retuning calculations (the default)
- `good` — Good quality for retuning calculations
- `better` — Better quality for retuning calculations
- `best` — Highest quality for retuning calculations

### reportlatency `(int, get/set)`

*Report latency*

Report latency

Enable (1) or disable (0) sending latency information out the right outlet of the `retune~` object. Latency is reported in samples.

### retune `(int, get/set)`

*Turn on retune*

Turn on retune

Enable (1) or disable (0) retuning.

### use_16bit `(int, get/set)`

*Use 16bit processing*

Use 16-bit processing

Enable (1) or disable (0) 16-bit processing. Better CPU performance can be obtained by using 16-bit processing, and it is reccomended if you are using the object for pitch detection and not retuning.

### windowsize `(int, get/set)`

*Windowsize*

Windowsize

Specifies the window size to be used for retuning calculations. The range is between 16 samples and the currently used signal vector size.

Default: `0`

## See Also

- [fbinshift~](fbinshift~.md)
- [freqshift~](freqshift~.md)
- [fzero~](fzero~.md)
- [gizmo~](gizmo~.md)
- [hilbert~](hilbert~.md)
- [pitchshift~](pitchshift~.md)
