# transport

**Module:** max · **Category:** Timing

> Control a clock

Starts and stops the passage of time for objects linked to a transport. If given a name, the transport object will control a time context of the given name, otherwise it will control Max's global 'internal' transport. The `transport` object reports time consistent with the [time formats](time_value_syntax) used in Max.

Note for Max For Live Users: Currently translating a beat time song position in Max for Live will only take the global tempo into account and might not be accurate when the Live set contains tempo changes.

**Tags:** Max, time, Timing

## Inlets

- **0**: Non-zero Starts Transport, Zero Stops
- **1**: Set Transport Position in Ticks

## Outlets

- **0**: Bars
- **1**: Beats
- **2**: Units
- **3**: Current Resolution (PPQ)
- **4**: Tempo
- **5**: Time Signature (list)
- **6**: Transport State
- **7**: Raw Ticks
- **8**: Clocksource List

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Report current state

### `int input`

Function depends on inlet

In left inlet: toggle whether or not the transport is running on or off In right inlet: set the current position of the transport in ticks

### `float input`

Function depends on inlet

In left inlet: toggle whether or not the transport is running on or off In right inlet: set the current position of the transport in ticks

### `list position`

Set the current position of the transport

Set the current position of the transport using a time unit.

### `(mouse)`

Open the GlobalTransport window

Double-clicking on the `transport` object opens the GlobalTransport window.

### `dump`

Causes a report of the current state of the transport to be sent to the Max Console.

### `getclocksources`

Report active clock sources

Causes a list of active clock sources to be sent out the right outlet.

### `timesig beats value`

Set this transport's time signature

Set the time signature for this transport using two numbers. The default is 4 4.

## Attributes

### clocksource `(symbol, get/set)`

*Clock Source*

Timing source

The current timing source for the transport. The default source is Max's internal clock but other timing sources may also be used.

### name `(symbol, get/set)`

*Name*

The name of this transport

There can be multiple named transports running simultaneously. By default, a transport will be associated with Max's global transport. If a name is provided then a new transport is created with that name and can be referenced using this attribute.

### resetbarcount `(int, get/set)`

*Reset Bar on Time Signature Change*

Advance on time signature change

Toggles whether the bar/beat/unit counter advances to the beginning of the next measure when a time signature change is received. By default, this is disabled (0).

### tempo `(float, get/set)`

*Tempo*

Transport tempo

Sets the tempo in beats-per-minute for this transport.

## See Also

- [metro](metro.md)
- [translate](translate.md)
- [timepoint](timepoint.md)
- [when](when.md)
