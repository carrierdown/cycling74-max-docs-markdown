# mc.cycle~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Sinusoidal oscillator (multichannel)

Use the `cycle~` object to generate a periodic waveform. The default waveform is one cycle of a cosine wave. You can also use the `wave~` object, which offers additional flexibility though slightly less optimization.

The `cycle~` object is an interpolating oscillator that reads repeatedly through one cycle of a waveform, using a wavetable. The wavetable can be changed using the 'set' message. This wavetable may be of any size, but historically was limited to 512 samples.

**Tags:** MSP, oscillator, MSP Synthesis

## Inlets

- **0** (signal/float): Frequency
- **1** (signal/float): Phase (0-1)

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Oscillator frequency (initial)

### buffer-name `symbol` *(optional)*

Buffer name

The name of a `buffer~` object used to define the oscillator's wavetable. If a frequency argument is present, the `buffer~` name follows the frequency. If no `buffer~` name is given, `cycle~` uses an internal 64-bit 16K cosine wavetable.

### sample-offset `int` *(optional)*

Offset into the buffer (wavetable start)

If a `buffer~` name has been given, this defines the sample offset into the named `buffer~` object's sample memory. `cycle~` only uses the first channel of a multi-channel `buffer~`.

## Messages

### `float frequency-or-phase`

Function depends on inlet

Left inlet: frequency of the oscillator Right inlet: phase of the oscillator in the range 0.0 to 1.0

### `(mouse)`

Double-click to display `buffer~` contents

### `reset phase`

Reset the phase

In the left inlet, the `reset` message, followed by a float from 0 - 1, resets the phase of the `cycle~` object. Signal output continues from the specified phase. If you have multiple `cycle~` objects that are out of phase, sending them all the `reset` message will synchronize them.

### `set buffer-name? sample-offset?`

Use 512 samples of a `buffer~` as a wavetable

Set a `buffer~` object to use as the wavetable, using the first 512 samples. If no name is given, the internal cosine wavetable with 16K samples will be used. Use the `setall` message to use an entire `buffer~` as a wavetable.

### `setall value`

Use the entire contents of a `buffer~` as a wavetable

Set a `buffer~` object to use as the wavetable, using the entire `buffer~` length. This is in contrast to the `set` message which only uses the first 512 samples of the `buffer~`.

### `signal`

Function depends on inlet

Left inlet: frequency of the oscillator Right inlet: phase of the oscillator in the range 0.0 to 1.0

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

### buffer `(symbol, get/set)`

*External buffer~*

Buffer name

Buffer containing an external waveform. Setting the `buffer~` with the attribute is analogous to sending the `setall` message.

### buffer_autoupdate `(int, get/set)`

*Auto-update external buffer~*

Buffer auto-update flag

If an external `buffer~` is in use (see `buffer`, the `cycle~` object will automatically update its internal waveform in response to changes to the contents of that `buffer~`, as if the `buffer` name were reset.

### buffer_offset `(atom_long, get/set)`

*Offset into buffer~*

First sample of a buffer (if an external buffer is providing the waveform)

TEXT_HERE

### buffer_sizeinsamps `(atom_long, get/set)`

*buffer~ size override*

Buffer size override flag

Override the size of the buffer used for the wavetable. If using the `set` message the size will be 512, or if using the `setall` message the size will be the whole `buffer~` length. Use this attribute to define a different size (the size should be a power of two). Setting this size to 0 will result in an effective size of 512 and setting it to -1 will result an effective size of the whole `buffer~` length.

Values:
- `-1` — TEXT_HERE
- `0` — TEXT_HERE
- `16` — TEXT_HERE
- `32` — TEXT_HERE
- `64` — TEXT_HERE
- `128` — TEXT_HERE
- `256` — TEXT_HERE
- `512` — TEXT_HERE
- `1024` — TEXT_HERE
- `2048` — TEXT_HERE
- `4096` — TEXT_HERE
- `8192` — TEXT_HERE
- `16384` — TEXT_HERE
- `32768` — TEXT_HERE
- `65536` — TEXT_HERE

### frequency `(float, get/set)`

*Oscillator frequency*

Oscillator frequency

TEXT_HERE

### phase `(float, get/set)`

*Phase offset*

Phase offset

TEXT_HERE

## See Also

- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [cos~](cos~.md)
- [line~](line~.md)
- [phasor~](phasor~.md)
- [rect~](rect~.md)
- [saw~](saw~.md)
- [techno~](techno~.md)
- [trapezoid~](trapezoid~.md)
- [tri~](tri~.md)
- [triangle~](triangle~.md)
- [wave~](wave~.md)
- [2d.wave~](2d.wave~.md)
