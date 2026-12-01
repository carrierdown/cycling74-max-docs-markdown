# bitsafe~

**Module:** msp · **Category:** MSP Operators

> Replace NaN and infinite signal values with 0

Use the `bitsafe~` object to detect NaN (not a number) and +/- infinity values in an incoming signal and replace those occurences with zero. This is useful in conjunction with the bitwise operators, or any other situation where these values are possible.

**Tags:** MSP

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Input signal to evaluate

Input signals to `bitsafe~` will have infinite and NaN values replaced with 0 in the output signal.

## See Also

- [bitshift~](bitshift~.md)
- [bitor~](bitor~.md)
- [bitxor~](bitxor~.md)
- [bitnot~](bitnot~.md)
- [bitand~](bitand~.md)
