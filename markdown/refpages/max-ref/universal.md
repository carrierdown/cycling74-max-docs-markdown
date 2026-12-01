# universal

**Module:** max · **Category:** Control

> Send messages to all objects of the same type

Sends a input message to all instances of the same class of object in a patcher. The order in which the messages arrive is not defined.

**Tags:** Max, Control

## Inlets

- **0**: Class Name and Message

## Arguments

### mode `int` *(optional)*

Target mode

If a 1 is present as an argument, `universal` will send messages it receives to objects of the specified class in subpatchers of its patcher as well as in the patcher containing the `universal` object.

## Messages

### `bang`

Send a bang to all like objects

Sends a `bang` to all instances of the same class of object within the patcher.

### `int input`

Send an int to all like objects

Sends an `int` to all instances of the same class of object within the patcher.

### `float input`

Send a float to all like objects

Sends a `float` to all instances of the same class of object within the patcher.

### `list input`

Send a list to all like objects

Sends a `list` to all instances of the same class of object within the patcher.

### `anything input`

Send the input to all relevant objects

Sends the message after the word `anything` to all instances of any object that it can be applied to within the patcher.

### `send input`

Send input to a restricted object class

To send messages to certain objects whose class names are also reserved Max message names (such as `int` and `float`), you need to start the message with the `send` message. `send` can be used with any class.

## Attributes

### descend `(int, get/set)`

*Descend into Subpatchers*

Descend into Subpatchers

If descend is set to 1, `universal` will send messages it receives to objects of the specified class in subpatchers of its patcher as well as in the patcher containing the `universal` object.

Default: `0`

## See Also

- [forward](forward.md)
- [receive](receive.md)
- [send](send.md)
- [value](value.md)
