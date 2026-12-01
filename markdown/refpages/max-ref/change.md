# change

**Module:** max · **Category:** Control

> Filter out repetitions of a number

Output a number only if it is different from the stored number and will reset the stored number to that differing input number. Alternate modes of operation also identify greater-than or less-than the conditions.

**Tags:** Max, Control

## Inlets

- **0**: Repeated to Output if Number Changes

## Outlets

- **0**: Number if it Changes
- **1**: 1 for Logical Transition from 0 to Non-Zero
- **2**: 1 for Logical Transition from Non-Zero to 0

## Arguments

### initial-value `int or float` *(optional)*

Set the initial stored value

Sets the initial value for comparison to incoming numbers. If there is no argument, the initial value is `0`.

### mode `symbol` *(optional)*

Set detection mode

A second argument may be `+` or `-`, a change to `mode +` or `mode -`. Subsequent `mode` messages can change this behavior.

## Messages

### `int input`

Send value if changed

The number is sent out the outlet only if it is different from the currently stored value. Replaces the stored value.

### `float input`

Send value if changed

Outputs the number only if it is different from the currently stored value. Replaces the stored value.

### `mode flag (+ or -)`

Set detection mode

Sets the detection mode of `change`. The word `mode`, followed by a `+`, causes `change` to send a `1` out its left outlet if the received number is greater than the previously received number. The word `mode`, followed by a `-`, causes `change` to send out a `-1` if the received number is less than the previously received number. The word `mode` by itself returns `change` to its default mode of sending out received values that differ from the previously received input.

### `set stored value`

Replace stored value

Replaces the stored value without triggering output.

## See Also

- [peak](peak.md)
- [togedge](togedge.md)
- [trough](trough.md)
