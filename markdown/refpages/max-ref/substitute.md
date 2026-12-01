# substitute

**Module:** max · **Category:** Messages

> Substitute symbols within a message

Matches messages to its own arguments; whenever it finds a match, will make the appropriate substitution.

**Tags:** Max, Messages

## Inlets

- **0**: Message For Substitution
- **1**: Change Substitution

## Outlets

- **0**: Newly Substituted Message
- **1**: Message That Was Left Intact

## Arguments

### match `anything` *(optional)*

Match value

The first number or symbol specifies the match, which identifies what should be replaced in an incoming message. The default match value is 0.

### replacement `anything` *(optional)*

Replacement value

The second number or symbol specifies the replacement for the match. The default replacement value is 0.

### mode `anything` *(optional)*

First instance mode

Any third number or symbol sets the "replace first message only" mode of the `substitute` object. Only the first instance of the specified match will be replaced.

## Messages

### `bang`

Function depends on inlet

Same as `anything`.

### `int input`

Function depends on inlet

Same as `anything`.

### `float input`

Function depends on inlet

Same as `anything`.

### `list input`

Function depends on inlet

Same as `anything`.

### `anything input`

Function depends on inlet

In left inlet: The input is echoed to the output, but if the message received contains an element matching the match symbol or number, the element is replaced by the replacement symbol or number when the message is repeated to the output. In right inlet: The `substitute` object accepts a message of two numbers or symbols in its right inlet. The first number or symbol specifies the match, which identifies what should be replaced in an incoming message.

### `set input`

Function depends on inlet

In left inlet: Same as `anything`. In right inlet: Same as `anything`, except that the word set is ignored.

## See Also

- [route](route.md)
- [sprintf](sprintf.md)
- [zl](zl.md)
