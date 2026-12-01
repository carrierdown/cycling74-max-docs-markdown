# mc.line

**Module:** max · **Category:** Data, Timing, Multichannel

> Generate timed ramp (multichannel)

Generate ramps and line segments from one value to another within a specified amount of time.

**Tags:** Max, Data, Timing

## Inlets

- **0**: Destination Value of Ramp
- **1**: Total Ramp Time in Milliseconds
- **2**: Time Grain in Milliseconds

## Outlets

- **0**: Ramp Output
- **1**: Signals End of Ramp

## Arguments

### initial `number` *(optional)*

Initial value and type

Sets the initial value to be stored in `line` and the output type for the object (floating-point or integer). If there is no argument, the initial value is `0` and the output type is `int`.

### grain `number` *(optional)*

Output granularity

Sets an initial value for the grain: the time interval at which numbers are sent out. If the grain is not specified, `line` outputs a number every 20 milliseconds. The minimum grain allowed is 1 millisecond; any number less than 1 will be set to `20`.

## Messages

### `int input`

Function depends on inlet

In left inlet: The number is the target value, to be arrived at in the time specified by the number in the middle inlet. If no time has been specified since the last target value, the time is considered 0 and `line` immediately outputs the target value. Note: the output type for the `line` object is set by using the first argument to the object (see Arguments). In middle inlet: The number is the time, in milliseconds, in which to arrive at the target value. In right inlet: The number is the interval (in milliseconds) at which intermediary numbers are regularly sent out.

### `float input`

Function depends on inlet

Performs the same function as `int` but with floats only if the object-argument is a float.

### `list input`

Set target value and time

Use various list combinations to reach a target value. In one list combination, the first number specifies a starting value, followed by a comma and a number pair. The first number in the pair specifies the target value. The second number of the pair specifies the total amount of time (in milliseconds) in which `line` should reach the target value. In that amount of time, numbers are output regularly in a line from the currently stored value to the target value. An example of this type of list is `0, 1 1000 0 1000`. In this example, line would go from the starting value of 0 to 1 in one second, then back down to 0 in one second. Once the first ramp has reached its target value, the next one starts. A subsequent `list`, `float`, or `int` in the left inlet clears all ramps yet to be generated. In another combination, the first number specifies a target value, not followed a comma, and the second number specifies a total amount of time (in milliseconds) in which `line` should reach the target value. The third number, which is optional, sets the grain. Grain will affect the time interval at which numbers are sent out. Once grains are set in a list, they will override the default until manually reset. An example of this type of list is `1 1000 100`. In this example, line would go from the current value to 1 in a second, outputting a value every 100 milliseconds. If the list has an even number of elements greater than three, each pair of elements is considered a destination-ramptime pair in a breakpoint function. If the list has an odd number of elements greater than three, the last element will be ignored.

### `clock setclock object name`

Select a clock for timing

The word `clock`, followed by the name of an existing `setclock` object, sets the `line` object to be controlled by that `setclock` object rather than by Max’s internal millisecond clock. The word `clock` by itself sets the `line` object back to using Max’s regular millisecond clock.

### `pause`

Pause ramp

In left inlet: Pauses the internal ramp but does not change the target value nor clear pending target-time pairs. `line` will continue outputting whatever value was its current value when the `pause` message was received, until either it receives a `resume` message or until a new ramp is input.

### `resume`

Resume ramp

In left inlet: Resumes the internal ramp and subsequent pending target-time pairs if the `line` object was paused as a result of the `pause` message.

### `set input`

Set a new starting value

In left inlet: The word `set`, followed by a number, makes that number the new starting value from which to proceed to the next received target value. The `set` message also stops `line` if it is in the process of sending out numbers.

### `stop`

Stop generating output

In left inlet: Stops `line` from sending out numbers, until a new target value is received.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### compatmode `(int, get/set)`

*Compatibility Mode*

Compatibility Mode

Provides compatibility when importing patches created with versions 7.x and earlier of Max. Set `compatmode` to 1 to use legacy behavior.

Default: `0`

### floatoutput `(int, get/set)`

*Floating-Point Output*

Floating-Point Output

Sets the floating-point output mode for the `line` object. The default is 2 (auto).

Default: `2`

Values:
- `Off` — Floating-Point Output off
- `On` — Floating-Point Output on
- `Auto` — Floating-Point Output Auto

### grain `(float, get/set)`

*Time Grain (ms)*

Time Grain (ms)

Sets the grain value: the time interval at which numbers are sent out. The default is 20 milliseconds. The minimum grain allowed is 1 millisecond.

Default: `20.`

### maxpoints `(int, get/set)`

*Maximum Line Points*

Maximum Line Points

Sets the maximum number of user defined points. The default is 129. To allow a greater number of points, use the `maxpoints` attribute.

Default: `129`

## See Also

- [bline](bline.md)
- [funbuff](funbuff.md)
- [line~](line~.md)
- [setclock](setclock.md)
- [uzi](uzi.md)
