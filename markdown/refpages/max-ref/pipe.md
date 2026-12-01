# pipe

**Module:** max · **Category:** Timing

> Delay numbers, lists or symbols

Delays numbers, lists of numbers or symbols. `pipe` uses the Max [time format](time_value_syntax) syntax, so the delay interval can be either fixed or tempo-relative.

**Tags:** Max, Timing

## Inlets

- **0**: Anything to be Delayed
  Number to be delayed.
- **1**: Set Delay Time
  Time can be specified in any of the [time formats](time_value_syntax) used in Max.

## Outlets

- **0**: Delayed Output
  Delayed output.

## Arguments

### initialization `list` *(optional)*

Initialize values, inlet/outlet count, and delay time

The number of arguments to the `pipe` object depends on the number of items in a list you wish to delay, but the final argument is always used to set the initial value for the delay time. If no argument is specified, the initial value is 0 and the delay time is 0 ms. If there is one argument, this sets the delay time. If there are two arguments, the first argument sets an initial value to be stored in `pipe`, and the second argument sets the delay time. If more than two arguments are present, `pipe` creates additional inlets and outlets for delaying additional numbers. The `pipe` object allows you to specify time intervals using either a number which specifies time in milliseconds (e.g. pipe 200) or a [notevalue](time_value_syntax) (e.g. pipe 2n). Note: While the `pipe` object lets you specify time in any of Max's standard [time formats](time_value_syntax), the `delaytime` attribute argument should be used when specifying time in any other time unit besides milliseconds or notevalues (e.g. `pipe`@ `delaytime` 11025 samples). If notevalue, ticks, or bars.beats.units are specified for the delay interval, the object will not operate unless the transport is running.

## Messages

### `bang`

Triggers delay and outputs stored numbers

Re-triggers the numbers currently stored in the `pipe` to be output again after the specified time (in addition to any numbers already being delayed).

### `int delay`

Function depends on inlet

In left inlet: Sets value and triggers delay In middle inlets: Sets value without triggering delay In right inlet: Sets the delay time

### `float delay`

Function depends on inlet

Float is converted to `int` unless the inlet was initialized with a `float` argument. In left inlet: Sets value and triggers delay In middle inlets: Sets value without triggering delay In right inlet: Sets the delay time

### `list`

Function depends on inlet

In left inlet: For each element in the list, a value will be set for the corresponding input and trigger a delay. In middle inlets: When a list is sent to one of the middle inlets of `pipe`, the first element in the list sets the corresponding input. Subsequent elements set the subsequent inputs. These values are stored until a bang is sent to the first inlet of `pipe`. In right inlet: Specify time in one of the Max [time formats](time_value_syntax).

### `anything`

See the `list` listing

TEXT_HERE

### `clear`

Halts all output

### `flush`

Output and clear all held values

Immediately sends out all values currently being delayed by `pipe`, and clears the `pipe` object's memory. Values are sent out each outlet in reverse order from that in which they were received in the corresponding inlet.

### `stop`

Halts all output

## Attributes

### clock `(symbol, get/set)`

*Setclock Name*

Timing source

Use the `clock` attribute to specify a named `setclock` object for timing rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `pipe` object back to using Max’s regular millisecond clock.

### delaytime `(Time Value, get/set)`

*Delay Time*

Delay time

Sets the delay time for this object using any of Max's [time formats](time_value_syntax).

Default: `0 ms` · Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### quantize `(Time Value, get/set)`

*Quantization*

Quantize output

Quantizes the output of `pipe` to a specified time-boundary. This is achieved by making internal adjustments to the times used for sending output. The quantization can be specified in the following [time formats](time_value_syntax): bars.beats.units, ticks or note values. Fixed time units (for example: ms, seconds, hz, samples, etc.) will have no effect.

Default: `0 ticks` · Units: ticks bars.beats.units notevalues

## See Also

- [delay](delay.md)
