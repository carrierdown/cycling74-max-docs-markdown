# buddy

**Module:** max · **Category:** Right-to-Left

> Synchronize arriving data

Outputs incoming data after something has been received in all inlets.

**Tags:** Max, Right-to-Left

## Inlets

- **0**: Input to be Synchronized
- **1**: Input to be Synchronized

## Outlets

- **0**: Synchronized Output of Inlet 1
- **1**: Synchronized Output of Inlet 2

## Arguments

### inlets `int` *(optional)*

The number of inlets (and outlets).

Sets the number of inlets and outlets. If there is no argument, there are two inlets and two outlets.

## Messages

### `bang`

Simulate input of `0`

In any inlet: Same as sending the number `0`.

### `int input`

Input data into one outlet

In any inlet: When data has been received in all its inlets, `buddy` sends the received messages out their corresponding outlets, then waits until data has arrived again in all inlets.

### `float input`

Input data into one outlet

In any inlet: When data has been received in all its inlets, `buddy` sends the received messages out their corresponding outlets, then waits until data has arrived again in all inlets.

### `list input`

Input data into one outlet

In any inlet: When data has been received in all its inlets, `buddy` sends the received messages out their corresponding outlets, then waits until data has arrived again in all inlets.

### `anything input`

Input data into one outlet

In any inlet: When data has been received in all its inlets, `buddy` sends the received messages out their corresponding outlets, then waits until data has arrived again in all inlets.

### `clear`

Clear all stored values

In left inlet: Deletes all values stored in the inlets.

## See Also

- [bondo](bondo.md)
- [onebang](onebang.md)
- [join](join.md)
- [pack](pack.md)
- [swap](swap.md)
- [thresh](thresh.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
