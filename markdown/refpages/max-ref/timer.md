# timer

**Module:** max · **Category:** Timing

> Report elapsed time between two events

`timer` starts keeping time when a `bang` is sent to the left inlet. The right outlet can report elapsed time in milliseconds or one of the Max [time format](time_value_syntax) options, with the exception of notevalues.

**Tags:** Max, time, Timing

## Inlets

- **0**: Start of Interval to be Timed
- **1**: End of Interval to be Timed

## Outlets

- **0**: Milliseconds Between bangs at Left and Right Inlets
- **1**: Formatted Value of Time Between bangs at Left and Right Inlets

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Function depends on inlet

In left inlet: Starts or restarts the `timer`. In right inlet: Sends out the time elapsed since the `timer` was started.

### `clock setclock-name`

Specify a named `setclock` object for timing

Use the `clock` message to specify a named `setclock` object for timing rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `timer` object back to using Max’s regular millisecond clock.

## Attributes

### format `(symbol, get/set)`

*Output Format*

Time format

Set the time format to use for output (defult = milliseconds). Output may also be specified in one of the Max [time format](time_value_syntax) options with the exception of notevalues.

Values:
- `ticks` — TEXT_HERE
- `ms` — TEXT_HERE
- `bars.beats.units` — TEXT_HERE
- `samples` — TEXT_HERE
- `hz` — TEXT_HERE
- `notevalues` — TEXT_HERE
- `hh:mm:ss` — TEXT_HERE

### transport `(symbol, get/set)`

*Transport Name*

Master time transport

The name of a `transport` object with which to associate. By default, the global transport is used. This is used in the output format conversion. The transport does not need to be running for the conversion.

## See Also

- [clocker](clocker.md)
- [cpuclock](cpuclock.md)
- [delay](delay.md)
- [pipe](pipe.md)
- [setclock](setclock.md)
- [transport](transport.md)
