# switch

**Module:** max · **Category:** Control

> Accept messages from a specific inlet

**Tags:** Max, Control

## Inlets

- **0**: 0 Turns switch Off, Non-zero Selects Input
- **1**: Switch Input 1 (Currently Closed)
- **2**: Switch Input 2 (Currently Closed)

## Outlets

- **0**: Output if Open Input Receives Anything

## Arguments

### inlets `int` *(optional)*

Number of inlets

Specifies the number of inlets, in addition to the leftmost inlet. If there is no argument, there are two additional inlets.

### initial `int` *(optional)*

Initial state

An optional second argument can be used to specify which inlet is initially open. The default is 0 (i.e., none).

## Messages

### `bang`

Report open inlet

In left inlet: Sends out the number of the open inlet, or `0` if all inlets are closed.

### `int inlet`

Select open inlet

In left inlet: The number specifies an open inlet for receiving subsequent messages to be sent out the outlet. All inlets other than the designated open one are closed. If the number is 0, all inlets are closed.

### `float inlet`

Select open inlet

In left inlet: Converted to `int`.

### `next`

Cycle to next inlet

Sending the `next` message to the left inlet will close the current inlet and open the next one, wrapping accross all inlets. If currently closed (set to 0) or set to the rightmost inlet, inlet 1 will be opened.

## See Also

- [crosspatch](crosspatch.md)
- [forward](forward.md)
- [funnel](funnel.md)
- [gate](gate.md)
- [gswitch2](gswitch2.md)
- [gswitch](gswitch.md)
- [receive](receive.md)
- [router](router.md)
- [send](send.md)
