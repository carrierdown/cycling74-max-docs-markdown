# abl.device.roar~

> Three-stage saturator

A three-stage saturation effect with flexible modulation.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel
- **2** (dict): Mod Matrix State

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `getmod ARG_NAME_0`

Gets the modulation matrix state

The modulation matrix state will be output as a dictionary from the third outlet of the object.

### `mod ARG_NAME_0`

Modulation

Sets a modulation source, target, and amount. Available sources are: 'lfo1', 'lfo2', 'env', and 'noise'. Modulation targets are 'input', 'tone_amount', 'tone_frequency', 'blend', 'stage1_amount', 'stage1_bias', 'stage1_level', 'stage1_frequency', 'stage1_resonance', 'stage1_morph', 'stage1_peak', 'stage2_amount', 'stage2_bias', 'stage2_level', 'stage2_frequency', 'stage2_resonance', 'stage2_morph', 'stage2_peak', 'stage3_amount', 'stage3_bias', 'stage3_level', 'stage3_frequency', 'stage3_resonance', 'stage3_morph', 'stage3_peak', 'lfo1_rate', 'lfo1_morph', 'lfo2_rate', 'lfo2_morph', 'noise_rate', 'feedback_amount', 'feedback_time','feedback_frequency', 'feedback_bandwidth', 'output', and 'drywet'.

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### blend `(float, get/set)`

*Blend*

Blend

Creates a blend between the first and second stages when in serial, parallel, or mid/side routing mode. [0., 1.]

### compressor_amount `(float, get/set)`

*Compressor Amount*

Compressor Amount

Sets the amount of main bus compression. [0., 1.]

### compressor_highpass `(int, get/set)`

*Compressor Sidechain HP Filter*

Compressor Sidechain HP Filter

Activates a highpass filter for the analysis signal used in the compressor's sidechain. This is useful to reduce the amount of gain reduction for low frequency signals.

### crossover_high `(float, get/set)`

*High Crossover Frequency*

High Crossover Frequency

Sets the frequency of the higher crossover band. [200., 18000.]

### crossover_low `(float, get/set)`

*Low Crossover Frequency*

Low Crossover Frequency

Sets the frequency of the lower crossover band. [20., 5000.]

### enable_filter_1 `(int, get/set)`

*Filter 1*

Filter 1

Enables/disables filter 1.

### enable_filter_2 `(int, get/set)`

*Filter 2*

Filter 2

Enables/disables filter 2.

### enable_filter_3 `(int, get/set)`

*Filter 3*

Filter 3

Enables/disables filter 3.

### enable_shaper_1 `(int, get/set)`

*Shaper 1*

Shaper 1

Enables/disables shaper 1.

### enable_shaper_2 `(int, get/set)`

*Shaper 2*

Shaper 2

Enables/disables shaper 2.

### enable_shaper_3 `(int, get/set)`

*Shaper 3*

Shaper 3

Enables/disables shaper 3.

### enable_stage_1 `(int, get/set)`

*Stage 1*

Stage 1

Enables/disables stage 1.

### enable_stage_2 `(int, get/set)`

*Stage 2*

Stage 2

Enables/disables stage 2.

### enable_stage_3 `(int, get/set)`

*Stage 3*

Stage 3

Enables/disables stage 3.

### envelope_attack `(float, get/set)`

*Envelope Attack Time*

Envelope Attack Time

Sets the envelope attack time in seconds. [0., 0.1]

### envelope_filter_frequency `(float, get/set)`

*Envelope Filter Frequency*

Envelope Filter Frequency

Sets the envelope filter frequency in Hz. [50., 18000.]

### envelope_filter_width `(float, get/set)`

*Envelope Filter Width*

Envelope Filter Width

Sets the envelope filter bandwidth. [0.5, 9.]

### envelope_gain `(float, get/set)`

*Envelope Gain*

Envelope Gain

Sets the amplitude of the envelope follower modulator in dB. [-70.6, 36.]

### envelope_release `(float, get/set)`

*Envelope Release Time*

Envelope Release Time

Sets the envelope release time in seconds. [0.01, 3.]

### envelope_threshold `(float, get/set)`

*Envelope Threshold*

Envelope Threshold

Sets the envelope threshold in dB. [-70.6, 0.]

### feedback_amount `(float, get/set)`

*Feedback Amount*

Feedback Amount

Sets the amount of feedback. [0., 1.]

### feedback_delay `(float, get/set)`

*Feedback Delay*

Feedback Delay

Sets the delay time of the feedback stage in seconds. [0.001, 0.5]

### feedback_frequency `(float, get/set)`

*Feedback Frequency*

Feedback Frequency

Sets the frequency in Hz of the feedback filter. [50., 18000.]

### feedback_gate `(int, get/set)`

*Feedback Gate*

Feedback Gate

Enables/disables the feedback gate. The feedback gate ensures that feedback is silenced once no signal is detected at the input of the object.

### feedback_invert `(int, get/set)`

*Invert Feedback*

Invert Feedback

Enables/disables inverting the phase of the feedback signal.

### feedback_width `(float, get/set)`

*Feedback Filter Width*

Feedback Filter Width

Sets the width of the bandpass filter in the feedback path. [0.5, 9.]

### filter_frequency_1 `(float, get/set)`

*Filter 1 Frequency*

Filter 1 Frequency

Filter 1 cutoff frequency (Hz). [20., 20000.]

### filter_frequency_2 `(float, get/set)`

*Filter 2 Frequency*

Filter 2 Frequency

Filter 2 cutoff frequency (Hz). [20., 20000.]

### filter_frequency_3 `(float, get/set)`

*Filter 3 Frequency*

Filter 3 Frequency

Filter 3 cutoff frequency (Hz). [20., 20000.]

### filter_morph_1 `(float, get/set)`

*Filter 1 Morph*

Filter 1 Morph

Sets the filter's position in its morph cycle. The morph filter can be continuously morphed between low-pass, high-pass, band-pass, and notch filtering. [0., 1.]

### filter_morph_2 `(float, get/set)`

*Filter 2 Morph*

Filter 2 Morph

Sets the filter's position in its morph cycle. The morph filter can be continuously morphed between low-pass, high-pass, band-pass, and notch filtering. [0., 1.]

### filter_morph_3 `(float, get/set)`

*Filter 3 Morph*

Filter 3 Morph

Sets the filter's position in its morph cycle. The morph filter can be continuously morphed between low-pass, high-pass, band-pass, and notch filtering. [0., 1.]

### filter_peak_gain_1 `(float, get/set)`

*Filter 1 Peak Gain*

Filter 1 Peak Gain

Boost or attenuate a specific frequency range for the stage 1 peak filter. [-12., 12.]

### filter_peak_gain_2 `(float, get/set)`

*Filter 2 Peak Gain*

Filter 2 Peak Gain

Boost or attenuate a specific frequency range for the stage 2 peak filter. [-12., 12.]

### filter_peak_gain_3 `(float, get/set)`

*Filter 3 Peak Gain*

Filter 3 Peak Gain

Boost or attenuate a specific frequency range for the stage 3 peak filter. [-12., 12.]

### filter_resonance_1 `(float, get/set)`

*Filter 1 Resonance*

Filter 1 Resonance

Filter 1 resonance. [0., 1.]

### filter_resonance_2 `(float, get/set)`

*Filter 2 Resonance*

Filter 2 Resonance

Filter 2 resonance. [0., 1.]

### filter_resonance_3 `(float, get/set)`

*Filter 3 Resonance*

Filter 3 Resonance

Filter 3 resonance. [0., 1.]

### filter_type_1 `(int, get/set)`

*Filter 1 Type*

Filter 1 Type

Values:
- `Lowpass` — TEXT_HERE
- `Bandpass` — TEXT_HERE
- `Highpass` — TEXT_HERE
- `Notch` — TEXT_HERE
- `Peak` — TEXT_HERE
- `Morph` — TEXT_HERE
- `Comb` — TEXT_HERE
- `Resampling` — TEXT_HERE

### filter_type_2 `(int, get/set)`

*Filter 2 Type*

Filter 2 Type

Values:
- `Lowpass` — TEXT_HERE
- `Bandpass` — TEXT_HERE
- `Highpass` — TEXT_HERE
- `Notch` — TEXT_HERE
- `Peak` — TEXT_HERE
- `Morph` — TEXT_HERE
- `Comb` — TEXT_HERE
- `Resampling` — TEXT_HERE

### filter_type_3 `(int, get/set)`

*Filter 3 Type*

Filter 3 Type

Values:
- `Lowpass` — TEXT_HERE
- `Bandpass` — TEXT_HERE
- `Highpass` — TEXT_HERE
- `Notch` — TEXT_HERE
- `Peak` — TEXT_HERE
- `Morph` — TEXT_HERE
- `Comb` — TEXT_HERE
- `Resampling` — TEXT_HERE

### filterpre1 `(int, get/set)`

*Stage 1 Filter Pre*

Stage 1 Filter Pre

Sets whether the filter processes the input before (1) or after (0) the shaper.

### filterpre2 `(int, get/set)`

*Stage 2 Filter Pre*

Stage 2 Filter Pre

Sets whether the filter processes the input before (1) or after (0) the shaper.

### filterpre3 `(int, get/set)`

*Stage 3 Filter Pre*

Stage 3 Filter Pre

Sets whether the filter processes the input before (1) or after (0) the shaper.

### input_gain `(float, get/set)`

*Input Gain*

Input Gain

Sets the input gain in dB. [-24., 24.]

### lfo1waveform `(int, get/set)`

*LFO 1 Waveform*

LFO 1 Waveform

Sets the waveform for the LFO 1 modulator.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Square` — TEXT_HERE
- `Ramp up` — TEXT_HERE
- `Ramp down` — TEXT_HERE

### lfo2waveform `(int, get/set)`

*LFO 2 Waveform*

LFO 2 Waveform

Sets the waveform for the LFO 2 modulator.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Square` — TEXT_HERE
- `Ramp up` — TEXT_HERE
- `Ramp down` — TEXT_HERE

### lfo_frequency_1 `(float, get/set)`

*LFO 1 Frequency*

LFO 1 Frequency

Sets the LFO 1 frequency in Hz. [0.01, 10.]

### lfo_frequency_2 `(float, get/set)`

*LFO 2 Frequency*

LFO 2 Frequency

Sets the LFO 2 frequency in Hz. [0.01, 10.]

### lfo_morph_1 `(float, get/set)`

*LFO 1 Morph*

LFO 1 Morph

Sets the amount of morph of the LFO 1 shape. [0., 1.]

### lfo_morph_2 `(float, get/set)`

*LFO 2 Morph*

LFO 2 Morph

Sets the amount of morph of the LFO 2 shape. [0., 1.]

### lfo_smooth_1 `(float, get/set)`

*LFO 1 Smooth*

LFO 1 Smooth

Sets the amount of smoothing of the LFO 1 shape. [0., 1.]

### lfo_smooth_2 `(float, get/set)`

*LFO 2 Smooth*

LFO 2 Smooth

Sets the amount of smoothing of the LFO 2 shape. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### modmatrixname `(symbol, get/set)`

*Mod Matrix Dictionary Name*

Mod Matrix Dictionary Name

Sets the name of the dictionary that contains the modulation matrix state.

### noise_frequency `(float, get/set)`

*Noise Frequency*

Noise Frequency

Sets the noise frequency in Hz. [0.01, 10.]

### noise_smoothing `(float, get/set)`

*Noise Smoothing*

Noise Smoothing

Sets the noise smoothing. Only affects noise when in sample and hold mode. [0., 1.]

### noise_type `(int, get/set)`

*Noise Type*

Noise Type

Sets the type of noise used in the noise modulator.

Values:
- `Simplex` — TEXT_HERE
- `Wander` — TEXT_HERE
- `Sample and hold` — TEXT_HERE
- `Brown` — TEXT_HERE

### output_gain `(float, get/set)`

*Output Gain*

Output Gain

Sets the gain of the output signal in dB. [-48., 12.]

### routing `(int, get/set)`

*Routing*

Routing

Sets the stage routing.

Values:
- `Single` — TEXT_HERE
- `Serial` — TEXT_HERE
- `Parallel` — TEXT_HERE
- `Multiband` — TEXT_HERE
- `Mid-Side` — TEXT_HERE
- `Feedback` — TEXT_HERE
- `Delay` — TEXT_HERE

### shaper_amount_1 `(float, get/set)`

*Shaper 1 Amount*

Shaper 1 Amount

Shaper 1 amount. [0., 1.]

### shaper_amount_2 `(float, get/set)`

*Shaper 2 Amount*

Shaper 2 Amount

Shaper 2 amount. [0., 1.]

### shaper_amount_3 `(float, get/set)`

*Shaper 3 Amount*

Shaper 3 Amount

Shaper 3 amount. [0., 1.]

### shaper_bias_1 `(float, get/set)`

*Shaper 1 Bias*

Shaper 1 Bias

Shaper 1 amount. [0., 1.]

### shaper_bias_2 `(float, get/set)`

*Shaper 2 Bias*

Shaper 2 Bias

Shaper 2 amount. [0., 1.]

### shaper_bias_3 `(float, get/set)`

*Shaper 3 Bias*

Shaper 3 Bias

Shaper 3 amount. [0., 1.]

### shaper_level_1 `(float, get/set)`

*Shaper 1 Level*

Shaper 1 Level

Shaper 1 level in dB. [-24., 24.]

### shaper_level_2 `(float, get/set)`

*Shaper 2 Level*

Shaper 2 Level

Shaper 2 level in dB. [-24., 24.]

### shaper_level_3 `(float, get/set)`

*Shaper 3 Level*

Shaper 3 Level

Shaper 3 level in dB. [-24., 24.]

### shaper_type_1 `(int, get/set)`

*Shaper 1 Type*

Shaper 1 Type

TEXT_HERE

Values:
- `Soft sine` — TEXT_HERE
- `Hard clip` — TEXT_HERE
- `Bit crusher` — TEXT_HERE
- `Diode clipper` — TEXT_HERE
- `Tube preamp` — TEXT_HERE
- `Half wave rectifier` — TEXT_HERE
- `Full wave rectifier` — TEXT_HERE
- `Polynomial` — TEXT_HERE
- `Fractal` — TEXT_HERE
- `Fold tri` — TEXT_HERE
- `Noise inject` — TEXT_HERE
- `Shards` — TEXT_HERE

### shaper_type_2 `(int, get/set)`

*Shaper 2 Type*

Shaper 2 Type

TEXT_HERE

Values:
- `Soft sine` — TEXT_HERE
- `Hard clip` — TEXT_HERE
- `Bit crusher` — TEXT_HERE
- `Diode clipper` — TEXT_HERE
- `Tube preamp` — TEXT_HERE
- `Half wave rectifier` — TEXT_HERE
- `Full wave rectifier` — TEXT_HERE
- `Polynomial` — TEXT_HERE
- `Fractal` — TEXT_HERE
- `Fold tri` — TEXT_HERE
- `Noise inject` — TEXT_HERE
- `Shards` — TEXT_HERE

### shaper_type_3 `(int, get/set)`

*Shaper 3 Type*

Shaper 3 Type

TEXT_HERE

Values:
- `Soft sine` — TEXT_HERE
- `Hard clip` — TEXT_HERE
- `Bit crusher` — TEXT_HERE
- `Diode clipper` — TEXT_HERE
- `Tube preamp` — TEXT_HERE
- `Half wave rectifier` — TEXT_HERE
- `Full wave rectifier` — TEXT_HERE
- `Polynomial` — TEXT_HERE
- `Fractal` — TEXT_HERE
- `Fold tri` — TEXT_HERE
- `Noise inject` — TEXT_HERE
- `Shards` — TEXT_HERE

### tone_amount `(float, get/set)`

*Tone Amount*

Tone Amount

A positive tone amount boosts high frequencies and attenuates low frequencies when the amount. For negative tone amounts, high frequencies are attenuated and low frequencies are boosted. [-1., 1.]

### tone_color_compensation `(int, get/set)`

*Tone Color Compensation*

Tone Color Compensation

Compensate the effect of the Tone attribute by applying an inverted version of the same filter to the output. When `tone_color_compensation` 1, positive Tone values are attenuated before the Shaper and then boosted again at the output to prevent high frequencies from distorting. When `tone_color_compensation` 0, negative Tone values boost low frequencies before the Shaper, while positive values boost high frequencies.

### tone_frequency `(float, get/set)`

*Tone Frequency*

Tone Frequency

Sets the tone frequency for the low shelving filter used in tone control. [80., 2000.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.redux~](abl.device.redux~.md)
- [abl.dsp.saturator~](abl.dsp.saturator~.md)
- [abl.dsp.waveshaper~](abl.dsp.waveshaper~.md)
