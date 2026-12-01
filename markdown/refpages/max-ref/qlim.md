# qlim

**Module:** max · **Category:** Timing

> Queue-based message limiter

Slows down throughput of messages. Limiting is based on a minimum amount of time between passed message.

The `qlim` object is similar to a combination of the `speedlim` and the Jitter `jit.qball` object. In Jitter, most execution take places in the low priority queue to prevent drawing to the screen at interrupt. The `speedlim` object unfortunately places messages back in the scheduler for execution, and thus may result in a crash when used to temporally downsample streams of Jitter matrices if Overdrive is turned on. The `qlim` object is an interrupt safe replacement for this and other tasks.

**Tags:** Timing

## Inlets

- **0**: Incoming Continuous Value
- **1**: Sets Output Interval to Send Input

## Outlets

- **0**: Speed-limited Output of Incoming Values

## Arguments

### minimum `int`

Minimum pass time

The minimum amount of time between successive outputs. Time can be specified in any of the time formats used in Max. If there is no argument, the minimum time is 0 milliseconds.

## Messages

### `bang`

Pass input if minimum time was met

Performs the same function as an `anything` message applied to the passing of `bang` messages.

### `int number`

Function depends on inlet

In left inlet: Equivalent to `anything`. In right inlet: The number is stored as the minimum amount of time, in milliseconds, between successive outputs.

### `float number`

Pass input if minimum time was met

In left inlet: Equivalent to `anything`.

### `list list items`

Pass input if minimum time was met

In left inlet: Equivalent to `anything`.

### `anything anything`

Pass input if minimum time was met

In left inlet: Any number, bang, or message is passed out the outlet, provided that a certain minimum time has elapsed since the previous output. Otherwise, the message is held until that amount of time has passed (or until it is overwritten by another incoming message).

## Attributes

### defer `(float, get/set)`

*Defer*

Defer flag

Turn this on to send output in the low-priority queue.

Default: `0.`

### quantize `(Time Value, get/set)`

*Quantization*

Quantization value

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### threshold `(Time Value, get/set)`

*Time Threshold*

Time Threshold

Sets the time threshold. The threshold can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### usurp `(int, get/set)`

*Usurp Mode*

Usurp Mode

When `usurp` is enabled and multiple messages are received that could be output, the most recently received message replaces any currently queued message. When `usurp` is disabled, all messages received will be sent out. The difference is subtle and it is typically appropriate to leave `usurp` enabled for most situations.

Default: `1`

## See Also

- [speedlim](speedlim.md)
