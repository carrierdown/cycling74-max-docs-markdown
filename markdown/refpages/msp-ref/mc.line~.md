# mc.line~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Linear signal ramp generator (multichannel)

Use the `line~` object to generate a signal ramp or envelope. It uses the Max [time format](time_value_syntax) syntax; envelope times can be either single valued fixed or tempo-relative.

The `line~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Functions

## Inlets

- **0**: Destination Value
- **1**: Ramp Time

## Outlets

- **0** (signal): Output Ramp
- **1** (signal): bang When Line Reaches Destination

## Arguments

### initial-value `float or int` *(optional)*

Initial value

Sets an initial value for the signal output. The default value is `0`.

## Messages

### `int target-value/delta-time`

Function depends on inlet

In left inlet: The number is the target value, to be arrived at in the time specified by the number in the right inlet. If no time has been specified since the last target value, the time is considered to be 0 and the output signal jumps immediately to the target value. In right inlet: The number is the time, in milliseconds, in which the output signal will arrive at the target value.

### `float target-value/delta-time`

Function depends on inlet

In left inlet: The number is the target value, to be arrived at in the time specified by the number in the right inlet. If no time has been specified since the last target value, the time is considered to be 0 and the output signal jumps immediately to the target value. In right inlet: The number is the time, in milliseconds, in which the output signal will arrive at the target value.

### `list target-value delta-time`

Function depends on inlet

In left inlet: The first number specifies a target value and the second number specifies a total amount of time (in milliseconds) in which `line~` should reach the target value. In the specified amount of time, `line~` generates a ramp signal from its current value to the target value. `line~` accepts up to 128 target-time pairs in a list, to generate compound ramps. (An example would be `0 1000 1 1000`, which would go from the current value to 0 in a second, then to 1 in a second.) Once one of the ramps has reached its target value, the next one starts. A subsequent `list`, `float`, or `int` in the left inlet clears all ramps yet to be generated. A list consisting of a number, followed by a comma and up to 128 target-time pairs, will set an initial value for the ramp. An example would be `0, 1 1000` which would set an initial value of 0, a new value of 1, and a target time of 1000 ms. In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything target-value delta-time`

Function depends on inlet

In left inlet: The first number specifies a target value and the second number specifies a total amount of time (in milliseconds) in which `line~` should reach the target value. In the specified amount of time, `line~` generates a ramp signal from its current value to the target value. `line~` accepts up to 128 target-time pairs in a list, to generate compound ramps. (An example would be `0 1000 1 1000`, which would go from the current value to 0 in a second, then to 1 in a second.) Once one of the ramps has reached its target value, the next one starts. A subsequent `list`, `float`, or `int` in the left inlet clears all ramps yet to be generated. A list consisting of a number, followed by a comma and up to 128 target-time pairs, will set an initial value for the ramp. An example would be `0, 1 1000` which would set an initial value of 0, a new value of 1, and a target time of 1000 ms. In right inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `pause`

Pause the internal ramp at its present location

In left inlet: Pauses the internal ramp but does not change the target value nor clear pending target-time pairs. `line~` will continue outputting whatever value was its current value when the `pause` message was received, until either it receives a `resume` message or until a new ramp is input.

### `resume`

Resume the current ramp

In left inlet: Resumes the internal ramp and subsequent pending target-time pairs if the `line~` object was paused as a result of the `pause` message.

### `stop`

Stop the internal ramp and clear pending target-time pairs

In left inlet: Stops the internal ramp and clears pending target-time pairs. `line~` will continue outputting whatever value was its current value when the `stop` message was received, resetting its target value to that value.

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

### activeout `(int, get/set)`

*Active Signal Output*

Active Signal Output

When `activeout` is 1, `line~` has a second signal outlet that outputs 1 when the ramp is active and 0 when it is not active. This signal can be connected to polyphonic voice allocator objects such as `thispoly~` or `mc.noteallocator~` to maintain a busy state while the line is active. `activeout` can only be set as a typed-in argument to `line~`.

Default: `0`

### maxpoints `(int, get/set)`

*Maximum Line Points*

Maximum Line Points

Specify the maximum number of user defined points allowed in the line. The default is 129 points. `maxpoints` can only be set as a typed-in argument to `line~`.

## See Also

- [adsr~](adsr~.md)
- [click~](click~.md)
- [curve~](curve~.md)
- [line](line.md)
- [transport](transport.md)
- [zigzag~](zigzag~.md)
