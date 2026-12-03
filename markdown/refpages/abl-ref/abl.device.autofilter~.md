# abl.device.autofilter~

> Classic analog filter emulation.

TEXT_HERE

**Tags:** effect, filter

## Inlets

- **0** (signal): Left signal in
- **1** (signal): Right signal in
- **2** (signal): Left/mono sidechain in
  When `sceq` is enabled, receives the sidechain input signal. This is treated as the mono channel when `scmono` is on and as the left channel when `scmono` is off.
- **3** (signal): Right sidechain in
  When `sceq` is enabled and `scmono` is disabled, receives the right channel of the sidechain input signal.
- **4**: frequency
  Filter cutoff frequency
- **5**: resonance
  Filter resonance
- **6**: drive
  Filter drive

## Outlets

- **0**: Signal out (L)
- **1**: Signal out (R)

## Arguments

### frequency `float` *(optional)*

Filter frequency

### resonance `float` *(optional)*

Filter resonance

### drive `float` *(optional)*

Filter drive

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

TEXT_HERE

## Attributes

### circuit `(int, get/set)`

*Filter Circuit*

Filter Circuit

Select the filter circuit used for the Low-pass, High-pass, Band-pass, Notch, and Morph filters.

Values:
- `SVF` — State variable filter
- `DFM` — DFM filter

### djcontrol `(float, get/set)`

*DJ Control*

DJ Control

Controls the transition between low-pass and high-pass filtering. Values above 0.0 filter out low frequencies, while values below 0.0 filter out high frequencies. The filter resonance also shifts as the filtering changes: values near 0.0% result in only a slight boost of the emphasized frequencies; this boost grows progressively as values near -1.0 or 1.0. [-1., 1.]

### drive `(float, get/set)`

*Filter Drive*

Filter Drive

Applies additional input drive to the signal before it reaches the filter to add distortion. At 0.0, the signal remains clean and unaltered. As the `drive` value is increased, most filter types will progressively blend in the distortion for a more saturated sound. [0., 1.]

### envamount `(float, get/set)`

*Envelope Amount*

Envelope Amount

Determines the extent to which the envelope modulation affects the filter frequency. [-1., 1.]

### envattack `(float, get/set)`

*Envelope Attack*

Envelope Attack

Sets how quickly the envelope responds to rising input levels. [0., 0.1]

### envhold `(int, get/set)`

*Envelope Hold*

Envelope Hold

When on, the envelope completes the entire attack phase before the release phase is started.

### envrelease `(float, get/set)`

*Envelope Release*

Envelope Release

Sets how quickly the envelope responds to falling input levels. [0., 3.]

### filterslope `(int, get/set)`

*Filter Slope*

Filter Slope

Sets the filter slope for low-pass, high-pass, band-pass, notch, and notch + LP filters.

Values:
- `12dB` — TEXT_HERE
- `24dB` — TEXT_HERE

### filtertype `(int, get/set)`

*Filter Type*

Filter Type

Sets the filter type

Values:
- `Low-pass` — TEXT_HERE
- `High-pass` — TEXT_HERE
- `Band-pass` — TEXT_HERE
- `Notch` — TEXT_HERE
- `Morph` — TEXT_HERE
- `DJ` — TEXT_HERE
- `Comb` — TEXT_HERE
- `Resampling` — TEXT_HERE
- `Notch+LP` — TEXT_HERE
- `Vowel` — TEXT_HERE

### frequency `(float, get/set)`

*Filter Frequency*

Filter Frequency

Sets the filter cutoff frequency [20., 20000.]

### lfoamount `(float, get/set)`

*LFO Amount*

LFO Amount

Sets the amount of LFO modulation. [0., 1.]

### lfomorph `(float, get/set)`

*LFO Morph*

LFO Morph

Morphs the LFO waveform. [-1., 1.]

### lfophase `(float, get/set)`

*LFO Phase*

LFO Phase

Adjusts the offset between the left and right LFO channels. At 180 degrees, the LFO channels will be perfectly out of phase. [0., 360.]

### lfophaseoffset `(float, get/set)`

*LFO Phase Offset*

LFO Phase Offset

Shifts the starting point of both LFO channels along their waveforms. [0., 360.]

### lfoquantize `(int, get/set)`

*LFO Quantization*

LFO Quantization

Sets the quantization mode for the LFO.

Values:
- `None` — None
- `Steps` — Steps

### lforate `(float, get/set)`

*LFO Rate*

LFO Rate

Sets the LFO rate in Hz. [0.1, 60.]

### lfosmoothing `(float, get/set)`

*LFO Smoothing*

LFO Smoothing

Applies smoothing to the LFO Sample and Hold waveform. [0., 1.]

### lfospin `(float, get/set)`

*LFO Spin*

LFO Spin

Detunes the left and right LFOs relative to each other. [0., 0.5]

### lfosteps `(int, get/set)`

*LFO Steps*

LFO Steps

Defines how many discrete steps are used to divide the LFO cycle.

### lfostereo `(int, get/set)`

*Stereo Mode*

LFO Stereo Mode

Sets the LFO stereo offset mode.

Values:
- `Phase` — Phase
- `Spin` — Spin

### lfowaveform `(int, get/set)`

*LFO Waveform*

LFO Waveform

Sets the waveform used by the LFO.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Analog Triangle` — TEXT_HERE
- `Triangle 8-Step` — TEXT_HERE
- `Triangle 16-Step` — TEXT_HERE
- `Saw Up` — TEXT_HERE
- `Saw Down` — TEXT_HERE
- `Square` — TEXT_HERE
- `Random` — TEXT_HERE
- `Random Sample and Hold` — TEXT_HERE
- `Wander` — TEXT_HERE
- `Ramp Up` — TEXT_HERE
- `Ramp Down` — TEXT_HERE
- `Sharktooth` — TEXT_HERE

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### morph `(float, get/set)`

*Filter Morph*

Filter Morph

Sets the filter position in its morph cycle. For the Morph filter, you can smoothly transition between low-pass, band-pass, and high-pass filtering. For the Comb filter, you can shift the filter between either the peaks or notches that appear at multiples of the set filter `frequency`. For the Notch+LP filter, you can shift the position of the notch relative to the low-pass cutoff. For the Vowel filter, you can increasingly normalize the gain of the formants. [0., 1.]

### morphslope `(int, get/set)`

*Morph Filter Slope*

Morph Filter Slope

Sets the filter slope for the Morph filter.

Values:
- `6dB` — TEXT_HERE
- `12dB` — TEXT_HERE
- `24dB` — TEXT_HERE
- `48dB` — TEXT_HERE

### output `(float, get/set)`

*Output Gain*

Output Gain

Defines the wet signal level at the output of the device in dB. [-70., 0.]

### oversample `(int, get/set)`

*Oversample*

Oversample

Activates oversampling hi-quality mode, which helps reduce unwanted artifacts.

### resonance `(float, get/set)`

*Filter Resonance*

Filter Resonance

Defines the amount of emphasis at the cutoff frequency specified by `frequency`. [0., 1.]

### sceq `(int, get/set)`

*Sidechain EQ*

Sidechain EQ

When enabled, the internal envelope will only react to the range of frequencies specified by the set filter type and Sidechain EQ controls. By default, a high-pass filter is selected, so the envelope primarily responds to transients, while slower components such as synth envelopes or kick drum tails are ignored.

### sceqtype `(int, get/set)`

*Sidechain EQ Type*

Sidechain EQ Type

Select the filter type used for the sidechain EQ.

Values:
- `Low Shelf` — TEXT_HERE
- `Bell` — TEXT_HERE
- `High Shelf` — TEXT_HERE
- `Low-pass` — TEXT_HERE
- `Band-pass` — TEXT_HERE
- `High-pass` — TEXT_HERE

### scfrequency `(float, get/set)`

*Sidechain EQ Frequency*

Sidechain EQ Frequency

Sets the frequency of sidechain input EQ filtering. [30., 15000.]

### scgain `(float, get/set)`

*Sidechain Gain*

Sidechain Gain

Adjusts the level of the external sidechain signal. [-15., 15.]

### sclisten `(int, get/set)`

*Sidechain Listen*

Sidechain Listen

Enable this switch to bypass the device's output so that only the sidechain input is audible. This is useful for fine-tuning the sidechain settings.

### scmono `(int, get/set)`

*Sidechain Mono*

Sidechain Mono

Converts the sidechain signal to mono so that the envelope follower modulation is identical across the left and right channels. When enabled, only the third inlet of the object is used as a sidechain signal. When disabled, both the third and fourth inlets will be used.

### scresonance `(float, get/set)`

*Sidechain EQ Q*

Sidechain EQ Q

Sets the resonance of the sidechain EQ filter. [0.1, 12.]

### softclip `(int, get/set)`

*Soft Clip*

Soft Clip

Enable to apply soft clipping to the device output. This is useful for limiting any peaks caused by high resonance values.

### vowelformant `(float, get/set)`

*Vowel Formant*

Vowel Formant

Morphs through the following vowels: a, e, i, o, and u. [0., 1.]

### vowelpitch `(float, get/set)`

*Vowel Pitch*

Vowel Pitch

Shifts the formants up or down by the set number of semitones. [-36., 36.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.channeleq~](abl.device.channeleq~.md)
- [abl.dsp.dfm~](abl.dsp.dfm~.md)
- [abl.dsp.filther~](abl.dsp.filther~.md)
- [abl.dsp.vowel~](abl.dsp.vowel~.md)
