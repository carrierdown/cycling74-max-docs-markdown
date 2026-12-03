# abl.device.reverb2~

**Category:** Effects

> Feedback Delay Network Reverb

A reverb audio effect with early reflections, a diffusion network, input filtering, and freeze capabilities. The reverb's input signal passes through high- and low-cut filters before being processed through early reflections and a diffusion network that creates the reverberant tail.

**Tags:** effect

## Inlets

- **0** (signal): Left Input Channel
- **1** (signal): Right Input Channel
- **2** (signal): decaytime
- **3** (signal): size

## Outlets

- **0** (signal): Left Output Channel
- **1** (signal): Right Output Channel

## Messages

### `int value`

Function depends on inlet

### `float value`

Function depends on inlet

### `reset`

Reset

Resets the reverb to its default state.

### `signal`

Audio input

Audio signals connected to the inlets are processed by the reverb.

## Attributes

### bandpassfreq `(float, get/set)`

*Input Filter Freq*

Input Filter Freq

Controls the center frequency of the input filter. [50., 18000.]

### bandwidth `(float, get/set)`

*Input Filter Width*

Input Filter Width

Controls the width of the input filter band. [0.5, 9.]

### chorus `(int, get/set)`

*Chorus*

Chorus

Toggles the chorus effect of the Diffusion Network on and off.

### chorusamount `(float, get/set)`

*Chorus Amount*

Chorus Amount

Adjusts the amplitude of the chorus modulation in the diffusion network. [0.01, 4.]

### chorusrate `(float, get/set)`

*Chorus Rate*

Chorus Rate

Adjusts the frequency of the chorus modulation in the diffusion network. [0.01, 8.]

### cut `(int, get/set)`

*Cut*

Cut

Modifies `freeze` by preventing the input signal from adding to the frozen reverberation. When off, the input signal will contribute to the diffused amplitude.

### decaytime `(float, get/set)`

*Decay Time (s)*

Decay Time (s)

Adjusts the time required for the diffusion network's tail to drop to 1/1000th (-60 dB) of its initial amplitude. [0.2, 60.]

### density `(int, get/set)`

*Density*

Density

Controls the density of the reverb's output by changing the amount of parallel processing chains. Higher settings require more CPU resources.

Values:
- `Sparse` — Sparse density
- `Low` — Low density
- `Mid` — Medium density
- `High` — High density

### diffuse `(float, get/set)`

*Diffuse Level*

Diffuse Level

Adjusts the amplitude of the diffusion. [0.03, 1.9953]

### diffusion `(float, get/set)`

*Diffusion*

Diffusion

Controls the Diffusion Network's density. Low values produce thinner sounding echoes while higher values produce denser ones. [0.001, 0.96]

### flat `(int, get/set)`

*Flat*

Flat

Bypasses the diffusion network filters when `freeze` is enabled.

### freeze `(int, get/set)`

*Freeze*

Freeze

Increases the feedback within the reverb's diffusion network to 100% so that reverberation will sustain endlessly. Freeze can also be used to test the output signal or to generate rich, droney textures.

### highcut `(int, get/set)`

*Input Filter High Cut*

Input Filter High Cut

Enables or disables the high-cut filter for the input signal. Disabling the filter will save some CPU power.

### highshelf `(int, get/set)`

*High Shelf*

High Shelf

Enables or disables the high-frequency filter in the diffusion network. This filter provides frequency-dependent reverberation decay. May be turned off to save CPU consumption. The former name @highpass is also accepted.

### highshelffreq `(float, get/set)`

*High Shelf Frequency*

High Shelf Frequency

Sets the frequency of the high-frequency filter in the diffusion network. [20., 16000.] The former name @highpassfreq is also accepted.

### highshelftype `(int, get/set)`

*High Shelf Type*

High Shelf Type

Sets the type of filter for the high-frequency filter in the diffusion network. The former name @highpasstype is also accepted.

Values:
- `Shelf` — Shelving filter
- `Lowpass` — Low-pass filter

### highshelfgain `(float, get/set)`

*High Shelf Gain*

High Shelf Gain

Sets the amplitude of the high-frequency filter in the diffusion network. [0.2, 1.] The former name @highpassgain is also accepted.

### lowcut `(int, get/set)`

*Input Filter Low Cut*

Input Filter Low Cut

Enables or disables the low-cut filter for the input signal. Disabling the filter can save CPU power.

### lowshelf `(int, get/set)`

*Low Shelf*

Low Shelf

Enables or disables the low-frequency shelf filter in the diffusion network. This filter provides frequency-dependent reverberation decay. May be turned off to save CPU consumption.

### lowshelffreq `(float, get/set)`

*Low Shelf Frequency*

Low Shelf Frequency

Sets the frequency of the low-frequency shelf filter in the diffusion network. [20., 15000.]

### lowshelfgain `(float, get/set)`

*Low Shelf Gain*

Low Shelf Gain

Sets the gain of the low-frequency shelf filter in the diffusion network. [0.2, 1.]

### mix `(float, get/set)`

*Dry/Wet*

Dry/Wet

Adjusts the balance between the input signal (dry) and the processed signal (wet). [0., 1.]

### predelay `(float, get/set)`

*Pre-delay (ms)*

Pre-delay (ms)

Controls the delay time, in milliseconds, before the onset of the first early reflection. One's impression of the size of a room depends partly on this delay. Typical values for natural sounds range from 1ms to 25ms. [0.5, 250.]

### reflections `(float, get/set)`

*Reflect Level*

Reflect Level

Adjusts the amplitude of the early reflections. [0.03, 1.9953]

### scale `(float, get/set)`

*Scale*

Scale

Controls the coarseness of the diffusion. Higher values tend to produce a darker sound. [0.05, 1.]

### shape `(float, get/set)`

*Early Reflections Shape*

Early Reflections Shape

Sculpts the prominence of early reflections, as well as their overlap with the diffused sound. With small values the reflections decay more gradually, with large values the reflections decay more rapidly. [0., 1.]

### size `(float, get/set)`

*Room Size*

Room Size

Controls the size of the virtual room. A high value will lend a shifting, diffused delay effect to the reverb. A very small value will give it a highly colored, metallic feel. [0.222, 500.]

### smoothing `(int, get/set)`

*Smoothing*

Smoothing

Specifies the behavior of the `size` attribute when its value is adjusted

Values:
- `None` — No smoothing
- `Slow` — Slow smoothing
- `Fast` — Fast smoothing

### spin `(int, get/set)`

*ER Spin*

ER Spin

Toggles the modulation of the early reflections on and off.

### spinamount `(float, get/set)`

*Early Reflections Spin Amount*

Early Reflections Spin Amount

Adjusts the amplitude of the early reflections modulation. [2., 55.]

### spinrate `(float, get/set)`

*Early Reflections Spin Rate*

Early Reflections Spin Rate

Adjusts the frequency of the early reflections modulation. [0.074, 1.3]

### stereo `(float, get/set)`

*Stereo Image*

Stereo Image

Determines the width of the output's stereo image. At 120 degrees, each ear receives a reverberant channel that is independent of the other. At 0, the output signal is mono. [0., 120.]

## See Also

- [abl.device.reverb~](abl.device.reverb~.md)
