# combine

**Module:** max · **Category:** Data

> Combine multiple items into a single symbol

Combines a list of items into a single symbol. It works similar to `pack` and `sprintf`. The behavior can be modified with attributes that provide number padding and triggered output.

**Tags:** Max, Data

## Inlets

- **0**: (0)
  First element to be formatted into the combined symbol.

## Outlets

- **0**: merged output
  Merged output.
- **1**: dumpout

## Arguments

### inlets `anything` *(optional)*

Number of inlets

The number of inlets is determined by the number of arguments. Each argument sets an initial type and value for an item in the list stored by the `combine` object. If a number argument contains a decimal point, that item will be stored as a float. If the argument is a symbol, that item will be stored as a symbol.

## Messages

### `bang`

Output stored and formatted symbol

Causes `combine` to send out a list of the items currently stored.

### `int input`

Store data and format output

The number is stored in `combine` as an item in a list, with its position in the list corresponding to the inlet in which it was received. The combined output is then generated from this list and sent out the outlet.

### `float input`

Store data and format output

The number is stored in `combine` as an item in a list, with its position in the list corresponding to the inlet in which it was received. The combined output is then generated from this list and sent out the outlet.

### `list input`

Store data and format output

When a list is sent into any inlet of the `combine` object, each item in the list is converted to symbols and stored. Its position in the list corresponds to the inlet in which it was received. If the list is sent to the left inlet, the combined output is then generated and sent out the outlet.

### `anything input`

Store data and format output

The symbol is stored in `combine` as an item in a list, with its position in the list corresponding to the inlet in which it was received. The combined output is then generated from this list and sent out the outlet.

## Attributes

### padding `(int, size 256, get/set)`

*Padding*

Numeric padding

A list that determines the number of zeros to add to a number if appropriate.

### triggers `(int, size 256, get/set)`

*Triggers*

Trigger inputs

Define a list of inputs that will automatically trigger output (i.e. adding an input to this list will make the inlet "hot"). Setting the attribute value to -1 will cause the object to trigger output for any inlet (all inlets will be "hot").

## See Also

- [join](join.md)
- [pack](pack.md)
- [pak](pak.md)
- [sprintf](sprintf.md)
- [transport](transport.md)
