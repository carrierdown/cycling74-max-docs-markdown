# bondo

**Module:** max · **Category:** Right-to-Left

> Synchronize a group of messages

Synchronizes and outputs a set of inputs when any input is received. It can also be set with a time interval value (in milliseconds) to wait before sending its output.

**Tags:** Max, Right-to-Left

## Inlets

- **0**: Input 1 to be Synchronized
- **1**: Input 2 to be Synchronized

## Outlets

- **0**: Output of Inlet 1
- **1**: Output of Inlet 2

## Arguments

### inlets-outlets `int` *(optional)*

The number of inlets and outlets

Specifies the number of inlets and outlets. The default number of inlets and outlets is 2.

### delay `int` *(optional)*

The delay time for messages

Specifies the number of milliseconds to delay when a message is received before sending messages out the outlets.

### list-flag `symbol` *(optional)*

Allow lists for input

Using the symbol "n" as an argument, `bondo` is able to synchronize lists which arrive in different inlets.

## Messages

### `bang`

Send all stored messages

### `int input`

Store value and cause output

In any inlet: The input is stored in the location corresponding to that inlet, and causes anything previously stored to be sent out its corresponding outlet. If no message has yet been received in a particular inlet, 0 is sent out of the corresponding outlet.

### `float input`

Store value and cause output

In any inlet: The input is stored in the location corresponding to that inlet, and causes anything previously stored to be sent out its corresponding outlet. If no message has yet been received in a particular inlet, 0 is sent out of the corresponding outlet.

### `list input`

Store values and cause output

In any inlet: The elements of the list are parsed among the inlets. The first element in the list is sent out the outlet which corresponds to the inlet which received the list and each subsequent element in the list is sent out each subsequent outlet. If the "n" argument was used, `bondo` will store and output lists for each outlet in addition to single numbers.

### `anything input`

Store values and cause output

In any inlet: The input is stored in the location corresponding to that inlet, and causes anything previously stored to be sent out its corresponding outlet. If no message has yet been received in a particular inlet, 0 is sent out of the corresponding outlet.

### `set input`

Store value without output

In any inlet: The word `set`, followed by any message, stores the input in the location corresponding to that inlet without triggering any output.

## See Also

- [buddy](buddy.md)
- [join](join.md)
- [onebang](onebang.md)
- [pack](pack.md)
- [thresh](thresh.md)
