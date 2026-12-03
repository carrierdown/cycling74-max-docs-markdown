# abl.dsp.phaser~

> Phaser

Stereo phaser effect

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): mod
- **3** (signal): feedback
- **4** (signal): center
- **5** (signal): spread
- **6** (signal): blend

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### mod `number` *(optional)*

Modulation amount

### feedback `number` *(optional)*

Feedback

### center `number` *(optional)*

Center frequency

### spread `number` *(optional)*

Spread

### blend `number` *(optional)*

Modulation blend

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

### bass_freq `(float, get/set)`

*Bass Frequency*

Bass Frequency

Reduces the effect's strength on signal components below the specified frequency. [5., 3000.]

### blend `(float, get/set)`

*Modulation Blend*

Modulation Blend

Sets the amount of blend between center frequency and spread. [0., 1.]

### center `(float, get/set)`

*Center Frequency*

Center Frequency

Sets the phaser's notches' center frequency in Hz. [70., 18500.]

### duty `(float, get/set)`

*Duty Cycle*

Duty Cycle

Sets the duty cycle of the LFO waveform. [0., 1.]

### env_amount `(float, get/set)`

*Envelope Amount*

Envelope Amount

Sets the intensity of the envelope follower. [-1., 1.]

### env_attack `(float, get/set)`

*Envelope Attack*

Envelope Attack

Sets how quickly the envelope follower responds to rising input levels. [0.0001, 0.03]

### env_release `(float, get/set)`

*Envelope Release*

Envelope Release

Sets how quickly the envelope follower responds to falling input levels. [0.001, 0.4]

### envelope `(int, get/set)`

*Envelope*

Envelope

Enables/disables the envelope follower.

### feedback `(float, get/set)`

*Feedback Amount*

Feedback Amount

Sets the amount of feedback from the output to the input. [0., 1.]

### invert `(int, get/set)`

*Invert*

Invert

Inverts the polarity of the feedback signal.

### lfo_2_freq `(float, get/set)`

*LFO 2 Frequency*

LFO 2 Frequency

Sets the rate of the second LFO's modulation in Hz. [0.001, 5.]

### lfo_blend `(float, get/set)`

*LFO Blend*

LFO Blend

Sets the amount of the second LFO that is mixed with the first LFO. [0., 1.]

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### mod `(float, get/set)`

*Modulation Amount*

Modulation Amount

Sets the amount of LFO modulation applied to incoming signals. [0., 1.]

### mod_freq `(float, get/set)`

*Modulation Frequency*

Modulation Frequency

Sets the rate of LFO modulation in Hz. [0.001, 5.]

### notches `(int, get/set)`

*Notches*

Notches

Sets the number of notches created in the frequency spectrum. [1, 42]

### spin `(float, get/set)`

*LFO Spin*

LFO Spin

Spin detunes the two LFO speeds relative to each other. [0., 1.]

### spread `(float, get/set)`

*Spread*

Spread

Sets the spacing between the notches in the frequency spectrum. [0., 1.]

### stereo `(int, get/set)`

*LFO Stereo Mode*

LFO Stereo Mode

Sets the type of stereo LFO offset.

Values:
- `Phase` — TEXT_HERE
- `Spin` — TEXT_HERE

### stereo_phase `(float, get/set)`

*Stereo Phase*

Stereo Phase

Sets the amount of offset between the waveforms for the left and right channel. At 180 degrees, the LFOs will be perfectly out of phase. [0., 360.]

### warmth `(float, get/set)`

*Warmth*

Warmth

Add slight distortion and filtering for a warmer sound. [0., 1.]

### waveform `(int, get/set)`

*LFO Waveform*

LFO Waveform

Sets the waveform of the LFO modulation.

Values:
- `Sine` — TEXT_HERE
- `Triangle` — TEXT_HERE
- `Analog triangle` — TEXT_HERE
- `Triangle 8-step` — TEXT_HERE
- `Triangle 16-step` — TEXT_HERE
- `Saw up` — TEXT_HERE
- `Saw down` — TEXT_HERE
- `Square` — TEXT_HERE
- `Random` — TEXT_HERE
- `Random sample-and-hold` — TEXT_HERE

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.doubler~](abl.dsp.doubler~.md)
- [abl.dsp.flanger~](abl.dsp.flanger~.md)
