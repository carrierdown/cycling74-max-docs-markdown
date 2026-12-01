# mc.curve~

**Module:** msp · **Category:** MSP Functions, Multichannel

> Exponential ramp generator (multichannel)

Use the `curve~` object to produce a signal that goes from an initial to target value over a specified time. It is similar to the `line~` object, it produces non-linear ramps using a piecewise approximation of an exponential function.

This object uses the Max [time formats](time_value_syntax) syntax; envelope times can be either single valued fixed or tempo-relative. The `curve~` object produces non-linear ramps using a piecewise approximation of an exponential function. You specify the parameter to this exponential function in the curve~ object's right inlet. Values from 0 to 1 produce an "exponential" curve when increasing in value and values from -1 to 0 produce a "logarithmic" curve. The closer to 0 the curve parameter is, the closer the curve is to a straight line, and the farther away the parameter is from 0, the steeper the curve. `curve~` can also accept a list of up to two or three arguments (the previous curve parameter is used if there are two arguments), or a list with two or more value, time, parameter triples. The `curve~` is limited to 42 such triples in a single list. The object's approximation of the exponential becomes better when the vector size is smaller, but the object also becomes more computationally expensive. The `curve~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Functions

## Inlets

- **0**: Destination Value
- **1**: Ramp Time
- **2**: Curve Parameter (-1.0 to 1.0)

## Outlets

- **0** (signal): Output Ramp
- **1** (signal): bang When Curve Reaches Destination

## Arguments

### initial-value `number` *(optional)*

Initial value

The first argument sets an initial value for the signal output. The default value for the parameter is 0.

### curve-parameter `number` *(optional)*

Curve parameter

The second argument sets the initial curve parameter. The default value for the curve parameter is 0.

## Messages

### `int target-value`

Set the target value to be arrived at

In left inlet: The number is the target value, to be arrived at in the time specified by the number in the middle inlet. If no time has been specified since the last target value, the time is considered to be 0 and the output signal jumps immediately to the target value (ints are converted to floats).

### `float target-value`

Set the target value to be arrived at

In left inlet: The number is the target value, to be arrived at in the time specified by the number in the middle inlet. If no time has been specified since the last target value, the time is considered to be 0 and the output signal jumps immediately to the target value.

### `list target-value ramp-time curve-parameter`

Set the target value, ramp time, and curve parameter

In left inlet: The first number specifies a target value; the second number specifies an amount of time, in milliseconds, to arrive at that value; and the optional third number specifies a curve parameter, for which values from 0 to 1 produce an exponential curve and values from -1 to 0 produce a logarithmic curve. The closer to 0 the curve parameter is, the more the curve resembles a straight line, and the farther away the parameter is from 0, the more the curve resembles a step. In the specified amount of time, `curve~` generates an exponential ramp signal from the currently stored value to the target value. In middle inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `anything target-value ramp-time curve-parameter`

Set the target value, ramp time, and curve parameter

In left inlet: The first number specifies a target value; the second number specifies an amount of time, in milliseconds, to arrive at that value; and the optional third number specifies a curve parameter, for which values from 0 to 1 produce an exponential curve and values from -1 to 0 produce a logarithmic curve. The closer to 0 the curve parameter is, the more the curve resembles a straight line, and the farther away the parameter is from 0, the more the curve resembles a step. In the specified amount of time, `curve~` generates an exponential ramp signal from the currently stored value to the target value. In middle inlet: A list may be used to specify time in one of the Max [time formats](time_value_syntax).

### `factor nonlinear-factor`

Adjust the non-linear shaping parameters of `curve~`

The word `factor` followed by a float will adjust the non-linear shaping parameters of `curve~`.

### `pause`

Pause the internal exponential ramp

In left inlet: Pauses the internal exponential ramp but does not change the target value nor clear pending target-time-parameter triples. `curve~` will continue outputting whatever value was its current value when the `pause` message was received, until either it receives a `resume` message or until a new ramp is input.

### `resume`

Pause the internal exponential ramp

In left inlet: Resumes the internal exponential ramp and subsequent pending target-time pairs if the `curve~` object was paused as a result of the `pause` message.

### `stop`

Stop and clear the internal exponential ramp

In left inlet: Stops the internal exponential ramp and clears pending target-time parameter triples. `curve~` will continue outputting whatever value was its current value when the `stop` message was received, resetting its target value to that value.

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

When `activeout` is 1, `curve~` has a second signal outlet that outputs 1 when the ramp is active and 0 when it is not active. This signal can be connected to polyphonic voice allocator objects such as `thispoly~` or `mc.noteallocator~` to maintain a busy state while the line is active. `activeout` can only be set as a typed-in argument to `curve~`.

Default: `0`

### maxpoints `(int, get/set)`

*Maximum Points*

Maximum Points

Specify the maximum number of user defined points allowed in the curve. The default is 129 points.

### shapemode `(int, get/set)`

*Preserve Curve Shape*

Preserve Curve Shape

TEXT_HERE

Default: `0`

## See Also

- [line~](line~.md)
- [transport](transport.md)
