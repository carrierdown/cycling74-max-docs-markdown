# mc.peek~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Read and write sample values (multichannel)

Use `peek~` to read and write sample values to a named `buffer~`. Unlike related objects `index~` and `poke~`, values and indices are specified as Max messages, and the object will function even when the audio is not turned on.

**Tags:** MSP, MSP Sampling

## Inlets

- **0**: Sample Index
- **1**: Sample Value For Writing Into buffer~
- **2**: Channel

## Outlets

- **0**: buffer~ Value at Sample Index

## Arguments

### buffer-name `symbol`

Buffer name

### buffer-channel `int` *(optional)*

Buffer channel to read/write

### clipping-enable-flag `int` *(optional)*

Enable clipping flag

If set to 1, then values written to the `buffer~` will be clipped to within -1.0 to 1.0. See the `clip` message.

## Messages

### `int sample-index`

Read data from the `buffer~`

The value stored at the specified sample-index is sent out the `peek~` object's outlet. However, if a value has just been received in the middle inlet, `peek~` stores that value in the `buffer~` at the specified sample index instead. If the sample-index is out of range for the `buffer~`, no data is read or written.

### `float sample-index/buffer-channel`

Function depends on inlet

Floating-point values are converted to `int` values. In left inlet: Set the sample to be stored. In right inlet: Set the buffer channel.

### `list sample-index value buffer-channel?`

Store data into the `buffer~`

The value is stored in the `buffer~` at the specified sample-index and buffer-channel. If the buffer-channel is omitted, the most recent channel is used. If the sample-index is out of range for the `buffer~`, no data is written.

### `clip clipping-enable-flag`

Enable clipping

If set to 1, then values written to the `buffer~` will be clipped to within -1.0 to 1.0. Disable by setting to 0.

### `(mouse)`

Double-click to view the `buffer~` contents

### `set buffer-name`

Set `buffer~` to read/write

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
- [index~](index~.md)
- [poke~](poke~.md)
- [table](table.md)
