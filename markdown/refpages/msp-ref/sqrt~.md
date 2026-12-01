# sqrt~

**Module:** msp · **Category:** MSP Operators

> Square root of a signal

`sqrt~` will output a signal which is the square-root function of the input signal.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Square Root

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Output a signal that is the square root of the input signal

The object outputs a signal that is the square root of the input signal. A negative input has no real solution, so it causes an output of 0.

## See Also

- [curve~](curve~.md)
- [log~](log~.md)
- [pow~](pow~.md)
