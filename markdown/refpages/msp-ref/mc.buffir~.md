# mc.buffir~

**Module:** msp · **Category:** MSP Filters, Multichannel

> buffer-based FIR filter (multichannel)

Use `buffir~` object when you need a finite impulse response (FIR) filter that convolves an input signal with samples from an input buffer.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (int/float/sig): (int/float/sig) Begin (samples)
- **2** (int/float/sig): (int/float/sig) Length (samples)

## Outlets

- **0** (signal): (signal) Output

## Arguments

### buffer-name `symbol`

Buffer name

The name of a `buffer~` object which `buffir~` uses to filter the input signal.

### read-offset `int or float` *(optional)*

Buffer read offset

The offset, in samples, into the `buffer~` object before `buffir~` begins reading samples to construct the filter. The default is 0.

### read-duration `int or float` *(optional)*

Size of input buffer to use when filtering

The size, in samples, of the slice in the `buffer~` which `buffir~` will use for the filter. The default is 0, and the maximum is 4096.

## Messages

### `int read-offset`

Function depends on inlet

In middle inlet: The offset into the filter `buffer~` from which `buffir~` begins to read, in samples. In right inlet: The size (in samples) of the slice from the `buffer~` which is used to filter the input signal (the maximum is 4096).

### `float read-offset`

Function depends on inlet

In middle inlet: The offset into the filter `buffer~` from which `buffir~` begins to read, in samples. In right inlet: The size (in samples) of the slice from the `buffer~` which is used to filter the input signal (the maximum is 4096).

### `clear`

Clear the filter input history

The word `clear` erases (zeroes) the current input history for the filter.

### `(mouse)`

Opens a display window

Double-clicking on `buffir~` opens a display window where you can view the contents of the `buffir~` object.

### `set buffer-name read-offset read-duration?`

Specify the `buffer~` object used to filter the input signal

The word `set`, followed by the name of a `buffer~` object, an int which specifies sample offset, and an optional int which specifies a number of samples, specifies the name of a `buffer~` object which `buffir~` uses to filter its input signal.

### `signal`

Function depends on inlet

In left inlet: The signal to be convolved with samples from the `buffer~`. In middle inlet: The offset (in samples) into the filter `buffer~` from which the `buffir~` object begins to read. In right inlet: The size of the slice from the filter `buffer~` which is used to filter the input signal, in samples. The maximum is 4096.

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

- [biquad~](biquad~.md)
- [buffer~](buffer~.md)
- [cascade~](cascade~.md)
