# pack

**Module:** max · **Category:** Lists

> Create a list

Combine items into an output list. The arguments determine the list format and types of the list elements. The number of inlets is based on the number of arguments.

**Tags:** Max, Lists

## Inlets

- **0**: value for the first list element, causes output
- **1**: value for the second list element

## Outlets

- **0**: Output list

## Arguments

### list-elements `any` *(optional)*

List elements

The number of inlets is determined by the number of arguments. Each argument sets an initial type and value for an item in the list produced by `pack`. If there are no arguments, the object will be created with two inlets, and the two list elements will be set to (int) 0 initially.

Note: Typing a list into an object box automatically identifies it as a pack object. Therefore, you may omit the word pack from the object box provided that you type in a list of arguments that has at least two items and begins with a number.

## Messages

### `bang`

Output currently stored list

### `int input`

Store an int list element

The number is stored as an item in a list, with its position in the list corresponding to the inlet in which it was received. A number in the left inlet also causes the list to be output. If the inlet has been initialized with a float or symbol argument, the incoming number will be converted to a float or a blank symbol.

### `float input`

Store a float list element

The number is stored as an item in a list, with its position in the list corresponding to the inlet in which it was received. A number in the left inlet also causes the entire list to be the output. If the inlet has been initialized with an int or symbol argument, the incoming number will be converted to an int or a (blank) symbol.

### `list input`

Set multiple list elements

Any multi-item message is treated as a list. The first item in the incoming list is stored in in the location that corresponds to the inlet in which it was received. Each subsequent item is stored as if it had arrived in subsequent inlets (limited to the number of inlets available). A list received in the left inlet causes the entire stored list to be sent out the outlet.

### `anything input`

Store values in the list

Performs the same function as `list`.

### `nth index`

Return one list element

The `nth` message will output the stored list element at the index. Output is sent from the first outlet.

### `send receive-name`

Send the list to receive objects

Sends the stored list to all `receive` objects with a matching name.

### `set input`

Set data without output

Sets the values without causing list output. Although the `set` message works with any inlet, it is only meaningful in the left inlet, which is the only inlet that will trigger output.

### `symbol input`

Store a symbol list element

Stores the symbol in the list at the position corresponding to the inlet it was received. If the list element was initialized as a number, the symbol is converted to 0 before being stored. A symbol in the left inlet triggers output of the list.

## See Also

- [bondo](bondo.md)
- [buddy](buddy.md)
- [join](join.md)
- [match](match.md)
- [pak](pak.md)
- [swap](swap.md)
- [thresh](thresh.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
- [zl](zl.md)
