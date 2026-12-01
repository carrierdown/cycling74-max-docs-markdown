# join

**Module:** max · **Category:** Lists

> Combine items into a list

Takes separate untyped items and combines them into an output list.

**Tags:** TEXT_HERE

## Inlets

- **0**: Input (0)
- **1**: Input (1)

## Outlets

- **0**: Output

## Arguments

### inlets `int`

Number of inlets

Specifies the number of inlets. If there is no argument, there will be two inlets, and the two list items will be set to (int) 0 initially.

## Messages

### `bang`

Send out current list

In either inlet: Causes `join` to send out a list composed of the currently stored items.

### `int input`

Store data as a list element

The number is stored in the `join` object as an item in a list with its position in the list corresponding to the inlet in which it was received. If the inlet is a 'trigger' input, the entire list is sent out the outlet.

### `float input`

Store data as a list element

The number is stored in the `join` object as an item in a list with its position in the list corresponding to the inlet in which it was received. If the inlet is a 'trigger' input, the entire list is sent out the outlet.

### `list values`

Store data as list elements

The list is stored in the `join` object as an array of items in a list with its position in the list corresponding to the inlet in which it was received. If the inlet is a 'trigger' input, the entire list is sent out the outlet.

### `anything values`

Store data as list elements

The message with its arguments is stored in the `join` object as an array of items in a list with its position in the list corresponding to the inlet in which it was received. If the inlet is a 'trigger' input, the entire list is sent out the outlet.

### `set values`

Store data with no output

The list is stored in the `join` object as an array of items in a list with its position in the list corresponding to the inlet in which it was received.

## Attributes

### triggers `(int, size 256, get/set)`

*Triggers*

Trigger inputs

Define a list of inputs that will automatically trigger output (i.e. adding an input to this list will make the inlet "hot"). Setting the attribute value to -1 will cause the object to trigger output for any inlet (all inlets will be "hot").

## See Also

- [pack](pack.md)
- [pak](pak.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
