# mc.index~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Read from a (multichannel) `buffer~` with no interpolation

Use `index~` to read from a `buffer~` object at a signal-driven sample index with no interpolation on the output.

Since the `index~` object does no interpolation, it is less useful for general sample playback tasks than `play~`, `groove~` etc. However, it may be more accurate and efficient for special circumstances of using a `buffer~` as data storage such as for FFT windowing. Unlike `peek~`, the `buffer~` index to read is specified as a signal.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal): Sample Index
- **1** (signal): Audio Channel In buffer~

## Outlets

- **0** (signal): Sample Value at Index
- **1** (signal): Audio Channel In buffer~

## Arguments

### buffer-name `symbol`

Buffer name

### buffer-channel-to-index `int` *(optional)*

Buffer channel to read

## Messages

### `int buffer-channel`

In right inlet: Specify the channel to read

### `float buffer-channel`

In right inlet: Converted to `int`

### `(mouse)`

Double-click to view the `buffer~` contents

### `set buffer-name`

Set name of the `buffer~` to read

### `signal`

Set sample index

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

- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [count~](count~.md)
- [fft~](fft~.md)
