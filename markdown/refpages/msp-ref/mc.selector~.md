# mc.selector~

**Module:** msp · **Category:** MSP Routing, Multichannel

> Assign one of several inputs to an outlet (multichannel)

Use the `selector~` object to choose between one of several input signals (or none). The `selector~` is similar to the Max `switch` object but for signals, however if no input is chosen, it outputs a signal composed of zero values. When the `selector~` object is created as `mcs.selector~` all of its signal inlets are combined into a single multichannel inlet. The behavior of `mcs.selector~` is otherwise identical to `selector~` with the exception that `mcs.selector~` changes its number of inputs (auto-adapts) as the number of inputs in the multi-channel signal connected to its right inlet change.

**Tags:** MSP, MSP Routing

## Inlets

- **0** (int/signal): int/signal Turns Input Off or Routes to Output
- **1** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Output

## Arguments

### number-of-inputs `int` *(optional)*

Number of inputs

### initially-open-inlet `int` *(optional)*

Initial input selected

Specify which input is initially selected. If 0, where all signals are shut off and a zero signal is sent out.

## Messages

### `bang`

Cycle to next inlet

Same as the `next` message.

### `int open-inlet`

Select an input to route

Select which input to route to the outlet. If the value is 0 or negative, a zero signal is sent out. If the value is greater than the number of inputs, the right-most input is used. If a signal is connected to the left inlet, this message is ignored.

### `float ARG_NAME_0`

Select an input to route

Float input is truncated and, like the `int` message, is used to select which inlet signal is routed to the outlet.

### `next`

Cycle to next inlet

Sending the `next` message to the left inlet will close the current inlet and open the next one, wrapping accross all inlets. If currently closed (set to 0) or set to the rightmost inlet, inlet 1 will be opened.

### `signal`

Function depends on inlet

In left inlet: If a signal is connected to the left inlet, `selector~` operates in a mode that uses signal values to determine which of its input signals is to be passed to its outlet. If the signal coming in the left inlet is 0 or negative, the output is shut off and a zero signal is sent out. If it is 1 but less than 2, the signal coming in the first inlet to the right of the leftmost inlet is passed to the outlet. If the signal is 2 but less than 3, the signal coming into the next inlet to the right is used, and so on. In other inlets: Any signal, to be passed through to the `selector~` object's outlet depending on the value of the most recently received int or float in the left inlet, or the signal coming into the left inlet. The first signal inlet to the right of the leftmost inlet is considered input 1, the next to the right input 2, and so on.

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

### ramptime `(float, get/set)`

*Ramp Time*

Ramp Time

Sets the ramp time to use for fading connections in milliseconds. When the `ramptime` attribute is non-zero, `selector~` will crossfade between inputs when the acive input is switched, fading out the input that was previous active and fading in the input that is becoming active.

Default: `0.`

### stepmode `(int, get/set)`

*Signal Change Increments Input*

Signal Change Increments Input

When enabled, all whole-number changes to a signal value in the left inlet (either increasing and decreasing) will increment the open inlet by 1, wrapping accross the available inlets. A value of zero will stop output.

Default: `0`

## See Also

- [gate~](gate~.md)
- [crosspatch](crosspatch.md)
- [mcs.selector~](mcs.selector~.md)
- [switch](switch.md)
