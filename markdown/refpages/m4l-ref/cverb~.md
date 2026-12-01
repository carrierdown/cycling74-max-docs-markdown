# cverb~

**Module:** msp · **Category:** MSP Delays

> A simple monaural reverberator

`cverb~` provides monaural reverberation for an input signal.

**Tags:** TEXT_HERE

## Inlets

- **0** (signal): (signal) Input
  Audio input signal
- **1** (signal/float): (signal/float) Reverberation Time (in ms)
  Reverberation time, in milliseconds (set by a float/signal)

## Outlets

- **0** (signal): (signal) Output
  The reverberated output signal

## Arguments

### reverb-time `int`

Reverb time

Sets the reverb time in milliseconds.

## Messages

### `float reverb-time`

Set the reverberation time

In right inlet: A floating point value in the right inlet is used to set the reverberation time in milliseconds.

### `clear`

Clear reverb memory

Clears the memory of the reverb (which may produce a click in the output).

### `signal`

Function depends on inlet

In left inlet: Audio input to the reverberator. In right inlet: A signal value may be used to set the reverberation time in milliseconds.

## See Also

- [tapin~](tapin~.md)
- [tapout~](tapout~.md)
- [allpass~](allpass~.md)
