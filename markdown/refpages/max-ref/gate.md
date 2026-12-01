# gate

**Module:** max · **Category:** Control

> Pass input to an outlet

**Tags:** Max, Control

## Inlets

- **0**: 0 Closes gate, Non-zero Opens Gate Outlet
- **1**: Incoming Gated Messages

## Outlets

- **0**: Output of Messages if Open

## Arguments

### outlets `int` *(optional)*

Number of outlets

Specifies the number of outlets. If there is no argument, there is only one outlet.

### initial-state `int` *(optional)*

Initial state

Specifies which outlet is initially open. The default is 0 (none).

## Messages

### `bang`

Report the current outlet

Reports the current open outlet (0 if closed) out the left outlet.

### `int outlet-number`

Set outlet number

The number specifies an open outlet through which to pass all messages received in the right inlet. A number in the left inlet does not trigger any output.

### `float outlet-number`

Set outlet number

Converted to `int`.

### `next`

Cycle to next inlet

Sending the `next` message to the left inlet will close the current outlet and open the next one, wrapping accross all outlets. If currently closed (set to 0) or set to the rightmost outlet, outlet 1 will be opened.

## See Also

- [gswitch2](gswitch2.md)
- [crosspatch](crosspatch.md)
- [gswitch](gswitch.md)
- [route](route.md)
- [router](router.md)
- [send](send.md)
- [switch](switch.md)
