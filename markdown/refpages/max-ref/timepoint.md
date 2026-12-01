# timepoint

**Module:** max · **Category:** Timing

> Bang at a specific time

Outputs a `bang` when the clock reaches a specific time. The clock has to be moving forward in order for the bang to be output.

In addition to triggering events, timepoint objects can be used to create loops (by setting the clock back to 0 or to a specific position), trigger tempo changes, and mess with time in other fun ways.

**Tags:** Max, time, Timing

## Inlets

- **0**: Set Target Time

## Outlets

- **0**: bang When Clock Reaches Target Time

## Arguments

### time `int, float, symbol`

Initial time

Sets the initial time at which to send a bang. Time can be specified in any of the [time formats](time_value_syntax) used in Max. The bang will only be sent when the transport is running.

## Messages

### `int time`

Set time

Set the time in ticks at which to trigger a bang.

### `float time`

Set time

Set the time in ticks at which to trigger a bang.

### `list time`

Set time

A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything time`

Set time

Set the time in any of Max's time units at which to trigger a bang.

## Attributes

### time `(Time Value, get/set)`

*Target Time*

Initial time

Sets the initial time at which to send a bang. Time can be specified in any of the [time formats](time_value_syntax) used in Max. The bang will only be sent when the transport is running.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### transport `(symbol, get/set)`

*Transport*

Transport

The name of the `transport` object used for timing. The default is `internal` which is the global transport. In Max for Live, the default is the Live transport.

Default: `internal`

## See Also

- [metro](metro.md)
- [translate](translate.md)
- [transport](transport.md)
- [when](when.md)
