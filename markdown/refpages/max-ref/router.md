# router

**Module:** max · **Category:** Control

> Route messages to multiple locations

It is designed to work best with the `matrixctrl` user interface object, and uses a syntax equivalent to the MSP `matrix~` object.

**Tags:** Max, Control

## Inlets

- **0**: connect, disconnect, patch, clear, dump, print
- **1**: inlet 0

## Outlets

- **0**: outlet 0
- **1**: dumpout

## Arguments

### inlets `int`

Number of inlets

Sets the number of inlets

### outlets `int`

Number of outlets

Sets the number of outlets

## Messages

### `bang`

Route to all connected outlets

`bang` received in any but the leftmost inlet will be sent to all outlets that are connected to that inlet.

### `int input`

Route to all connected outlets

An integer received in any but the leftmost inlet will be sent to all outlets that are connected to that inlet.

### `float input`

Route to all connected outlets

floating-point number received in any but the leftmost inlet will be sent to all outlets that are connected to that inlet.

### `list inlet outlet state`

Set connection state

A list of three numbers received in the left inlet is interpreted as specifying an inlet number, an outlet number, and a 0 or 1 specifying the state of a connection. A list in this form changes the inlet and outlet connections of the `router` object. A list received in any other inlet will be sent to all outlets that are connected to that inlet.

### `anything input`

Route to all connected outlets

Any Max message received in any but the leftmost inlet will be sent to all outlets that are connected to that inlet.

### `clear arguments`

Clear connection matrix state

Clears the state of the switching matrix, All inlets are disconnected from all outlets.

### `connect inlet outlet`

Connect an inlet to an outlet

The word `connect`, followed by two numbers that specify inlet and outlet numbers, connects an inlet to an outlet. Multiple inlets can be connected to multiple outlets, and vice versa.

### `disconnect inlet outlet`

Disconnect an inlet from an outlet

The word `disconnect`, followed by two numbers that specify inlet and outlet numbers, disconnects an inlet from an outlet.

### `dump arguments`

Report matrix state

Sends the state of the object's switching matrix out the right outlet as a series of single line lists in the form `inlet-number outlet-number state`.

### `patch inlet outlet`

Exclusively connect an inlet to an outlet

The word `patch`, followed by two numbers that specify inlet and outlet numbers, connects an inlet to an outlet and disconnects all other inlets that are currently connected to that outlet

### `print arguments`

Report matrix state to the Max Console

Prints the state of the switching matrix in the Max Console.

## See Also

- [matrixctrl](matrixctrl.md)
- [matrix](matrix.md)
