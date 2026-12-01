# mc.omx.4band~

**Module:** msp · **Category:** MSP Dynamics, Multichannel

> OctiMax 4-band Compressor (multichannel)

`omx.4band~` delivers the signal-processing power of Octimax in a 4-band compressor.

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

### `bypass bypass-flag`

Bypass processing and output the unprocessed signal

The word `bypass` followed by a non-zero number will output the dry unchanged input signal straight out the outlet without any processing; followed by a 0, will output the signal effected by `omx.4band~`.

### `choosePreset preset-number`

Select a preset

The word `choosePreset`, followed by a number in the range 0-2, selects a preset for the `omx.4band~` object. These presets are to be considered "starting points" and should be tweaked for your particular purpose or desired sound. The preset options are: 0: Standard - Appropriate for anything, all genres of music, movies, television viewing, etc. 1; Pop - Great for any modern genre including rock, country, trance. 2; Movies - Similar to standard but optimized for dynamic movie soundtracks.

### `gating_threshold release-gate-threshold`

Set the release gate threshold

The word `gating_threshold`, followed by a number, sets the release gate threshold (in dB below full scale). When the signal is below this threshold, the release time of the compressor will be slowed by a factor of 3.

### `inagc_b1_atk attack-rate-coefficient`

Set the attack rate for the input compressor

The word `inagc_b1_atk`, followed by a number, sets the attack rate for the input compressor. The attack rate determines how quickly the compressor applies gain reduction. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `inagc_b1_rel release-rate-coefficient`

Set the release rate for the input compressor

The word `inagc_b1_rel`, followed by a number, sets the release rate for the input compressor. The release rate determines how quickly the compressor returns to unity gain. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release.

### `inagc_range maximum-dB`

Set the maximum gain applied by the input compressor

The word `inagc_range`, followed by a number, sets the maximum amount of gain in dB applied by the input compressor. The compression ratio is fixed at infinity:1.

### `lim_drive pre-peak-limiting-gain`

Set the overall gain before peak limiting is applied

The word `lim_drive`, followed by a number, sets the overall gain in dB before peak limiting is applied.

### `mbagc_b1_atk b1attack-rate-coefficient`

Set the attack rate for band 1

The word `mbagc_b1_atk`, followed by a number, sets the attack rate for band 1. The attack rate determines how quickly the compressor applies gain reduction. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `mbagc_b1_drv b1drive-rate-coefficient`

Set the gain applied to band 1 before compression

The word `mbagc_b1_drv`, followed by a number, sets the gain in dB applied to band 1 before compression. Increasing the drive for a particular band applies more compression to those frequencies.

### `mbagc_b1_rel b2release-rate-coefficient`

Set the release rate for band 1

The word `mbagc_b1_rel`, followed by a number, sets the release rate for band 1. The release rate determines how quickly the compressor returns to unity gain. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release.

### `mbagc_b2_atk b2attack-rate-coefficient`

Set the attack rate for band 2

The word `mbagc_b2_atk`, followed by a number, sets the attack rate for band 2. The attack rate determines how quickly the compressor applies gain reduction. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `mbagc_b2_drv b2drive-rate-coefficient`

Set the gain applied to band 2 before compression

The word `mbagc_b2_drv`, followed by a number, sets the gain in dB applied to band 2 before compression. Increasing the drive for a particular band applies more compression to those frequencies.

### `mbagc_b2_rel b2release-rate-coefficient`

Set the release rate for band 2

The word `mbagc_b2_rel`, followed by a number, sets the release rate for band 2. The release rate determines how quickly the compressor returns to unity gain. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release.

### `mbagc_b3_atk b3attack-rate-coefficient`

Set the attack rate for band 3

The word `mbagc_b3_atk`, followed by a number, sets the attack rate for band 3. The attack rate determines how quickly the compressor applies gain reduction. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `mbagc_b3_drv b3drive-rate-coefficient`

Set the gain applied to band 3 before compression

The word `mbagc_b3_drv`, followed by a number, sets the gain in dB applied to band 3 before compression. Increasing the drive for a particular band applies more compression to those frequencies.

### `mbagc_b3_rel b3release-rate-coefficient`

Set the release rate for band 3

The word `mbagc_b3_rel`, followed by a number, sets the release rate for band 3. The release rate determines how quickly the compressor returns to unity gain. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release.

### `mbagc_b4_atk b4attack-rate-coefficient`

Set the attack rate for band 4

The word `mbagc_b4_atk`, followed by a number, sets the attack rate for band 4. The attack rate determines how quickly the compressor applies gain reduction. The value range is 0-150 on a logarithmic scale, with larger values indicating faster attack.

### `mbagc_b4_drv b4drive-rate-coefficient`

Set the gain applied to band 4 before compression

The word `mbagc_b4_drv`, followed by a number, sets the gain in dB applied to band 4 before compression. Increasing the drive for a particular band applies more compression to those frequencies.

### `mbagc_b4_rel b4release-rate-coefficient`

Set the release rate for band 4

The word `mbagc_b4_rel`, followed by a number, sets the release rate for band 4. The release rate determines how quickly the compressor returns to unity gain. The value range is 0-150 on a logarithmic scale, with larger values indicating faster release.

### `mbagc_range maximum-dB`

Set the maximum gain applied by the multiband compressor

The word `mbagc_range`, followed by a number, sets the maximum amount of gain in dB applied by the multiband compressor. This affects all four frequency bands. The compression ratio is fixed at infinity:1.

### `meterData`

Output internal state value data

The word `meterData` will cause output (by instantaneous command as opposed to metering-interval described by the `meterRate` message) of values which describe the current state of various internal levels of the compressor, and can be used to drive GUI objects to provide visual feedback.

### `meterRate output-interval`

Set the metering output interval

The word `meterRate`, followed by a number, specifies the interval (in milliseconds) at which the meter data described above will be sent.

### `meters metering-output-flag`

Disable/enable the metering output

The word `meters`, followed by a 1 or 0, turns the metering output on or off. When metering is on, a list of values will be sent from the rightmost outlet at a rate specified by the `meterRate` message. These values describe the current state of various internal levels of the compressor, and can be used to drive GUI objects to provide visual feedback.

### `ngenabled noise-gate-enable-flag`

Disable/enable the noise gate

The word `ngenabled`, followed by a 1 or 0, turns the noise gate on or off. A noise gate is effective for reducing background hiss when no other signal is present. `omx.4band~` features two noise gates: one that operates on the entire signal, and one that only affects higher frequencies, such as hiss.

### `ngthresh1 noise-gate-threshold`

Set the threshold level for the band 1 noise gate

The word `ngthresh1`, followed by a number, sets the threshold level (in dB below full scale) at which the overall noise gate will be engaged.

### `ngthresh2 treble-noise-gate-threshold`

Set the threshold level for the band 2 noise gate

The word `ngthresh2`, followed by a number, sets the threshold level (in dB below full scale) at which a noise gate will be applied to the treble frequencies only.

### `noisegate dB value`

Set the noisegate threshold

The word `noisegate` followed by a number which specifies a value in dB, sets the noisegate threshold.

### `outmix1 output-gain`

Set the post-compression gain for band 1

The word `outmix1`, followed by a number, sets the gain in dB applied to band 1 after compression.

### `outmix2 output-gain`

Set the post-compression gain for band 2

The word `outmix2`, followed by a number, sets the gain in dB applied to band 2 after compression.

### `outmix3 output-gain`

Set the post-compression gain for band 3

The word `outmix3`, followed by a number, sets the gain in dB applied to band 3 after compression.

### `outmix4 output-gain`

Set the post-compression gain for band 4

The word `outmix4`, followed by a number, sets the gain in dB applied to band 4 after compression.

### `saveSettings`

Send all parameter values out the third outlet

The word `saveSettings` causes all parameter values to be sent out the third outlet.

### `signal`

Audio input

Audio input, the signal or pair of signals to be compressed.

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

- [omx.5band~](omx.5band~.md)
- [omx.comp~](omx.comp~.md)
- [omx.peaklim~](omx.peaklim~.md)
