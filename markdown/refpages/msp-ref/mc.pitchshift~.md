# mc.pitchshift~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Ztx-based real-time pitchshifting (multichannel)

Use the `pitchshift~` object to load a perform pitch-shifting on an input signal.

**Tags:** TEXT_HERE

## Inlets

- **0** (Signal): original signal, channel: 1
- **1** (Signal): Pitchshift factor (int or float)
  A signal value can be used to specify pitchshift as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.).

## Outlets

- **0** (Signal): pitchshifted signal, channel: 1
- **1** (Signal): Current latency, reported in samples

## Arguments

### channels `int` *(optional)*

Number of audio channels

An optional argument can be used to specify the number of channels of the signal to be processed (default = 1).

## Messages

### `getlatency`

Toggle latency reporting

The word `getlatency`, followed by a zero or one, toggles reporting the latency, in samples, introduced by the `pitchshift~` object's calculations. Latency is output from the object's right-hand outlet in the form of a message in the form `latency [number-of-samples]`.

### `signal`

The pitch of signal(s) in the left input(s) will be shifted. A signal in the rightmost inlet defines the shifting as a factor of the original pitch or in cents (when `usecents` is enabled).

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

### constantlatency `(int, get/set)`

*Constant Latency*

Constant Latency

TEXT_HERE

Default: `0`

### enabled `(int, get/set)`

*Enable Pitchshift*

Turn on pitchshift

Enable or disable pitchshifting.

### pitchshift `(float, get/set)`

*Pitch Shift Factor*

Pitch Shifting Factor

Set the pitchshifting as a factor of the original pitch (i.e. 2.0 = doubling of pitch,.5 = halving of the original pitch, etc.).

Default: `1.`

### pitchshiftcent `(int, get/set)`

*Pitch Shift in Cents*

Pitch Shifting in Cents

Set the amount of pitchshift as positive or negative cent values (i.e. 100 = semitone up, -1200 = octave down). Cents may be specified as ints or floats.

Default: `0`

### quality `(symbol, get/set)`

*Quality*

Quality

Pitch shifting output quality.

Values:
- `basic` — Basic quality (the default)
- `good` — Good quality
- `better` — Better quality
- `best` — Highest quality

### reportlatency `(int, get/set)`

*Report latency*

Report latency

Enable/disable reporting latency, in samples, introduced by the `pitchshift~` object's calculations. Latency is output from the object's right-hand outlet in the form of a message in the form `latency [number-of-samples]`.

Default: `0`

### usecents `(int, get/set)`

*Use cents for second inlet*

Use cents for second inlet

Enable/disable the use of cent values in the second inlet of the `pitchshift~` object to specify pitch change.

## See Also

- [retune~](retune~.md)
