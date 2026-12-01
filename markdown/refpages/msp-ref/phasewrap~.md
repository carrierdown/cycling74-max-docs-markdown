# phasewrap~

**Module:** msp · **Category:** MSP FFT

> Wrap a signal between π and -π

`phasewrap~` takes any input signal and wrap it between π and -π values.

**Tags:** MSP, MSP FFT

## Inlets

- **0**: Input Signal to Phase-Wrap

## Outlets

- **0**: Phase-Wrapped Signal Out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

The signal to be wrapped

The signal to be wrapped. If the input signal value exceeds π (3.14159), the output signal value is "wrapped" to a range whose lower bound is -π (-3.14159). Thus a signal of increasing value outputs a sawtooth waveform with -π and π as lower and upper values.

## See Also

- [cartopol~](cartopol~.md)
- [pfft~](pfft~.md)
- [pong~](pong~.md)
