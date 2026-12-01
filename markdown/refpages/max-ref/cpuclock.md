# cpuclock

**Module:** max · **Category:** Timing

> Retrieve the CPU time

Accesses a precise value from the system timer. This allows for timing calculations with very high resolution.

While most Max timing references "logical" time derived from Max's millisecond scheduler, time values produced by the `cpuclock` object are referenced from the CPU clock and can be used to time real world events with microsecond precision.

**Tags:** Max, Timing

## Inlets

- **0**: Bang to get the current system time.

## Outlets

- **0**: Current system time.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output a time value

`bang` causes the current time to be output. The time value is calculated from when Max is launched (starting from 0.0).

### `reset`

Reset timer value

Resets the system timer value to 0.0.

## See Also

- [metro](metro.md)
- [translate](translate.md)
- [timepoint](timepoint.md)
- [transport](transport.md)
- [when](when.md)
