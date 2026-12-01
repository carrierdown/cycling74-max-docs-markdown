# change~

**Module:** msp · **Category:** MSP Analysis

> Report signal direction

Use the `change` object to monitor increase, decrease, or no change in a signal value.

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) 0. if Unchanged; -1. (decreasing) or 1. (increasing) if Changed.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `float input`

Set a stored signal value

You can set the value stored with a `float`.

### `signal`

Signal to be evaluated

Any signal to be watched for changed and unchanged values.

## See Also

- [edge~](edge~.md)
- [thresh~](thresh~.md)
- [zerox~](zerox~.md)
