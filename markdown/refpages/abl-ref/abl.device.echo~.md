# abl.device.echo~

> Modulation delay

A modulation delay effect that allows setting the delay time on two independent delay lines, while also giving control over envelope and filter modulation.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): rate
- **3** (signal): mod
- **4** (signal): feedback

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `clear ARG_NAME_0`

Clear

Clear delay line feedback

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### channel_mode `(int, get/set)`

*Channel mode*

Channel Mode

Sets the channel mode.

Values:
- `Stereo` — TEXT_HERE
- `Ping-pong` — TEXT_HERE
- `Mid/Side` — TEXT_HERE

### clip `(int, get/set)`

*Clip dry signal*

Clip Dry Signal

Applies the input gain to the dry signal as well, allowing distortion for an authentic hardware feel.

### delay `(float, size 2, get/set)`

*Delay Time*

Delay Time

Sets the delay times of the left and right channels in seconds. [0.001, 5.]

### drywetmode `(int, get/set)`

*Dry/wet mode*

Dry/wet Mode

Sets the way processed and dry signals are balanced.

Values:
- `Linear` — Linear
- `Equal-loudness` — Equal-loudness

### duck `(int, get/set)`

*Ducking*

Ducking

When enabled, the wet signal will be proportionally reduced as long as there is an input signal.

### duck_release `(float, get/set)`

*Duck Release*

Duck Release

Sets the ducking release time in seconds. [0.02, 1.5]

### duck_threshold `(float, get/set)`

*Duck Threshold*

Duck Threshold

Sets the ducking threshold in dB. [-60., 0.]

### fbinvert `(int, get/set)`

*Invert Feedback*

Invert Feedback

Enables/disables inverting the feedback signal before adding it back to the input. This can change the sound significantly for short delay times.

### feedback `(float, get/set)`

*Feedback*

Feedback

Sets the amount of each channel's output that is fed back into its input. [0., 1.5]

### gate `(int, get/set)`

*Gate*

Gate

Enables/disables the output gate.

### gate_release `(float, get/set)`

*Gate Release*

Gate Release

Sets the gate release time in seconds. [0.05, 3.]

### gate_threshold `(float, get/set)`

*Gate Threshold*

Gate Threshold

Sets the gate threshold in dB. [-60., 0.]

### input `(float, get/set)`

*Input Gain*

Input Gain

Sets the input gain in dB. [-40., 40.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### mod_delay `(float, get/set)`

*Delay Modulation*

Delay Modulation

Adjust the amount of modulation that is applied to the delay time. [0., 1.]

### mod_envelope `(float, get/set)`

*Envelope*

Envelope

Blend between the modulation oscillator and an envelope follower. [0., 1.]

### mod_freq `(float, get/set)`

*Modulation Frequency*

Modulation Frequency

Sets the frequency of the modulation oscillator in Hz. [0.01, 40.]

### mod_mult `(int, get/set)`

*Modulation x4*

Modulation x4

Enables/disables scaling the delay time modulation depth by a factor of four. With short delay times, this produces deep flanging sounds.

### mod_phase `(float, get/set)`

*Phase*

Phase

Adjusts the amount of offset between the waveforms for the left and right channel. At 180 degrees, the channels will be perfectly out of phase. [0., 180.]

### mod_waveform `(int, get/set)`

*Modulation waveform*

Modulation waveform

Sets the modulation waveform.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Saw up` — TEXT_HERE
- `Saw down` — TEXT_HERE
- `Square` — TEXT_HERE
- `Random` — TEXT_HERE

### noise `(float, get/set)`

*Noise Amount*

Noise Amount

Sets the amount of noise added to the signal. [0., 1.]

### noise_morph `(float, get/set)`

*Noise Morph*

Noise Morph

Morph between different types of noise. [0., 1.]

### output `(float, get/set)`

*Output Gain*

Output Gain

Sets the output gain in dB. [-76., 12.]

### repitch `(int, get/set)`

*Repitch*

Repitch

This causes a pitch variation when changing the delay time, similar to the behavior of hardware delay units. When disabled, changing the delay time creates a crossfade between the new and old delay times.

### repitch_smoothing_time `(float, get/set)`

*Repitch Smoothing Time*

Repitch Smoothing Time

Adjust how quickly a new pitch variation is applied when changing the delay time. [0.01, 1.]

### reverb `(float, get/set)`

*Reverb Amount*

Reverb Amount

Sets the amount of reverb. [0., 1.]

### reverb_decay `(float, get/set)`

*Reverb Decay*

Reverb Decay

Sets the length of the reverb tail. [0., 1.]

### reverb_location `(int, get/set)`

*Reverb location*

Reverb location

Sets the location in the processing chain where reverb is added.

Values:
- `Pre` — Pre
- `Post` — Post
- `Feedback` — Feedback

### width `(float, get/set)`

*Stereo Width*

Stereo Width

Sets the stereo width of the wet signal. 0 yields a mono signal whereas values from 1 to 2 create a widened stereo panorama. [0., 2.]

### wobble `(float, get/set)`

*Wobble Amount*

Wobble Amount

Sets the amount of wobble added to the signal. This adds irregular modulation of the delay time, simulating tape delays. [0., 1.]

### wobble_morph `(float, get/set)`

*Wobble Morph*

Wobble Morph

Morph between different types of wobble modulation. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.delay~](abl.device.delay~.md)
