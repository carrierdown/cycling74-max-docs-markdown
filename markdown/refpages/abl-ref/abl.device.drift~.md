# abl.device.drift~

**Category:** instrument

> Drift synthesizer

Drift synthesizer

**Tags:** instrument

## Inlets

- **0** (int): MIDI in

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Messages

### `int ARG_NAME_0`

MIDI Input

TEXT_HERE

### `float ARG_NAME_0`

MIDI Input

TEXT_HERE

### `reset ARG_NAME_0`

Reset

## Attributes

### drift `(float, get/set)`

*Oscillator Drift*

Oscillator Drift

Sets the amount of variation per voice. The variation slightly affects different aspects of the voice's sound, such as the pitch and filter cutoff. [0., 1.]

### env1attack `(float, get/set)`

*Envelope 1 Attack Time*

Envelope 1 Attack Time

Time in seconds needed to travel from the initial value to the peak. [0., 60.]

### env1decay `(float, get/set)`

*Envelope 1 Decay Time*

Envelope 1 Decay Time

Time in seconds needed to travel from the peak to the sustain level. [0., 60.]

### env1release `(float, get/set)`

*Envelope 1 Release Time*

Envelope 1 Release Time

Time in seconds needed to travel back to zero after a note ends. [0.01, 60.]

### env1sustain `(float, get/set)`

*Envelope 1 Sustain*

Envelope 1 Sustain

The level reached at the end of the decay stage until the note ends. [0., 1.]

### env2attack `(float, get/set)`

*Envelope 2 Attack Time*

Envelope 2 Attack Time

Time in seconds needed to travel from the initial value to the peak. [0., 60.]

### env2decay `(float, get/set)`

*Envelope 2 Decay Time*

Envelope 2 Decay Time

Time in seconds needed to travel from the peak to the sustain level. [0., 60.]

### env2freq `(float, get/set)`

*Cycling Envelope Frequency*

Cycling Envelope Frequency

Sets the frequency of the cycling envelope in Hz. [0.17, 1700.]

### env2hold `(float, get/set)`

*Cycling Envelope Hold*

Cycling Envelope Hold

Sets how long the cycling envelope will stay at its maximum level. [0., 1.]

### env2mode `(int, get/set)`

*Envelope 2 Mode*

Envelope 2 Mode

Enables/disables whether envelope 2 functions as a cycling envelope.

Values:
- `Envelope` — TEXT_HERE
- `Cycling` — TEXT_HERE

### env2release `(float, get/set)`

*Envelope 2 Release Time*

Envelope 2 Release Time

Time in seconds needed to travel back to zero after a note ends. [0.01, 60.]

### env2sustain `(float, get/set)`

*Envelope 2 Sustain*

Envelope 2 Sustain

The level reached at the end of the decay stage until the note ends. [0., 1.]

### env2tilt `(float, get/set)`

*Cycling Envelope Tilt*

Cycling Envelope Tilt

Sets the midpoint of the cycling envelope. At very low or high values, this also affects the envelope's slopes. [0., 1.]

### filtermod1amount `(float, get/set)`

*Filter Mod 1 Amount*

Filter Mod 1 Amount

Modulates the low-pass filter frequency using the selected modulation source. If set to 1, the modulation creates a frequency shift of approximately nine octaves. [-1., 1.]

### filtermod2amount `(float, get/set)`

*Filter Mod 2 Amount*

Filter Mod 2 Amount

Modulates the low-pass filter frequency using the selected modulation source. If set to 1, the modulation creates a frequency shift of approximately nine octaves. [-1., 1.]

### filtermodsrc1 `(int, get/set)`

*Oscillator Pitch Mod Source 1*

Filter Mod Source 1

Sets a modulation source to modulate the low-pass filter cutoff frequency.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### filtermodsrc2 `(int, get/set)`

*Oscillator Pitch Mod Source 2*

Filter Mod Source 2

Sets a modulation source to modulate the low-pass filter cutoff frequency.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### filtertracking `(float, get/set)`

*Filter Note Tracking Amount*

Filter Note Tracking Amount

Sets the amount of filter modulation based on which note is played. [0., 1.]

### gain `(float, get/set)`

*Overall Gain*

Overall Gain

Sets the overall volume of the instrument in dB. [-70.6, 0.]

### glidetime `(float, get/set)`

*Glide Time*

Glide Time

Adjusts the time in seconds that overlapping notes take to slide their pitch to the next incoming pitch. Glide is only available if the voice mode is set to mono and notes are played legato. [0., 2.]

### hpfreq `(float, get/set)`

*High-pass Cutoff Frequency*

High-pass Cutoff Frequency

Defines the high-pass filter's cutoff frequency center. [10., 20500.]

### legato `(int, get/set)`

*Legato*

Legato

Enables/disables whether triggering a new voice will change its pitch without retriggering the envelopes. Legato is only available if the voice mode is set to mono.

### lfoamount `(float, get/set)`

*LFO Amount*

LFO Amount

Adjusts the amount of LFO modulation applied to incoming signals. [0., 1.]

### lfofreq `(float, get/set)`

*LFO Frequency*

LFO Frequency

Sets the rate of the LFO in Hz. [0.17, 1700.]

### lfomodamount `(float, get/set)`

*LFO Mod Amount*

LFO Mod Amount

Sets how much the LFO amount if modulated by the selected modulation source. [0., 1.]

### lfomodsrc `(int, get/set)`

*LFO Mod Source*

LFO Mod Source

Sets a source to modulate the LFO amount.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### lforetrigger `(int, get/set)`

*LFO Retrigger*

LFO Retrigger

Enables/disables LFO retrigger. When enabled, the LFO restarts at the same phase position each time a note is triggered.

### lfoshape `(int, get/set)`

*LFO Waveform*

LFO Waveform

Select from among several LFO waveforms. The one-shot waveforms turn the LFO into a one-shot decay envelope.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Saw Up` — TEXT_HERE
- `Saw Down` — TEXT_HERE
- `Square` — TEXT_HERE
- `Sample & hold` — TEXT_HERE
- `Wander` — TEXT_HERE
- `Linear env` — TEXT_HERE
- `Exponential env` — TEXT_HERE

### lpfreq `(float, get/set)`

*Low-pass Cutoff Frequency*

Low-pass Cutoff Frequency

Defines the low-pass filter's cutoff frequency center. [20., 20000.]

### lpres `(float, get/set)`

*Low-pass Resonance*

Low-pass Resonance

Sets the resonance of the low-pass filter. [0., 1.1]

### modamt1 `(float, get/set)`

*Modulation Amount 1*

Modulation Amount 1

Sets the amount of modulation from modulator 1 [-1., 1.]

### modamt2 `(float, get/set)`

*Modulation Amount 2*

Modulation Amount 2

Sets the amount of modulation from modulator 2 [-1., 1.]

### modamt3 `(float, get/set)`

*Modulation Amount 3*

Modulation Amount 3

Sets the amount of modulation from modulator 3 [-1., 1.]

### moddst1 `(int, get/set)`

*Mod Destination 1*

Mod Destination 1

Sets the target of modulator 1

Values:
- `None` — TEXT_HERE
- `Osc 1 Gain` — TEXT_HERE
- `Osc 1 Shape` — TEXT_HERE
- `Osc 2 Gain` — TEXT_HERE
- `Osc 2 Detune` — TEXT_HERE
- `Noise Gain` — TEXT_HERE
- `LP Frequency` — TEXT_HERE
- `LP Resonance` — TEXT_HERE
- `HP Frequency` — TEXT_HERE
- `LFO Rate` — TEXT_HERE
- `Cyc Env Rate` — TEXT_HERE
- `Main Volume` — TEXT_HERE

### moddst2 `(int, get/set)`

*Mod Destination 2*

Mod Destination 2

Sets the target of modulator 2

Values:
- `None` — TEXT_HERE
- `Osc 1 Gain` — TEXT_HERE
- `Osc 1 Shape` — TEXT_HERE
- `Osc 2 Gain` — TEXT_HERE
- `Osc 2 Detune` — TEXT_HERE
- `Noise Gain` — TEXT_HERE
- `LP Frequency` — TEXT_HERE
- `LP Resonance` — TEXT_HERE
- `HP Frequency` — TEXT_HERE
- `LFO Rate` — TEXT_HERE
- `Cyc Env Rate` — TEXT_HERE
- `Main Volume` — TEXT_HERE

### moddst3 `(int, get/set)`

*Mod Destination 3*

Mod Destination 3

Sets the target of modulator 3

Values:
- `None` — TEXT_HERE
- `Osc 1 Gain` — TEXT_HERE
- `Osc 1 Shape` — TEXT_HERE
- `Osc 2 Gain` — TEXT_HERE
- `Osc 2 Detune` — TEXT_HERE
- `Noise Gain` — TEXT_HERE
- `LP Frequency` — TEXT_HERE
- `LP Resonance` — TEXT_HERE
- `HP Frequency` — TEXT_HERE
- `LFO Rate` — TEXT_HERE
- `Cyc Env Rate` — TEXT_HERE
- `Main Volume` — TEXT_HERE

### modsrc1 `(int, get/set)`

*Mod Source 1*

Mod Source 1

Sets the source for modulator 1.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### modsrc2 `(int, get/set)`

*Mod Source 2*

Mod Source 2

Sets the source for modulator 2.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### modsrc3 `(int, get/set)`

*Mod Source 3*

Mod Source 3

Sets the source for modulator 3.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### noiseenable `(int, get/set)`

*Noise*

Noise

Enables/disables the noise generator.

### noisefilter `(int, get/set)`

*Noise Filter*

Noise Filter

Enables/disables filter for the noise generator.

### noisegain `(float, get/set)`

*Noise Gain*

Noise Gain

Sets the gain of the noise generator in dB. [-70.6, 6.]

### notepitchbend `(int, get/set)`

*Note Pitch Bend*

Note Pitch Bend

Enables/disables per-note pitch bend.

### osc1enable `(int, get/set)`

*Oscillator 1*

Oscillator 1

Enables/disables oscillator 1

### osc1filter `(int, get/set)`

*Oscillator 1 Filter*

Oscillator 1 Filter

Enables/disables filter for oscillator 1

### osc1gain `(float, get/set)`

*Oscillator 1 Gain*

Oscillator 1 Gain

Sets the Oscillator 1 gain in dB. If filter processing is on, high oscillator gain values can cause the filters to recreate some of the behaviors found in analog circuits. [-70.6, 6.]

### osc1octave `(int, get/set)`

*Oscillator 1 Octave*

Oscillator 1 Octave

Transpose oscillator 1 in octave increments. [-2, 3]

### osc1shape `(float, get/set)`

*Oscillator 1 Shape*

Oscillator 1 Shape

Morphs the shape of the Oscillator 1 waveform. The shaping effect changes depending on the selected waveform. [0., 1.]

### osc1shapemod `(float, get/set)`

*Oscillator 1 Shape Mod Amount*

Oscillator 1 Shape Mod Amount

Sets the amount of modulation of osc1_shape by osc1shapemodsrc. [0., 1.]

### osc1shapemodsrc `(int, get/set)`

*Oscillator 1 Shape Mod Source*

Oscillator 1 Shape Mod Source

Select the modulation source for osc1_shape.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### osc1type `(int, get/set)`

*Oscillator 1 Waveform*

Oscillator 1 Waveform

Sets the oscillator 1 waveform shape.

Values:
- `Saw` — TEXT_HERE
- `Shark tooth` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Rectangle` — TEXT_HERE
- `Pulse` — TEXT_HERE
- `Quadratic sine` — TEXT_HERE
- `Saturated` — TEXT_HERE

### osc2detune `(float, get/set)`

*Oscillator 2 Detune*

Oscillator 2 Detune

Sets the pitch of Oscillator 2 in semitones in relation to the global transpose attribute. [-7., 7.]

### osc2enable `(int, get/set)`

*Oscillator 2*

Oscillator 2

Enables/disables oscillator 2

### osc2filter `(int, get/set)`

*Oscillator 2 Filter*

Oscillator 2 Filter

Enables/disables filter for oscillator 2

### osc2gain `(float, get/set)`

*Oscillator 2 Gain*

Oscillator 2 Gain

Sets the Oscillator 2 gain in dB. If filter processing is on, high oscillator gain values can cause the filters to recreate some of the behaviors found in analog circuits. [-70.6, 6.]

### osc2octave `(int, get/set)`

*Oscillator 2 Octave*

Oscillator 2 Octave

Transpose oscillator 2 in octave increments. [-2, 3]

### osc2type `(int, get/set)`

*Oscillator 2 Waveform*

Oscillator 2 Waveform

Sets the oscillator 2 waveform shape.

Values:
- `Saw` — TEXT_HERE
- `Shark tooth` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Rectangle` — TEXT_HERE
- `Pulse` — TEXT_HERE
- `Quadratic sine` — TEXT_HERE
- `Saturated` — TEXT_HERE

### oscmod1amount `(float, get/set)`

*Oscillator Pitch Mod Amount 1*

Oscillator Pitch Mod Amount 1

Sets the amount of modulation of both oscillators from oscmod1src. [-1., 1.]

### oscmod2amount `(float, get/set)`

*Oscillator Pitch Mod Amount 2*

Oscillator Pitch Mod Amount 2

Sets the amount of modulation of both oscillators from oscmod2src. [-1., 1.]

### oscmodsrc1 `(int, get/set)`

*Oscillator Pitch Mod Source 1*

Oscillator Pitch Mod Source 1

Select a modulation source to modulate the pitch of both oscillators.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### oscmodsrc2 `(int, get/set)`

*Oscillator Pitch Mod Source 2*

Oscillator Pitch Mod Source 2

Select a modulation source to modulate the pitch of both oscillators.

Values:
- `Env 1` — TEXT_HERE
- `Env 2 / Cyc` — TEXT_HERE
- `LFO` — TEXT_HERE
- `Key` — TEXT_HERE
- `Velocity` — TEXT_HERE
- `Modwheel` — TEXT_HERE
- `Pressure` — TEXT_HERE
- `Slide` — TEXT_HERE

### pitchbendrange `(float, get/set)`

*Global Pitch Bend Range*

Global Pitch Bend Range

Sets the global pitch bend range in semitones. [0, 12]

### retrigger `(int, get/set)`

*Oscillator Retrigger*

Oscillator Retrigger

Enables/disables restarting both oscillators at the same phase position each time a note is triggered.

### stereospread `(float, get/set)`

*Stereo Spread*

Stereo Spread

Sets how much panning variation is applied across individual voices. [0., 1.]

### thickness `(float, get/set)`

*Unison Thickness*

Unison Thickness

Adjusts the relative volume of the 4 mono voices associated with each note. [0., 1.]

### transpose `(float, get/set)`

*Transpose*

Transpose

Transpose the instrument's global pitch in semitones. [-48, 48]

### unison `(float, get/set)`

*Unison Amount*

Unison Amount

Sets how much pitch variation is applied across individual voices. [0., 1.]

### velocityvolume `(float, get/set)`

*Velocity Volume Scaling*

Velocity Volume Scaling

Sets how much the volume is modulated by incoming MIDI note velocity. [0., 1.]

### voicemode `(int, get/set)`

*Voice Mode*

Voice Mode

Sets the instrument's voice mode. Poly offers polyphonic voicing. Mono offers monophonic voicing. Stereo spreads the voices across the stereo field. Unison slightly detunes each voice independently from one another.

Values:
- `Poly` — TEXT_HERE
- `Mono` — TEXT_HERE
- `Stereo` — TEXT_HERE
- `Unison` — TEXT_HERE

### voices `(int, get/set)`

*Voices*

Voices

Sets the maximum number of voices that can be played back at the same time. Note that certain voice modes can utilize more voices than notes played.

Values:
- `4` — TEXT_HERE
- `8` — TEXT_HERE
- `16` — TEXT_HERE
- `24` — TEXT_HERE
- `32` — TEXT_HERE

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.
