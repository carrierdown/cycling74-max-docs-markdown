# delay

**Module:** max · **Category:** Timing

> Delay a bang

Holds a bang for a specified amount of time before sending it to the next object. This object uses the Max [time format](time_value_syntax) syntax, so the delay time (which is normally specified in milliseconds) can also be set to other fixed or tempo-relative values.

**Tags:** Max, Timing

## Inlets

- **0**: bang Gets Delayed, stop Cancels
- **1**: Set Delay Time in Milliseconds

## Outlets

- **0**: Delayed bang

## Arguments

### time `any`

Initial delay time

Sets an initial amount of time to delay a `bang` received in the left inlet. This time interval can be either a number which specifies time in milliseconds (e.g. delay 200) or a [notevalue](time_value_syntax) (e.g. delay 4nd). Note: While the `delay` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `delaytime` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues (e.g. `delay @delaytime 11025 samples`). If there is no argument, the initial time interval is 5 milliseconds. If notevalue, ticks, or bars.beats.units are specified for the delay interval, the object will not operate unless the transport is running.

## Messages

### `bang`

Delay, then output

In left inlet: A `bang` is delayed a certain number of milliseconds before being sent out the outlet.

### `int time`

Set delay time

In right inlet: The number is stored as the number of milliseconds to delay a `bang` received in the left inlet. A number received in the right inlet changes the delay time of the next `bang` received -- it does not modify the time of a `bang` currently being delayed. In left inlet: The number is stored as the number of milliseconds to delay a `bang` received in the left inlet. It then automatically sends a bang message to itself to start the delay.

### `float time`

Set delay time

In right inlet: The number is stored as the number of milliseconds to delay a `bang` received in the left inlet. A number received in the right inlet changes the delay time of the next `bang` received -- it does not modify the time of a `bang` currently being delayed. In left inlet: The number is stored as the number of milliseconds to delay a `bang` received in the left inlet. It then automatically sends a bang message to itself to start the delay.

### `list input`

Set time with ITM value

In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything time`

Set time with ITM value

Same as `list`.

### `clock setclock-object-name`

Choose a clock source

The word `clock`, followed by the name of an existing `setclock` object, sets the `delay` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `delay` object back to using Max’s regular millisecond clock.

### `stop`

Stop any pending output

In left inlet: Stops `delay` from outputting the `bang` it is currently delaying.

## Attributes

### delaytime `(Time Value, get/set)`

*Delay Time*

Delay time.

Sets the delay time for the object. Delay time can be specified in any of the [time formats](time_value_syntax) used in Max.

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### quantize `(Time Value, get/set)`

*Quantization*

Time boundary quantization

Send output only on the specified time-boundary if appropriate. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values. If the applicable time is a 'fixed' unit (for example: ms, seconds, hz, samples, etc.) then this attribute will have no effect.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

### transport `(symbol, get/set)`

*Transport*

Transport

The name of the `transport` object used to determine the delay time when using tempo-relative time units. The default is `internal` which is the global transport. In Max for Live, the default is the Live transport.

Default: `internal`

## See Also

- [deferlow](deferlow.md)
- [pipe](pipe.md)
- [setclock](setclock.md)
- [transport](transport.md)
