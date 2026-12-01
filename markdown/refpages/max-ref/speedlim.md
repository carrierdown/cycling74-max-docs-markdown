# speedlim

**Module:** max · **Category:** Timing

> Limit the speed of message throughput

Limit the throughput speed of incoming messages to a fixed time limit. The time can be specified in milliseconds or using a tempo-relative interval.

`speedlim` takes one optional argument which is a speedlimiting time. This object uses the Max [time format](time_value_syntax) syntax, and the interval that the `speedlim` object uses can be either fixed or tempo-relative. Its output can be also be quantized using tempo-relative syntax. The left inlet takes any message and outputs it according to the argument value. The right inlet takes `int` to change the speedlimiting time.

**Tags:** Max, time, Timing

## Inlets

- **0**: Incoming Continuous Value
- **1**: Sets Output Interval to Send Input

## Outlets

- **0**: Speed-limited Output of Incoming Values

## Arguments

### delta-time `int, float, symbol` *(optional)*

Minimum time between outputs

Sets an initial minimum time between outputs. Time can be specified in any of the [time formats](time_value_syntax) used in Max. If there is no argument, the minimum time is 0 milliseconds.

## Messages

### `bang`

Pass the message after a time limit

Performs the same function as an `anything` message applied to the passing of `bang` messages.

### `int input`

Pass the message after a time limit

In left inlet: Performs the same function as an `anything` message applied to the passing of integers. In right inlet: The number is stored as the minimum amount of time, in milliseconds, between successive outputs.

### `float input`

Pass the message after a time limit

Performs the same function as an `anything` message applied to the passing of floats..

### `list input`

Pass the message after a time limit

In left inlet: Performs the same function as an `anything` message applied to the passing of lists. In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything input`

Pass the message after a time limit

In left inlet: The message is passed out the outlet, provided that a certain minimum time has elapsed since the previous output. Otherwise, the message is held until that amount of time has passed (or until it is overwritten by another incoming message).

## Attributes

### defer `(float, get/set)`

*Defer*

Low-priority queueing

Turn this on to send output in the low-priority queue.

Default: `0.`

### quantize `(Time Value, get/set)`

*Quantization*

Quantize to time boundary

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### threshold `(Time Value, get/set)`

*Time Threshold*

Time threshold

Time threshold under which only one message may pass. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### usurp `(int, get/set)`

*Usurp Mode*

Usurp Mode

When `usurp` is enabled and multiple messages are received that could be output, the most recently received message replaces any currently pending message. When `usurp` is disabled, all messages received will be sent out.

Default: `1`

## See Also

- [delay](delay.md)
- [mousefilter](mousefilter.md)
- [thresh](thresh.md)
- [timer](timer.md)
- [transport](transport.md)
