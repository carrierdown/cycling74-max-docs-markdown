# oscbank~

**Module:** msp · **Category:** MSP Synthesis

> Non-interpolating oscillator bank

`oscbank~` is a non-interpolating oscillator bank with signal inputs to set oscillator frequency and magnitude.

**Tags:** MSP, oscillator, MSP Synthesis

## Inlets

- **0** (signal/float): (signal/float) Freq
- **1** (signal/float): (signal/float) Mag
- **2** (signal/float): (signal/float) Phase
- **3** (signal/float): (signal/float) Index

## Outlets

- **0** (signal): (signal) output

## Arguments

### number-of-oscillators `int` *(optional)*

TEXT_HERE

The number of oscillators.

### frequency-smoothing-factor (samples) `int` *(optional)*

TEXT_HERE

The number of samples across which frequency smoothing is done.

### amplitude-smoothing-factor (samples) `int` *(optional)*

TEXT_HERE

The number of samples across which amplitude smoothing is done.

### lookup-table-size (samples) `int` *(optional)*

TEXT_HERE

The size, in samples, of the sinewave lookup table used by the `oscbank~` object. The default is 4096. Since `oscbank~` uses uninterpolated oscillators, you can choose to use a sinetable of larger size at the expense of CPU. Note: There is only one wavetable for all oscillators in a given `oscbank~` object,

## Messages

### `int inlet-specific-parameter-settings`

Performs the same function as `float` in any inlet (see `signal` and `float` messages).

### `float inlet-specific-parameter-settings`

function depends on inlet

In left inlet: Sets the frequency of the oscillator whose index is currently referenced to the current floating-point value of the signal. The default value is 0. In 2nd inlet: Sets the magnitude (amplitude) of the oscillator whose index is currently referenced. In 3rd inlet: If `framesync` is enabled using the `framesync 1` message, a value in the range 0-1.0 sets the phase of the oscillator currently being referenced. In 4th inlet: Sets the index of the oscillator currently being referenced.

### `clear`

The word `clear` sets the frequency of all oscillators to zero and zeros all amplitudes.

### `copybuf buffer-object-name offset (samples)`

In left inlet: The word `copybuf`, followed by a symbol that specifies a buffer, copies samples from the buffer into the `oscbank~` object's internal wavetable.

In left inlet: The word `copybuf`, followed by a symbol that specifies a buffer, copies samples from the buffer into the `oscbank~` object's internal wavetable. The number of samples is set using the `tabpoints` message. An optional second integer argument specifies the position in the buffer at which samples are loaded (offset).

### `framesync behavioral-flag (0 or nonzero)`

The word `framesync`, followed by a non-zero number, enables frame synchronous operation. When frame synchronous operation is enabled, a given index's values will only change or begin their interpolated ramps to the next value when the index input signal is 0 (or once per n sample frame).

The word `framesync`, followed by a non-zero number, enables frame synchronous operation. When frame synchronous operation is enabled, a given index's values will only change or begin their interpolated ramps to the next value when the index input signal is 0 (or once per n sample frame). Otherwise, a given index's values will change or begin their interpolated ramps to the next value when the index input signal is equal to that index. The default is off.

### `freqsmooth frequency-smoothing-factor (samples)`

The word `freqsmooth`, followed by an `int`, sets the number of samples across which frequency smoothing is done.

The word `freqsmooth`, followed by an `int`, sets the number of samples across which frequency smoothing is done. The default is `1` (no smoothing).

### `magsmooth amplitude-smoothing-factor (samples)`

The word `magsmooth`, followed by an `int`, sets the number of samples across which magnitude (amplitude)

The word `magsmooth`, followed by an `int`, sets the number of samples across which magnitude (amplitude) smoothing is done on a oscillator. The default is `0` (no amplitude smoothing).

### `set frequency-amplitude-pairs (floats)`

The word `set`, followed by pairs of floating-point values, sets the frequency and amplitude of an oscillator in the oscillator bank.

The word `set`, followed by pairs of floating-point values, sets the frequency and amplitude of an oscillator in the oscillator bank. A list of n pairs will set the first n oscillators in the `oscbank~` object and zero the amplitude of all others.

### `signal`

function depends on inlet

In left inlet: Sets the frequency of the oscillator whose index is currently referenced to the current floating-point value of the signal. The default value is 0. In 2nd inlet: Sets the magnitude (amplitude) of the oscillator whose index is currently referenced. In 3rd inlet: If `framesync` is enabled using the `framesync 1` message, a signal in the range 0-1.0 sets the phase of the oscillator currently being referenced. In 4th inlet: Sets the index of the oscillator currently being referenced.

### `silence`

The word `silence` zeros the amplitude of all the oscillators.

### `size number-of-oscillators`

The word `size`, followed by a number, sets the number of oscillators.

The word `size`, followed by a number, sets the number of oscillators. The default is 64. The maximum number of oscillators is set by the argument first argument to the object.

### `tabpoints lookup-table-size (samples)`

The word `tabpoints`, followed by a number, sets the number of wavetable points (samples)

The word `tabpoints`, followed by a number, sets the number of wavetable points (samples) in the `oscbank~` object's internal wavetable. The default is 4096. The number of wavetable points should be a power or two between 2 ^ and 2 ^ 16. Any other value will be rounded to the nearest power of two.

## See Also

- [ioscbank~](ioscbank~.md)
