# bline

**Module:** max · **Category:** Data, Timing

> Generate ramps using `bang`

Generates a linear ramp driven by incoming `bang` messages. It takes a list of breakpoint segments (and the number of events to span) and outputs a smooth ramp between values.

`bline` is similar to the Max `line` object, except that it is driven by `bang` messages sent to its left inlet. This gives the object a flexible timebase, which is useful when working with events that have a variable processing time (such as rendering matrices in Jitter). It works with integer and floating point numbers, can be stopped (with the `stop` message), and can use multi-segment lists (similar to the MSP `line~` object).

**Tags:** Max, Data, Timing

## Inlets

- **0**: bang, list, stop

## Outlets

- **0**: ramp output
- **1**: bang when bline reaches destination

## Arguments

### initial-value `number` *(optional)*

The initial value

Optional. An argument may be used to set the initial value to be stored and the output type for the object--if the first argument is an int, the `bline` object outputs integer values, and a float will set the `bline` object to output floating point values. If there is no argument, the initial value is `0` and the output type is `int`.

## Messages

### `bang`

Output a ramp step

Sends a new step in the breakpoint list out the left outlet. If the current list of ramp segments is finished, a `bang` message will be sent out the right outlet

### `int input`

Set the current value

Sets the `bline` object to the specified integer value. Any and all pending breakpoint segments are forgotten (i.e. the time is considered 0 and `bline` outputs the target value when it receives a `bang`).

### `float input`

Set the current value

Sets the `bline` object to the specified float value. Any and all pending breakpoint segments are forgotten (i.e. the time is considered 0 and `bline` outputs the target value when it receives a `bang`).

### `list segment-pairs`

Set segment values and event counts

The `bline` object sets breakpoint segment values using lists of data composed of pairs of numbers. The first number in each pair can be either an int or a float specifying a target value, followed by an integer that specifies the number of `bang` messages that will have to be received before reaching the target value--note that this differs from other Max breakpoint objects like `line`, which specify a time-to-target value in milliseconds.

### `set input`

Set the current value

Sets the `bline` object to the specified value. Any and all pending breakpoint segments are forgotten (i.e. the time is considered 0 and `bline` outputs the target value when it receives a `bang`).

### `stop`

Stop output generation

Stops `bline` from sending out numbers, until a new list of ramp segments is received.

## See Also

- [funbuff](funbuff.md)
- [line](line.md)
- [uzi](uzi.md)
