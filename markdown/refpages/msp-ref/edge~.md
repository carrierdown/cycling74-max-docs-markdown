# edge~

**Module:** msp · **Category:** MSP Analysis

> Detect logical signal transitions

Use the `edge~` to detect zero to non-zero (and vice versa) signal transitions and report a bang out of one of its two outlets according to which direction the transition has occurred.

The `edge~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (bang): (bang) Output on zero to non-zero transition
- **1** (bang): (bang) Output on non-zero to zero transition

## Messages

### `signal`

A signal that will change between zero and non-zero values

TEXT_HERE

## See Also

- [change~](change~.md)
- [thresh~](thresh~.md)
- [zerox~](zerox~.md)
