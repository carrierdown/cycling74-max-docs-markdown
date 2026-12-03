# abl.device.utility~

> Swiss army knife for audio

This object can be used to change the gain, separate a single channel from a stereo signal, widen or narrow the stereo image or suppress DC offsets.

**Tags:** utility, dynamics

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): gain
- **3** (signal): balance

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### gain `number` *(optional)*

Gain

### balance `number` *(optional)*

Balance

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### audition_bass_mono `(int, get/set)`

*Audition Bass Mono*

Audition Bass Mono

Solos the mono bass frequencies. When enabled, only the low frequencies can be heard. This can help to tune `bass_mono_frequency`.

### balance `(float, get/set)`

*Balance*

Balance

Pans the input signal anywhere within the stereo field. [-1., 1.]

### bass_mono `(int, get/set)`

*Bass Mono*

Bass Mono

Converts low frequencies of the input signal to mono. This is useful for avoiding coloration of low frequencies when they are replayed in mono.

### bass_mono_frequency `(float, get/set)`

*Bass Mono Frequency*

Bass Mono Frequency

Sets the bass mono threshold frequency (in Hz). Signals below this frequency are converted to mono when the bassmono attribute is on. [50., 500.]

### channelmode `(int, get/set)`

*Channel Mode*

Channel Mode

Sets the channel mode

Values:
- `Left` — Left
- `Stereo` — Stereo
- `Right` — Right
- `Swap` — Swap

### dcblock `(int, get/set)`

*DC Block*

DC Block

Enables/disables the DC blocking filter.

### gain `(float, get/set)`

*Gain*

Gain

Boosts or attenuates signal gain in dB. If you want to mute the output signal entirely, see the `mute` attribute. [-70.6, 35.]

### invert_phase_l `(int, get/set)`

*Invert Left Phase*

Invert Left Phase

Inverts the phase of the left inlet signal.

### invert_phase_r `(int, get/set)`

*Invert Right Phase*

Invert Right Phase

Inverts the phase of the right inlet signal.

### midside `(float, size 2, get/set)`

*Mid-side Gain*

Mid-side Gain

Sets the gain of the mid and side stereo fields. [0., 1.]

### mono `(int, get/set)`

*Mono*

Mono

Converts stereo input to mono.

### mute `(int, get/set)`

*Mute*

Mute

Mutes the input signal.

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.
