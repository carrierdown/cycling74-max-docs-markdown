# append

**Module:** max · **Category:** Messages

> Append arguments to the end of a message

`append` will add arguments to the end of any message you input.

**Tags:** Max, Messages

## Inlets

- **0**: Message to append to

## Outlets

- **0**: Resulting Appended Message

## Arguments

### appended-message `anything` *(optional)*

Sets message that will be appended

## Messages

### `bang`

Triggers output

`bang` will cause `append` to output the message which was most recently stored in memory (`bang` is particularly useful for triggering output following the `set` message).

### `int input`

Message or list to append to

The incoming integer value(s) will be appended by the message stored in `append`, preceded by a space, and the combined message is sent out the outlet.

### `float input`

Message or list to append to

The incoming floating-point value(s) will be appended by the message stored in `append`, preceded by a space, and the combined message is sent out the outlet.

### `list input`

Message or list to append to

The incoming list values will be appended by the message stored in `append`, preceded by a space, and the combined message is sent out the outlet.

### `anything input-message`

Message or list to append to

The incoming message or list will be appended by the message stored in `append`, preceded by a space, and the combined message is sent out the outlet.

### `set set`

Replaces stored message without triggering output

The word `set`, followed by any message, will replace the message stored in `append`, without triggering output.

## See Also

- [combine](combine.md)
- [join](join.md)
- [pack](pack.md)
- [pak](pak.md)
- [prepend](prepend.md)
- [zl](zl.md)
