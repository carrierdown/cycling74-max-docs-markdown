# mc.fzero~

**Module:** msp · **Category:** MSP Analysis, MSP Functions, Multichannel

> Fundamental frequency and pitch estimator (multichannel)

The `fzero~` object estimates the fundamental frequency of an an incoming, monophonic audio signal. It performs multiple layers of wavelet transforms on an incoming vector, comparing the spacing between the peaks in each.

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): Audio to be analyzed

## Outlets

- **0** (float): Estimated fundamental pitch
- **1** (float): Peak amplitude in analysis vector
- **2** (bang): onset detected

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Audio signal to be analyzed

audio signal to be analyzed.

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

### freqmax `(int, get/set)`

*Maximum frequency to be detected in Hertz*

Maximum frequency to detect

The maximum frequency, in Hertz, that the object will report.

### freqmin `(int, get/set)`

*Minimum frequency to be detected in Hertz*

Minimum frequency to detect

The minimum frequency, in Hertz, that the object will report.

### onsetamp `(float, get/set)`

*Amplitude change to trigger an new onset*

Amplitude threshold for detecting an onset

fzero~ gives a bang or list out the right outlet when a new event crosses this amplitude threshold.

### onsetlist `(int, get/set)`

*Onset detector output: bang or list(pitch, amplitude)*

Onset detector output: bang or list(pitch, amplitude)

TEXT_HERE

### onsetperiod `(atom_long, get/set)`

*Samples before reporting another onset*

Number of samples before reporting another onset

This attribute sets the minimum number of samples between reporting any offsets.

Values:
- `16` — samples
- `32` — samples
- `64` — samples
- `128` — samples
- `256` — samples
- `512` — samples
- `1024` — samples
- `2048` — samples
- `4096` — samples

### onsetpitch `(float, get/set)`

*Pitch change to trigger new onset in semitones*

Frequency change threshold for sending bangs

fzero~ gives a bang or list out the right outlet when the frequency changes by this amount, in in MIDI notes.

### period `(atom_long, get/set)`

*Period between analyses in samples*

Period between analyses in samples

Sets the time period between analyses in samples.

Values:
- `16` — samples
- `32` — samples
- `64` — samples
- `128` — samples
- `256` — samples
- `512` — samples
- `1024` — samples
- `2048` — samples
- `4096` — samples

### quiet `(int, get/set)`

*Silence messages in the Max Console*

Silence messages in the Max Console

TEXT_HERE

### size `(atom_long, get/set)`

*Analysis buffer size in samples*

Analysis buffer size in samples

Sets the buffer size to specify how many samples are analyzed each time.

Values:
- `128` — samples
- `256` — samples
- `512` — samples
- `1024` — samples
- `2048` — samples
- `4096` — samples

### threshold `(float, get/set)`

*Minimum amplitude for reporting pitches and onsets*

Minimum amplitude for reporting pitches and onsets

If the peak amplitude of the buffer is below this threshold, then `fzero~` will report nothing.

## See Also

- [ftom](ftom.md)
- [mtof](mtof.md)
- [peakamp~](peakamp~.md)
- [retune~](retune~.md)
- [thresh~](thresh~.md)
