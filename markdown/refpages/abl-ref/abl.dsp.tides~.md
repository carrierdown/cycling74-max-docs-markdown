# abl.dsp.tides~

> Modulating algorithmic reverb

Algorithmic Tides reverb from Live's Hybrid Reverb device.

**Tags:** effect, reverb

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): decay
- **3** (signal): size
- **4** (signal): damping

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### decay `number` *(optional)*

Decay

### size `number` *(optional)*

Size

### damping `number` *(optional)*

Damping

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

### damping `(float, get/set)`

*Damping*

Damping

Controls the amount of filtering within the reverb algorithm. Higher values result in darker reverberation sounds. [0., 1.]

### decay `(float, get/set)`

*Decay*

Decay

Adjusts the approximate time in seconds required for the algorithm's reverb tail to drop to 1/1000th (-60dB) of its initial amplitude. [0.1, 60.]

### freeze `(int, get/set)`

*Freeze*

Freeze reverb tail

Sets the algorithm's decay time to infinity so that reverberation will sustain endlessly. Freezing begins when this attribute is enabled and ends when disabled, so you will most likely want to toggle this attribute while audio is being processed for it to take effect.

### freezein `(int, get/set)`

*Freeze In*

Add incoming signal to the frozen reverb tail

When enabled, new input signals are added to the frozen reverberation. When disabled, `freeze` will endlessly sustain the output of the reverb, and any additional input signals will not be processed until `freeze` is turned off and then back on. This attribute is disabled by default.

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal. [0., 1.]

### phase `(float, get/set)`

*Phase Offset*

Phase Offset

Adjusts the amount of offset between the modulation waveforms for the left and right channel. At 180 degrees, the channels will be perfectly out of phase. [0., 180.]

### rate `(float, get/set)`

*Modulation Rate*

Modulation Rate

Sets the modulation rate in Hz. [0., 20000.]

### size `(float, get/set)`

*Size*

Size

Controls the size of the virtual room. [0., 1.]

### tides `(float, get/set)`

*Tides Amount*

Tides Amount

Adjusts the intensity of texture in the algorithm's reverb tail. [0., 1.]

### waveform `(float, get/set)`

*Waveform*

Waveform

Morphs the modulation waveform from noise to sine to square. [0., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.device.reverb~](abl.device.reverb~.md)
- [abl.dsp.darkhall~](abl.dsp.darkhall~.md)
- [abl.dsp.prism~](abl.dsp.prism~.md)
- [abl.dsp.quartz~](abl.dsp.quartz~.md)
- [abl.dsp.shimmer~](abl.dsp.shimmer~.md)
