# forward

**Module:** max · **Category:** Control

> Send messages to specified receive objects

Relays messages to other objects remotely. Unlike the `send` object, the destination receive object of forward can be changed with each message.

**Tags:** Max, Control

## Inlets

- **0**: Message To Remote, send Changes Receiver

## Arguments

### receiver `symbol` *(optional)*

Initial receive object name

Sets the name for the `receive` object which will receive messages. This name can later be changed with the `send` message.

## Messages

### `bang`

Send a message to named receive objects

See the `anything` entry.

### `int input`

Send a message to named receive objects

See the `anything` entry.

### `float input`

Send a message to named receive objects

See the `anything` entry.

### `list input`

Send a message to named receive objects

See the `anything` entry.

### `anything any message`

Send a message to named receive objects

Sends any message to all `receive` objects which share the name currently referred to by `forward`.

### `send arguments`

Set the destination for messages

The word `send`, followed by the name of a `receive` object, sets the destination for any subsequent messages received by the `forward` object. This ability to change the destination of messages on the fly distinguishes `forward` from the `send` object.

## See Also

- [message](message.md)
- [pattrforward](pattrforward.md)
- [receive](receive.md)
- [route](route.md)
- [send](send.md)
- [value](value.md)
