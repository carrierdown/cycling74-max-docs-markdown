# abl.dsp.stereolfo~

> Stereo low-frequency oscillator

An LFO with two output channels.

**Tags:** modulation, utility

## Inlets

- **0**: frequency
- **1**: phase

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Arguments

### frequency `number` *(optional)*

Frequency

Oscillator frequency

### phase `number` *(optional)*

Phase

Normalized phase offset

## Messages

### `float ARG_NAME_0`

Function depends on inlet

Left inlet: sets frequency Inlet 2: sets phase.

### `reset ARG_NAME_0`

Reset

Resets the phase to zero.

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### duty `(float, get/set)`

*Duty Cycle*

Duty Cycle

Sets the warping of the LFO waveform. Values between -1 and 0 stretch the start of the waveform and compress the end. Values between 0 and 1 compress the start and compress the end. [-1., 1.]

### enablespin `(int, get/set)`

*Spin*

Spin

When spin is on, stereo phase offset is disabled. Spin allows changing the relative frequencies of the left and right channels by a given spin factor.

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the LFO frequency in Hz. [0., 20500.]

### phase `(float, get/set)`

*Phase*

Phase

Sets the normalized phase. This sets the global phase offset for both output channels. See [0., 1.]

### spin `(float, get/set)`

*Spin Amount*

Spin Amount

Sets the factor by which the right channel LFO will be faster than the left. For example, if spin is 0.5, the right frequency is 1.5 * left frequency. [0., 20500.]

### stereophase `(float, get/set)`

*Stereo Phase Offset*

Stereo Phase Offset

Sets the phase offset for the right channel LFO (in degrees). [0., 360.]

### waveform `(int, get/set)`

*Waveform*

Waveform

Sets the waveform shape.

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

### ins `(symbol, get/set)`

Control Inlets

Declares additional inlets that can be used to control float-type attributes at either event or signal rate. Any declared attributes already mapped to inlets will be ignored. This attribute can only be set when the object is instantiated.
