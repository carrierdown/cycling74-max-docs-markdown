# mc.limi~

**Category:** audio, effects, limiter, compressor, dynamics, Multichannel

> Lookahead peak-limiter (multichannel)

Lookahead peak-limiter.

**Tags:** audio, effects, limiter, compressor, dynamics

## Inlets

- **0** (signal): Input

## Outlets

- **0** (signal): Output

## Arguments

### channel_count `int` *(optional)*

The number of channels to process

The number of channels to process.

### buffer_size `int` *(optional)*

The size (in samples) of internal buffers

The size (in samples) of internal buffers. This defines the maximum value for the `lookahead` attribute. The default is 512.

## Messages

### `clear`

Reset the limiter history

Reset the limiter history.

### `signal`

Audio signal

Audio signal to process.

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

### bypass `(int, get/set)`

*Bypass*

Pass the input straight-through

Pass the input straight-through.

### dcblock `(int, get/set)`

*Block DC offsets*

Filter DC Offsets at the input

Filter DC Offsets at the input.

### lookahead `(int, get/set)`

*Lookahead*

Number of samples to look ahead

Number of samples to look ahead.

### mode `(int, get/set)`

*Response Mode*

Response mode for the limiter

Response mode for the limiter. Choices are linear or exponential.

Values:
- `Linear` — TEXT_HERE
- `Exponential` — TEXT_HERE

### postamp `(float, get/set)`

*Postamp Gain*

Gain (db) applied after to processing

Gain (db) applied after to processing.

### preamp `(float, get/set)`

*Preamp Gain*

Gain (db) applied prior to processing

Gain (db) applied prior to processing.

### release `(float, get/set)`

*Release Time*

Millisecond release time

Millisecond release time.

### threshold `(float, get/set)`

*Threshold Level*

Level (db) above which to apply limiting

Level (db) above which to apply limiting.

## See Also

- [mc.limi~](mc.limi~.md)
- [mcs.limi~](mcs.limi~.md)
- [omx.peaklim~](omx.peaklim~.md)
