# clocker

**Module:** max · **Category:** Timing

> Report elapsed time, at regular intervals

The `clocker` object is a metronome that reports the time elapsed since it was started. This object uses the Max [time format](time_value_syntax) syntax, so the interval that the `clocker` object uses can be either fixed or tempo-relative. Its output can be quantized using tempo-relative syntax, and if the *autostarttime* attribute is set, the object can also start at a tempo-relative point.

**Tags:** Timing

## Inlets

- **0**: Start/Stop Metronome
- **1**: Set Metronome Time Interval

## Outlets

- **0**: Output Ticks of Metronome

## Arguments

### time-interval `int, float, symbol`

The first argument sets an initial value for the time interval at which `clocker` sends out its output. This time interval can be either a number which specifies time in milliseconds (e.g. clocker 200) or a [notevalue](time_value_syntax) (e.g. clocker 4nd). Note: While the `clocker` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `Interval` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues. If there is no argument, the initial time interval is set to 5 milliseconds. If notevalue, ticks, or bars.beats.units are specified for the delay interval, the `clocker` object will not operate unless the transport is running.

## Messages

### `bang`

In left inlet: Starts the `clocker` object.

In left inlet: Starts the `clocker` object. If the `clocker` object is not running, a `bang` message will start the count. If the `clocker` object is running, a `bang` message will reset the count.

### `int non-zero-to-start`

Start/stop.

In left inlet: Any non-zero number starts the `clocker` object. The time elapsed since `clocker` was started is sent out the outlet at regular intervals. 0 stops the `clocker` object.

### `float non-zero-to-start`

Start/stop.

Same as `int`.

### `list input`

ITM-time-list

In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything interval`

Same as `list`.

### `clock setclock object name`

The word `clock`, followed by the name of an existing `setclock` object, sets the `clocker` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock.

The word `clock`, followed by the name of an existing `setclock` object, sets the `clocker` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `clocker` object back to using Max’s regular millisecond clock.

### `reset`

In left inlet: Resets the elapsed time to 0 without stopping or restarting the clock; `clocker` continues to report the new elapsed time at the same regular interval.

In left inlet: Resets the elapsed time to 0 without stopping or restarting the clock; `clocker` continues to report the new elapsed time at the same regular interval. This message is meaningless when the `clocker` is not running, since it always resets to 0 anyway when stopped.

### `stop`

In left inlet: Stops the `clocker` object.

## Attributes

### active `(int, get/set)`

*Active*

Active

Turns the `clocker` object on and off.

Default: `0`

### autostart `(int, get/set)`

*Autostart*

Autostart

If turned on (non-zero) the `clocker` object will begin running automatically at the time specified with the autostarttime attribute.

Default: `0`

### autostarttime `(Time Value, get/set)`

*Autostart Time*

Autostart Time

If the autostart attribute is enabled (non-zero) the `clocker` object will begin running automatically at the time specified with the this attribute. The autostart operates as a `timepoint` object that is internal to the `clocker` object.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### defer `(float, get/set)`

*Defer*

Defer

Turn this on to send output in the low-priority queue.

Default: `0.`

### interval `(Time Value, get/set)`

*Interval*

Interval

Sets the The time interval at which the `clocker` object sends out a `bang`. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

Default: `5 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### quantize `(Time Value, get/set)`

*Quantization*

Quantization

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### transport `(symbol, get/set)`

*Transport*

Transport

This attribute names a transport. If the time is specified using a 'relative' unit (for example: ticks, bars.beats.units, or notevalues), then the named transport is used to determine delay times based on tempo, time-signature, and other related information.

Default: `internal`

## See Also

- [counter](counter.md)
- [cpuclock](cpuclock.md)
- [delay](delay.md)
- [setclock](setclock.md)
- [tempo](tempo.md)
- [transport](transport.md)
- [uzi](uzi.md)
