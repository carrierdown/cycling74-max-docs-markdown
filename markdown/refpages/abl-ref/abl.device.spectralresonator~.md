# abl.device.spectralresonator~

> Spectral resonator

A spectral processor which uses spectral resonances and pitched overtones to add tonal character to any audio source.

**Tags:** spectral

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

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

### decay `(float, get/set)`

*Decay Time*

Decay Time

Sets the decay length in seconds. [0.001, 20.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the fundamental frequency of the resonator. [20., 20000.]

### gain `(float, get/set)`

*Post Gain*

Post Gain

Sets the amount of gain applied to the processed signal in dB. [-24., 24.]

### harmonics `(int, get/set)`

*Harmonics*

Harmonics

Sets the number of harmonics in the spectrum. A higher number results in more CPU use. [1, 256]

### hf_damp `(float, get/set)`

*High Frequency Damping*

High Frequency Damping

Sets the amount of damping of high frequencies. [0., 1.]

### lf_damp `(float, get/set)`

*Low Frequency Damping*

Low Frequency Damping

Sets the amount of damping of low frequencies. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### mod_rate `(float, get/set)`

*Modulation Rate*

Modulation Rate

Sets the modulation rate. [0., 1.]

### mod_type `(int, get/set)`

*Modulation Type*

Modulation Type

Sets the mode that determines how harmonics are modulated.

Values:
- `None` — None
- `Chorus` — Chorus
- `Wandering` — Wandering
- `Granular` — Granular

### pitch_mod `(float, get/set)`

*Pitch Modulation*

Pitch Modulation

Sets the pitch modulation amount in semitones. [0., 4.]

### quantize `(int, get/set)`

*Quantize*

Quantize

Quantizes the partial frequencies to the nearest semitone (chromatic quantization). 0 = off, 1 = on.

### shift `(float, get/set)`

*Pitch Shift*

Pitch Shift

Shift the input spectrum up or down in semitones. [-48., 48.]

### stretch `(float, get/set)`

*Partial Stretch*

Partial Stretch

Stretch (positive values) or compress (negative values) the spacing of the harmonics. [-1., 1.]

### unison `(float, get/set)`

*Unison*

Unison

Sets the intensity of the unison effect. [0., 1.]

### voices `(int, get/set)`

*Voices*

Voices

Sets the intensity of the unison effect. [1, 8]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.spectraltime~](abl.device.spectraltime~.md)
