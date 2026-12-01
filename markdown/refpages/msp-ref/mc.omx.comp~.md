# mc.omx.comp~

**Module:** msp · **Category:** MSP Dynamics, Multichannel

> OctiMax Compressor (multichannel)

`omx.comp~` is a fully-featured signal compressor with limiting, gating, sidechain, and dual-band options.

**Tags:** MSP, MSP Dynamics

## Inlets

- **0** (signal): (signal) Left Input Channel
- **1** (signal): (signal) Right Input Channel

## Outlets

- **0** (signal): (signal) Left Output Channel
- **1** (signal): (signal) Right Output Channel
- **2** (list): (list) Parameter Output
- **3** (list): (list) Meter Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `agcEnabled compression-enable-flag`

The word `agcEnabled`, followed by a 1 or 0, enables or disables the compressor

The word `agcEnabled`, followed by a 1 or 0, enables or disables the compressor.

### `agcThreshold compression-threshold`

The word `agcThreshold`, followed by a number, sets the compressor threshold (in dB below full scale)

The word `agcThreshold`, followed by a number, sets the compressor threshold (in dB below full scale). This is the main compression threshold. Any signal above the threshold will be reduced, and any signal below the threshold will be amplified, according to the range and ratio parameters.

### `attack attack-rate`

The word `attack`, followed by a number, sets the rate at which the compressor is engaged when the signal level exceeds the agcThreshold

The word `attack`, followed by a number, sets the rate at which the compressor is engaged when the signal level exceeds the agcThreshold. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `bypass bypass-flag`

The word `bypass` followed by a non-zero number will output the dry unchanged input signal straight out the outlet without any processing; followed by a 0, will output the signal effected by `omx.comp~`

The word `bypass` followed by a non-zero number will output the dry unchanged input signal straight out the outlet without any processing; followed by a 0, will output the signal effected by `omx.comp~`.

### `channelCoupling keying-source (0, 1, or 2)`

The word `channelCoupling`, followed by a number, sets the gain control source as follows: 0 = stereo, 1 = left, 2 = right

The word `channelCoupling`, followed by a number, sets the gain control source as follows: 0 = stereo, 1 = left, 2 = right. In stereo mode, the gain control signal is derived from whichever channel is loudest, unlike in left or right mode where the gain control signal will only be derived from the selected channel. This can be used for "keying" or "ducking" effects, where the energy of one sound modulates the level of another.

### `choosePreset preset-number`

Select a preset

The word `choosePreset`, followed by a number in the range 0-4, selects a preset for the `omx.comp~` object. These presets are to be considered "starting points" and should be tweaked for your particular purpose or desired sound. The preset options are: 0: Guitar 1: Bass 2: Vocal 3: Drums 4: Program Material - An attempt at smooth "gain riding" of mixed program material as well as can be done with a non-multiband processor.

### `delay delay-time`

Set the sidechain delay time

The word `delay`, followed by a number, sets the sidechain delay time (in milliseconds). This emulates the attack characteristics of vintage "opto" compressors, and similar effects. The delay is applied to the control signal only, and hence may result in large peaks at transients.

### `dualBandEnabled crossover-enable-flag`

Disable/enable dual band mode

The word `dualBandEnabled`, followed by a 1 or 0, turns dual band mode on or off. In dual band, a crossover filter around 200hz splits the audio into two bands, which are compressed separately. This can reduce bass pumping and other artifacts of wide-band compression.

### `freezeLevel release-action-threshold`

The word `freezeLevel`, followed by a number, sets the freeze threshold (in dB below full scale)

The word `freezeLevel`, followed by a number, sets the freeze threshold (in dB below full scale). When the signal is below this threshold, the compressor release action will be suppressed, and the gain will remain constant. In normal operation, release action takes place when the signal is below the compression threshold, increasing the gain until the signal returns to its full-scale, uncompressed level. If there is no usable signal present, this can have the effect of simply amplifying the noise floor. Release gate and freeze can suppress gain recovery to avoid this condition.

### `gatingLevel release-gate-threshold`

Set the release gate threshold

The word `gatingLevel`, followed by a number, sets the release gate threshold (in dB below full scale). When the signal is below this threshold, the release time of the compressor will be slowed by a factor of 3. See `freezeLevel`.

### `limEnabled peak-limiter-flag`

The word `limEnabled`, followed by a 1 or 0 turns the peak-limiter on or off

The word `limEnabled`, followed by a 1 or 0 turns the peak-limiter on or off.

### `limMode response-mode-flag`

Set the limiter response mode

The word `limMode`, followed by a number, sets the limiter response mode as follows: 0 = punchy, 1 = smooth. Punchy response yields extremely short attack and release times, useful for transparent limiting, or to create loudness. However, if over-used, intermodulation distortion may result. Smooth response uses longer attack and release times. The result is still a fast look-ahead limiter, but with less intermodulation distortion and less punch.

### `meterData`

Manually cause metering output

The word `meterData` will cause output (by instantaneous command as opposed to metering-interval described by the `meterRate` message) of values which describe the current state of various internal gain levels of the compressor, and can be used to drive GUI objects to provide visual feedback. `omx.comp~` sends a list of six integers, describing compressor gain (left, right), noise gate gain (left, right), and limiter gain (left, right).

### `meterRate data-output-interval`

Set the metering output interval

The word `meterRate`, followed by a number, specifies the interval (in milliseconds) at which the meter data described above will be sent.

### `meters metering-enable-flag`

Disable/enable the metering output

The word `meters`, followed by a 1 or 0, turns the metering output on or off. When metering is on, a list of values will be sent from the rightmost outlet at a rate specified by the `meterRate` message. These values describe the current state of various internal gain levels of the compressor, and can be used to drive GUI objects to provide visual feedback. `omx.comp~` sends a list of six integers, describing compressor gain (left, right), noise gate gain (left, right), and limiter gain (left, right).

### `ngEnabled noise-gate-flag`

Disable/enable the noise gate

The word `ngEnabled`, followed by a 1 or 0, turns the noise gate on or off. A noise gate is effective for reducing background hiss when no other signal is present. Here, it's implemented as a downward expander with a ratio of 2:1.

### `ngThreshold noise-gate-threshold`

Set the noise gate threshold level

The word `ngThreshold`, followed by a number, sets the threshold level (in dB below full scale) at which the noise gate will be engaged.

### `progressiveRelease release`

Progressive release

The word `ProgressiveRelease`, followed by a number from 0-100, activates Progressive Release, which causes the compressor to release faster during heavy gain reduction. This means that the audio will sound more compressed when the input signal is louder. This can be used to create an illusion of dynamics. It is especially useful with the ratio set to Infinite:1, which could sound over-compressed without this option.

### `range maximum-gain-amplification`

Set the maximum gain

The word `range`, followed by a number, sets the maximum amount of gain amplification allowed in dB. This limits the gain that is applied when the signal is below the compression threshold. Note that this limiting takes place before the ratio is applied. For example, if the range is set to 24 dB, and the ratio is 2:1, the most gain amplification you can get (after the ratio is applied) is in fact 12 dB.

### `ratio gain-reduction-ratio-numerator`

Sets the numerator of the compressor gain reduction ratio

The word `ratio`, followed by a number, sets the numerator of the compressor gain reduction ratio, from 1:1 to Infinite:1.

### `release release-rate`

Set the compressor release rate

The word `release`, followed by a number, sets the rate at which the compressor releases its gain adjustment when the signal level no longer exceeds the agcThreshold. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release. This rate can be modified by the release gate and freeze thresholds.

### `saveSettings`

Send all parameter values out the third outlet

The word `saveSettings` causes all parameter values to be sent out the third outlet.

### `sidechainFilterEnabled keying-attenuation-flag`

Disable/enable sidechain filter

The word `sidechainFilterEnabled`, followed by a 1 or 0, enables or disables an attenuation filter in the upper midrange that makes the compressor less sensitive to vocal signals, and generally produces a more gentle response. This filter is only applied internally, to the control signal. Note that it may cause more output overshoots, where the signal output level exceeds 0dB.

### `signal`

Audio input

Audio input, the signal or pair of signals to be compressed.

### `smoothGain smoothing`

Gain smoothing

The word `smoothGain`, followed by a number from 0-100, activates gain smoothing. This applies a low-pass filter to the control signal, and is useful both to prevent artifacts (gain fluttering) from high attack/release rates, and to intentionally make the compressor sluggish, adding extra "snap" to transients.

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

## See Also

- [omx.4band~](omx.4band~.md)
- [omx.5band~](omx.5band~.md)
- [omx.peaklim~](omx.peaklim~.md)
