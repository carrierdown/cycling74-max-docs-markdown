# bitnot~

**Module:** msp · **Category:** MSP Operators

> Bitwise inversion of a floating point signal

Use the `bitnot~` object to perform a bitwise inversion on an incoming floating-point signal as either raw 32-bit data or as an integer value. All bit values of `1` are set to `0`, and vice versa.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Output

## Arguments

### operational-mode `int` *(optional)*

Processing mode for floating signal/floating-point values

Specifies whether the floating-point signal or floating-point value will be processed as a raw 32-bit floating-point value or converted to an integer value for bit inversion. The modes of operation are listed below. 0: Treat floating-point signal input as a raw 32-bit value (default). 1: Convert the floating-point signal input to an integer value.

## Messages

### `int operational-mode`

Set the operational mode setting

Sets the operational mode of the `bitnot~` object as described by the `mode` message.

### `float operational-mode (0 or 1)`

Set the operational mode setting

Sets the operational mode of the `bitnot~` object as described by the `mode` message.

### `signal`

Input signal for evaluation

The `bitnot~` object can perform bit inversion on either a floating-point signal as bits, or as an integer. Floating-point signal bit values are expressed in the following form: <1 sign bit> <8 exponent bits> <23 mantissa bits>

## Attributes

### mode `(int, get/set)`

*Mode*

Processing mode for floating signal/floating-point values

Specifies whether the floating-point signal or floating-point value will be processed as a raw 32-bit floating-point value or converted to an integer value for bit inversion. The modes of operation are listed below. 0 - Treat floating-point signal input as a raw 32-bit value (default). 1 - Convert the floating-point signal input to an integer value. Note: If you convert the floating-point signal input to an int and then convert it back, the resulting floating-point value will retain only 24 bits of integer resolution.

## See Also

- [bitshift~](bitshift~.md)
- [bitor~](bitor~.md)
- [bitxor~](bitxor~.md)
- [bitand~](bitand~.md)
