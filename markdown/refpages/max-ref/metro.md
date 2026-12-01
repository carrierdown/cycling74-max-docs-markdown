# metro

**Module:** max · **Category:** Timing

> Output a bang message at regular intervals

Acts as a metronome which outputs `bang` s at a regular, specified interval. This object uses the Max [time format](time_value_syntax) syntax, so the interval that the `metro` object uses can be either fixed or tempo-relative.

The object's output can be quantized using tempo-relative syntax, and if the *autostarttime* attribute is set, the object can also start at a tempo-relative point.

**Tags:** Max, time, Timing

## Inlets

- **0**: Start/Stop Metronome
- **1**: Set Metronome Time Interval
  Sets the delay time for the object. Delay time can be specified in any of the [time formats](time_value_syntax) used in Max.

## Outlets

- **0**: Output Ticks of Metronome

## Arguments

### interval `number` *(optional)*

Output interval

The optional first argument sets an initial value for the time interval at which `metro` sends its output. This time interval can be either a number which specifies time in milliseconds (e.g. metro 100) or [notevalue](time_value_syntax) (e.g. metro 4n). Note: While the `metro` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `interval` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues (e.g. `metro @interval 11025 samples`). If there is no argument, the initial time interval is 5 milliseconds.

## Messages

### `bang`

Start the clock

In left inlet: starts the `metro` object.

### `int input`

Turn metro on/off or set the time interval

In left inlet: Any number other than 0 starts the `metro` object. At regular intervals, `metro` sends a `bang` out the outlet. `0` stops `metro`. In right inlet: The number is the time interval, in milliseconds, at which `metro` sends out a `bang`. A new number in the right inlet does not take effect until the next output is sent.

### `float input`

Set the time interval

Performs the same function as `int`.

### `list input`

ITM-time-list

In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything interval`

ITM-time-list

Same as `list`.

### `clock name`

Select a clock source

The word `clock`, followed by the name of an existing `setclock` object, sets the `metro` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `metro` object back to using Max’s regular millisecond clock.

### `stop`

Stop the clock

In left inlet: Stops `metro`.

## Attributes

### active `(int, get/set)`

*Active*

Activation flag

Turns the metro on and off.

Default: `0`

### autostart `(int, get/set)`

*Autostart*

Automatic activation

If turned on (non-zero) the metro will begin running automatically at the time specified with the autostarttime attribute.

Default: `0`

### autostarttime `(Time Value, get/set)`

*Autostart Time*

Autostart time

If the autostart attribute is enabled (non-zero) the metro will begin running automatically at the time specified with the this attribute. The autostart operates as a `timepoint` object that is internal to metro.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### defer `(float, get/set)`

*Defer*

Deferral flag

Turn this on to send output in the low-priority queue.

Default: `0.`

### interval `(Time Value, get/set)`

*Interval*

Output time interval

Sets the The time interval at which `metro` sends out a `bang`. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

Default: `5 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### quantize `(Time Value, get/set)`

*Quantization*

Time quantization

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values. If the applicable time is a 'fixed' unit (for example: ms, seconds, hz, samples, etc.) then this attribute will have no effect.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### transport `(symbol, get/set)`

*Transport*

Transport

The name of the `transport` object used to determine the `metro` interval when using tempo-relative time units. The default is `internal` which is the global transport. In Max for Live, the default is the Live transport.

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
