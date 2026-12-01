# mc.lookup~

**Module:** msp · **Category:** MSP Sampling, Multichannel

> Transfer function lookup table (multichannel)

`lookup~` allows you to use a table of samples (`buffer~` object) to do waveshaping on a signal, in which the Y values of an input signal are used as X values to look up new signal values. Input values of -1 to +1 are mapped to table values between 0 (or the specified sample offset) and the size of the table.

**Tags:** MSP, MSP Sampling

## Inlets

- **0** (signal): Input To Distort
- **1** (signal/float): Sample Offset
- **2** (signal/float): Lookup Table Size

## Outlets

- **0** (signal): Distorted Output

## Arguments

### buffer-name `symbol`

Buffer name

Names the `buffer~` object whose sample memory is used by `lookup~` for table lookup.

### sample-offset `int` *(optional)*

Sample offset

After the `buffer~` name, you may specify the sample offset in the sample memory of the `buffer~` used `` for a signal value of -1. The default offset is 0. The offset value is followed by an optional table size that defaults to 512. Note that the actual `lookup~` table size is equal to the table size (set using the second argument) minus the offset (set using first argument), so raising the offset value will decrease the table size. The `lookup~` object always uses the first channel in a multi-channel `buffer~`. The

## Messages

### `int offset table-size`

Function depends on inlet

The settings of offset and table size can be changed with a number in the middle or right inlets. If a signal is connected to one of these inlets, a number in the corresponding inlet is ignored.

### `float offset table-size`

Function depends on inlet

The settings of offset and table size can be changed with an number in the middle or right inlets. If a signal is connected to one of these inlets, a number in the corresponding inlet is ignored.

### `(mouse)`

Open a buffer display window

Double-clicking on `lookup~` opens an editing window where you can vieW the contents of its associated `buffer~` object.

### `set buffer-name`

Set the `buffer~` object used for table lookup

The word `set`, followed by a `symbol`, changes the associated `buffer~` object.

### `signal`

Function depends on inlet

In left inlet: Signal values are mapped by amplitude to values stored in a `buffer~`. Each sample in the incoming signal within the range -1 to 1 is mapped to a corresponding value in the current table size number of samples of the `buffer~`. Signal values between -1 and 0 are mapped to the first half of the total number of samples after the current sample offset. Signal values between 0 and 1 are mapped to the next half of the samples. Input amplitude exceeding the range from -1 to 1 results in an output of 0. In middle inlet: Sets the offset into the sample memory of a `buffer~` used to map samples coming in the left inlet. The sample at the specified offset corresponds to an input value of -1. In right inlet: Sets the number of samples in a `buffer~` used for the table. Samples coming in the left inlet between -1 and 1 will be mapped by amplitude to the specified range of samples. The default value is 512. `lookup~` changes the table size before it computes each vector but not within a vector. It uses the first sample in a signal vector coming in the right inlet as the table size.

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

### chan `(int, get/set)`

*Buffer Channel Offset*

Buffer Channel Offset

TEXT_HERE

### offset `(int, get/set)`

*Buffer Sample Frame Offset*

Buffer Sample Frame Offset

TEXT_HERE

### size `(int, get/set)`

*Lookup Table Size*

Lookup Table Size

TEXT_HERE

## See Also

- [buffer~](buffer~.md)
- [peek~](peek~.md)
