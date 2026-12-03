# abl.device.drumsampler~

> Drum sampler

A monophonic sampler with various effect processors.

**Tags:** sampler

## Inlets

- **0** (int): MIDI in

## Outlets

- **0** (signal): Left Output Channel
  Left audio channel out
- **1** (signal): Right Output Channel
  Right audio channel out

## Arguments

### buffer-name `symbol` *(optional)*

Initial buffer~

Initial buffer~ from which to read.

## Messages

### `int ARG_NAME_0`

MIDI Input

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `(mouse)`

View buffer~

Double click to view associated buffer~

### `reset ARG_NAME_0`

Reset

Reset the processor

### `set ARG_NAME_0`

Sets the buffer~

Sets a new associated buffer~

## Attributes

### attack `(float, get/set)`

*Attack Time*

Attack Time

Sets the time needed to travel from the initial level to the peak level in seconds. [0.0001, 20.]

### cutoff `(float, get/set)`

*Filter Cutoff*

Filter Cutoff

Sets the filter cutoff frequency in Hz. [30., 22000.]

### decay `(float, get/set)`

*Decay Time*

Decay Time

Sets the amount of time in seconds for the envelope to travel from the peak level to zero. [0.001, 60.]

### detune `(float, get/set)`

*Detune*

Detune

Sets the global detune amount in cents. [-0.5, 0.5]

### eightbitdecay `(float, get/set)`

*8-Bit Decay*

8-Bit Decay

Sets the decay time for the internal low-pass filter of the 8-bit effect. [0.01, 5.]

### eightbitrate `(float, get/set)`

*8-Bit Rate*

8-Bit Rate

Sets the sample rate to be used to play back the sample. [1000., 30000.]

### envtype `(int, get/set)`

*Envelope Type*

Envelope Type

Sets the envelope mode

Values:
- `ASR` — Attack-Sustain-Release
- `AHD` — Attack-Hold-Decay

### filter `(int, get/set)`

*Filter On/Off*

Filter On/Off

Enable or disable the filter section

### filtertype `(int, get/set)`

*Filter Type*

Filter Type

Sets the filter type

Values:
- `Lowpass 12dB` — TEXT_HERE
- `Lowpass 24dB` — TEXT_HERE
- `Highpass 24dB` — TEXT_HERE
- `Peak` — TEXT_HERE

### fm `(float, get/set)`

*FM Amount*

FM Amount

Sets the amount of frequency modulation applied to the sample. [0., 1.]

### fmfreq `(float, get/set)`

*FM Frequency*

FM Frequency

Sets the frequency used to modulate the sample's pitch. Note that the frequency will be adjusted based on the global pitch controls and the MIDI note played. [10., 4500.]

### fx `(int, get/set)`

*Effect On/Off*

Effect On/Off

Enable or disable playback effects.

### fxtype `(int, get/set)`

*Effect Type*

Effect Type

Sets the type of playback effect.

Values:
- `Stretch` — TEXT_HERE
- `Loop` — TEXT_HERE
- `Pitch Envelope` — TEXT_HERE
- `Punch` — TEXT_HERE
- `8-Bit` — TEXT_HERE
- `FM` — TEXT_HERE
- `Ring Mod` — TEXT_HERE
- `SubOsc` — TEXT_HERE
- `Noise` — TEXT_HERE

### gain `(float, get/set)`

*Sample Gain*

Sample Gain

Sets the sample gain in dB. [-70., 24.]

### hold `(float, get/set)`

*Hold Time*

Hold Time

Sets the amount of time in seconds that the amplitude will be kept at the peak level after reaching the attack time. This has no effect when the envelope mode is set to gate. [0.001, 60.]

### length `(float, get/set)`

*Sample Length*

Sample Length

Sets the length of the sample region that is played, calculated as a percentage of the sample's length. [0., 1.]

### looplength `(float, get/set)`

*Loop Length*

Loop Length

Sets the length of the loop. Note that the loop length will be adjusted based on the global pitch controls and the MIDI note played. [0.01, 0.5]

### loopoffset `(float, get/set)`

*Loop Offset*

Loop Offset

Sets the loop start point in relation to the sample start point. Note that the loop offset will be adjusted based on the global pitch controls and MIDI note played. [0., 1.]

### mod `(float, get/set)`

*Modulation Amount*

Modulation Amount

Sets the modulation amount. [-1., 1.]

### moddst `(int, get/set)`

*Modulation Target*

Modulation Target

Sets the modulation target/destination.

Values:
- `Filter Cutoff` — TEXT_HERE
- `Attack` — TEXT_HERE
- `Hold` — TEXT_HERE
- `Decay` — TEXT_HERE
- `FX1` — TEXT_HERE
- `FX2` — TEXT_HERE

### modsrc `(int, get/set)`

*Modulation Source*

Modulation Source

Sets the modulation source.

Values:
- `Velocity` — TEXT_HERE
- `Slide` — TEXT_HERE

### noise `(float, get/set)`

*Noise Amount*

Noise Amount

Sets the level of the noise oscillator. Note that the oscillator's envelope uses the global attack and decay settings. [0., 1.]

### noisecolor `(float, get/set)`

*Noise Color*

Noise Color

Sets the frequency used to filter the noise oscillator. Note that the frequency will be adjusted based on the global pitch controls and the MIDI note played. [180., 15000.]

### pan `(float, get/set)`

*Panning*

Panning

Sets the global panning. [-1., 1.]

### peak `(float, get/set)`

*Filter Peak Gain*

Filter Peak Gain

Sets the peak gain in dB for the peak filter. [-12., 12.]

### pitchenv `(float, get/set)`

*Pitch Envelope Amount*

Pitch Envelope Amount

Sets the amount of pitch modulation applied to the sample. Positive or negative values can be used, resulting in higher or lower pitch, respectively. [-1., 1.]

### pitchenvdecay `(float, get/set)`

*Pitch Envelope Decay*

Pitch Envelope Decay

Sets the time required for the pitch to go back to the base value as determined by the pitch controls. [0.005, 2.]

### punch `(float, get/set)`

*Punch Amount*

Punch Amount

Sets the amount of ducking applied to the sample. [0., 1.]

### punchrelease `(float, get/set)`

*Punch Release*

Punch Release

Sets the time in seconds for the gain reduction to fall back to zero after the initial trigger. [0.06, 1.]

### res `(float, get/set)`

*Filter Resonance*

Filter Resonance

Sets the filter resonance for the lowpass or highpass filter. [0., 1.]

### rm `(float, get/set)`

*Ring Mod Amount*

Ring Mod Amount

Sets the amount of ring modulation applied to the sample. [0., 1.]

### rmfreq `(float, get/set)`

*Ring Mod Frequency*

Ring Mod Frequency

Sets the frequency used to modulate the sample's amplitude. Low values create a tremolo effect while high values add typical ring modulation artifacts. Note that the frequency will be adjusted based on the global pitch controls and the MIDI note played. [1., 5000.]

### start `(float, get/set)`

*Sample Start*

Sample Start

Sets the sample start point, calculated as a percentage of the sample length. [0., 1.]

### stretchfactor `(float, get/set)`

*Stretch Factor*

Stretch Factor

Sets the amount of time-stretching as a factor of the original playback speed. [1., 20.]

### stretchgrain `(float, get/set)`

*Stretch Grain*

Stretch Grain

Sets the the size of the grain (in seconds) used to time-stretch the sample. [0.005, 0.3]

### subosc `(float, get/set)`

*Sub Oscillator Amount*

Sub Oscillator Amount

Sets the level of the sub oscillator. Note that the oscillator's envelope uses the global attack and decay settings. [0., 1.]

### suboscfreq `(float, get/set)`

*Sub Oscillator Frequency*

Sub Oscillator Frequency

Sets the sub oscillator frequency. Note that the frequency will be adjusted based on the global pitch controls and the MIDI note played. [30., 120.]

### transpose `(float, get/set)`

*Transpose*

Transpose

Sets the global transposition amount in semitones. [-48., 48.]

### vel `(float, get/set)`

*Velocity Volume Scaling*

Velocity Volume Scaling

Sets how much the volume will be modulated by incoming MIDI note velocity. [0., 1.]

### volume `(float, get/set)`

*Volume*

Volume

Sets the global volume in dB. [-36., 36.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [groove~](groove~.md)
- [play~](play~.md)
- [wave~](wave~.md)
