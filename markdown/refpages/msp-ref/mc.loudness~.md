# mc.loudness~

**Module:** msp · **Category:** MSP Analysis, Multichannel

> Report loudness of a signal (multichannel)

The `loudness~` object reports the loudness of a signal according to the EBU R 128 standard. Momentary, short term, and integrated loudness measures are reported in LUFS (loudness units referenced to full scale). Additionally, the signal's loudness range is reported in loudness units, while sample peak true peak values are reported in dB. You can use these measurements to normalize audio signals for various broadcast and streaming platforms.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) any signal, (bang) report peak amplitude

## Outlets

- **0** (float): Momentary Loudness in LUFS
  Reports the loudness of the last 400 ms of the input signal(s) in LUFS.
- **1** (float): Short-Term Loudness in LUFS
  Reports the loudness of the last three seconds of the input signal(s) in LUFS.
- **2** (float): Integrated Loudness in LUFS
  Reports the loudness of the entire input signal in LUFS since either the audio was turned on or the `reset` message was received by the object.
- **3** (float): Loudness Range
  Reports the loudness range of the input signal in LU.
- **4** (float): Peak Sample Value
  Reports the level of the peak sample in a specific channel or all channels in dB. The channel reporting the peak value can be controlled by the `channel` attribute or by sending the desired channel to `loudness` using an `int` message. 0 reports the highest sample peak among all input signals, a non-zero value reports the sample peak in a specific input signal.
- **5** (float): True Peak Value
  Reports the level of the true peak in a specific channel or all channels in dB. The true peak is calculated by oversampling the input to infer a peak between successive samples. The channel reporting the peak value can be controlled by the `channel` attribute or by sending the desired channel to `loudness~` using an `int` message. 0 reports the highest sample peak among all input signals, a non-zero value reports the sample peak in a specific input signal.

## Arguments

### channelcount `int` *(optional)*

Channel Count

If present, a number specifies the number of input signal inlets. The default is a single input signal inlet. When multiple input signals are used, the loudness calculations will be integrated across all signals.

## Messages

### `bang`

Reports all loudness and peak values

### `int ARG_NAME_0`

Report all loudness values and a peak value for a specified channel

A value of 0 reports the highest sample peak among all input signals, a non-zero value reports the sample peak in a specific input signal.

### `float ARG_NAME_0`

Converted to `int`

TEXT_HERE

### `reset`

Reset integrated loudness and peak value calculations

The `reset` message resets the integrated loudness and peak value calculations. You may wish to do this at the beginning of playing back an audio program for which you want a global loudness measurement. These calculations are also reset when restarting audio.

### `signal`

Signal to be measured

TEXT_HERE

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### channel `(int, get/set)`

*Reporting Channel (0 for All)*

Reporting Channel (0 for All)

The `channel` attribute allows you to select a specific input signal for peak measurement. The default value of 0 reports the highest sample peak among all input signals, a non-zero value reports the sample peak in a specific input signal.

Default: `-1`

### inputs `(int, get/set)`

*Input Channels*

Input Channels

The number of signal input channels. The `inputs` attribute can only be set as a typed-in argument.

Default: `1`

### interval `(float, get/set)`

*Reporting Interval (ms)*

Reporting Interval (ms)

When the `interval` attribute is non-zero, the `loudness~` object reports loudness values automatically at a specified interval in milliseconds. Measurements for momentary and short-term loudness are taken over a sliding window, so they may change more frequently than the interval measured (400 ms for momentary and 3 seconds for short-term). When the `interval` is 0, automatic reporting is disabled and a `bang` or `int` message is required to report the loudness.

Default: `0.`

## See Also

- [meter~](meter~.md)
- [levelmeter~](levelmeter~.md)
- [snapshot~](snapshot~.md)
- [mcs.loudness~](mcs.loudness~.md)
- [average~](average~.md)
- [avg~](avg~.md)
- [peakamp~](peakamp~.md)
