# mc.omx.peaklim~

**Module:** msp · **Category:** MSP Dynamics, Multichannel

> OctiMax Peak Limiter (multichannel)

`omx.peaklim~` is a peak-limiter which allows for the specified control of signal amplitude.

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

The word `bypass` followed by a non-zero number will output the dry unchanged input signal straight out the outlet without any processing; followed by a 0, will output the signal effected by `omx.peaklim~`.

### `ingain pre-limiter-gain`

Set the gain applied to the signal before limiting

The word `ingain`, followed by a number 0-100, sets the gain (-24 to +24 dB) applied to the signal before limiting.

### `meterData`

Send metering data out the right outlet

When metering is on, the word `meterData` will cause a list of two values to be sent from the rightmost outlet at a rate specified by the `meterRate message`. These values describe the gain reduction in dB currently applied to the two input signals.

### `meterRate data-output-interval`

Set the data output interval

The word `meterRate`, followed by a number, specifies the interval (in milliseconds) at which the meter data described above will be sent.

### `meters metering-flag`

Disable/enable metering

The word `meters`, followed by a 1 or 0, turns the metering output on or off. Whe N metering is on, a list of two values will be sent from the rightmost outlet at a rate specified by the `meterRate message`. These values describe the gain reduction in dB currently applied to the two input signals.

### `mode response-mode-flag`

Set the limiter response mode

The word `mode`, followed by a number, sets the limiter response mode as follows: 0 = punchy, 1 = smooth. Punchy response yields extremely short attack and release times, useful for transparent limiting, or to create loudness. However, if over-used, intermodulation distortion may result. Smooth response uses longer attack and release times. The result is still a fast look-ahead limiter, but with less intermodulation distortion and less punch.

### `outgain post-limiter-gain`

Set the gain applied to the signal after limiting

The word `outgain`, followed by a number (0-100), sets the gain (-24 to +24 dB) applied to the signal after limiting.

### `saveSettings`

Send all parameter values out the third outlet

The word `saveSettings` causes all parameter values to be sent out the third outlet.

### `signal`

Audio input

Audio input, the signal or pair of signals to be compressed.

### `threshold limiter-threshold`

Set the limiter threshold

The word `threshold`, followed by a number (0-100), sets the limiter threshold (-24 to +24 dB below full scale). When the input signal level exceeds this threshold, it will be attenuated as necessary to keep the level below the threshold.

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
- [omx.comp~](omx.comp~.md)
