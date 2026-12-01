# trunc~

**Module:** msp · **Category:** MSP Modifiers

> Truncate fractional signal values

`trunc~` converts signals with values such as 1.75 to 1.0. Negative values are modified so that -1.75 becomes -1.0. This object is very simple but computationally expensive.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Integer Part of Input

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Signal to be truncated

A signal whose values will be truncated. The `trunc~` object converts signals with fractional values to the nearest lower integer value (e.g., a value of 1.75 is truncated to 1.0, and -1.75 is truncated to -1.0). This object is simple but computationally expensive.

## See Also

- [clip~](clip~.md)
- [round~](round~.md)
