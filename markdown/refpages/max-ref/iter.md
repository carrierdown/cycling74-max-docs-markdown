# iter

**Module:** max · **Category:** Lists

> Break a list into individual messages

Unpacks and outputs list contents one element at a time.

**Tags:** Max, Lists

## Inlets

- **0**: list to be Unraveled

## Outlets

- **0**: Sequential Output of Incoming list

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the most recent values

Sends the number or list most recently received, in sequential order.

### `int input`

Output as a single message

The number is sent out the outlet.

### `float input`

Output as a single message

The number is sent out the outlet.

### `list input`

Output list elements as individual elements

The numbers in the list are sent out the outlet in sequential order.

### `anything input`

Output list elements as individual elements

See the `list` entry.

## See Also

- [cycle](cycle.md)
- [thresh](thresh.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
- [zl](zl.md)
