# abl.dsp.distortion~

> Guitar pedal distortion

Tight and aggressive guitar pedal distortion.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): gain
- **3** (signal): bass
- **4** (signal): mid
- **5** (signal): treble

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### gain `number` *(optional)*

Gain

### bass `number` *(optional)*

Bass amount

### mid `number` *(optional)*

Mid amount

### treble `number` *(optional)*

Treble amount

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

### bass `(float, get/set)`

*Bass Amount*

Bass Amount

Boost or attenuate bass frequencies. [-1., 1.]

### gain `(float, get/set)`

*Gain*

Gain

Boosts or attenuates the gain. [0., 1.]

### mid `(float, get/set)`

*Mid Amount*

Mid Amount

Boost or attenuate middle frequencies. [-1., 1]

### midfreq `(int, get/set)`

*Mid Frequency*

Mid Frequency

Sets the frequency of the mid control.

Values:
- `Low` — TEXT_HERE
- `Mid` — TEXT_HERE
- `High` — TEXT_HERE

### mix `(float, get/set)`

*Dry/wet*

Dry/wet

Sets the dry/wet mix of the output signal [0., 1.]

### sub `(int, get/set)`

*Sub Boost*

Sub Boost

Enable or disable an additional low-frequency boost.

### treble `(float, get/set)`

*Treble Amount*

Treble Amount

Boost or attenuate treble frequencies. [-1., 1.]

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.

## See Also

- [abl.dsp.fuzz~](abl.dsp.fuzz~.md)
- [abl.dsp.overdrive~](abl.dsp.overdrive~.md)
- [abl.dsp.saturator~](abl.dsp.saturator~.md)
- [abl.dsp.waveshaper~](abl.dsp.waveshaper~.md)
