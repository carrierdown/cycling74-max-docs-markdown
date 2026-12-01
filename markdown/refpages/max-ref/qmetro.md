# qmetro

**Module:** max · **Category:** Timing

> Queue-based metronome

Outputs `bang` messages at a set interval. Similar to `metro`, `qmetro` will drop output if the processing queue is overloaded.

The `qmetro` object is similar to a combination of the `metro` object and the Jitter `jit.qball` object. In Jitter, most execution take places in the low priority queue to prevent drawing to the screen at interrupt. Most objects also support automatic "dropframing" in order to keep up with realtime if the requested operation cannot be calculated in realtime. Certain things like OpenGL drawing commands are not suitable for this kind of "dropframing" and instead, the metronome driving such events must be "dropframed" using the jit.qball object in order to ensure that they will not backlog the queue. The `qmetro` object is a single object replacement for this functionality. This object uses the Max [time format](time_value_syntax) syntax, so the interval that the `qmetro` object uses can be either fixed or tempo-relative. Its output can be quantized using tempo-relative syntax, and if the *autostarttime* attribute is set, the object can start at a tempo-relative point.

**Tags:** Timing

## Inlets

- **0**: Start/Stop Metronome
- **1**: Set Metronome Time Interval

## Outlets

- **0**: Output Ticks of Metronome

## Arguments

### interval `number` *(optional)*

Output interval

The optional first argument sets an initial value for the time interval at which `metro` sends its output. This time interval can be either a number which specifies time in milliseconds (e.g. metro 100) or [notevalue](time_value_syntax) (e.g. metro 4n). Note: While the `metro` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `interval` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues (e.g. `metro @interval 11025 samples`). If there is no argument, the initial time interval is 5 milliseconds.

## Messages

### `bang`

Start the clock

In left inlet: starts the `qmetro` object.

### `int input`

Function depends on inlet

In left inlet: Any number other than 0 starts the `qmetro` object. At regular intervals, `qmetro` sends a `bang` out the outlet. `0` stops `qmetro`. In right inlet: The number is the time interval, in milliseconds, at which `qmetro` sends out a `bang`. A new number in the right inlet does not take effect until the next output is sent.

### `float input`

Function depends on inlet

Performs the same function as `int`.

### `list input`

ITM time list

In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything interval`

ITM time list

Same as `list`.

### `clock clockname`

Set timing source

The word `clock`, followed by the name of an existing `setclock` object, sets the `qmetro` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `qmetro` object back to using Max’s regular millisecond clock.

### `reset`

Reset the internal counter

The word `reset` will reset the object's counter used in 'clocker'-mode.

### `stop`

Stop the clock

In left inlet: Stops `qmetro`.

## Attributes

### active `(int, get/set)`

*Active*

Active

Turns the `qmetro` object on and off.

Default: `0`

### autostart `(int, get/set)`

*Autostart*

Autostart

If turned on (non-zero) the `qmetro` object will begin running automatically at the time specified with the autostarttime attribute.

Default: `0`

### autostarttime `(Time Value, get/set)`

*Autostart Time*

Autostart Time

If the autostart attribute is enabled (non-zero) the `qmetro` object will begin running automatically at the time specified with the this attribute. The autostart operates as a `timepoint` object that is internal to the `qmetro` object.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### defer `(float, get/set)`

*Defer*

Defer

Turn this on to send output in the low-priority queue.

Default: `0.`

### interval `(Time Value, get/set)`

*Interval*

Interval

Sets the The time interval at which the `qmetro` object sends out a `bang`. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

Default: `5 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### quantize `(Time Value, get/set)`

*Quantization*

Quantization

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### transport `(symbol, get/set)`

*Transport*

Transport

This attribute names a time transport. If the time is specified using a 'relative' unit (for example: ticks, bars.beats.units, or notevalues), then the named transport is used to determine delay times based on tempo, time-signature, and other related information. The default value is the global 'internal' transport.

Default: `internal`

## See Also

- [clocker](clocker.md)
- [counter](counter.md)
- [cpuclock](cpuclock.md)
- [delay](delay.md)
- [setclock](setclock.md)
- [tempo](tempo.md)
- [transport](transport.md)
- [uzi](uzi.md)
