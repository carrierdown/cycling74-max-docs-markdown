# prepend

**Module:** max · **Category:** Messages

> Add a message in front of input

Prepends any input messages with a stored message.

**Tags:** Max, Messages

## Inlets

- **0**: Message to be Followed by Arguments

## Outlets

- **0**: Resulting Prepended Message

## Arguments

### message `symbol`

Message to prepend

Sets the message to be prepended at the beginning of incoming messages. The first argument must be a symbol.

## Messages

### `bang`

Prepend data, cause output

The message stored in `prepend` is attached to the beginning of the message received in the inlet, and the combined message is sent out its outlet followed by the word "bang").

### `int input`

Prepend data, cause output

The integer stored in `prepend` is attached to the beginning of the message received in the inlet, and the combined message is sent out its outlet.

### `float input`

Prepend data, cause output

The float stored in `prepend` is attached to the beginning of the message received in the inlet, and the combined message is sent out its outlet.

### `list input`

Prepend data, cause output

The list stored in `prepend` is attached to the beginning of the message received in the inlet, and the combined message is sent out its outlet.

### `anything input`

Prepend data, cause output

The message stored in `prepend` is attached to the beginning of the message received in the inlet, and the combined message is sent out its outlet.

### `set message`

Replace the stored message

The word `set`, followed by any message, will replace the message stored in `prepend`, without triggering output.

## See Also

- [append](append.md)
- [message](message.md)
- [route](route.md)
