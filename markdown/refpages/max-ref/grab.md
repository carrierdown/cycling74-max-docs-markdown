# grab

**Module:** max · **Category:** Control

> Intercept the output of another object

`grab` can send a message and extract the result from the receiving object. **Note:** The `grab` object cannot be used to communicate from a `send` to a `receive` between Max for Live devices.

**Tags:** Max, Control

## Inlets

- **0**: Message to Send to Object

## Outlets

- **0**: Result of Remote Message
- **1**: Connect to Object That Will Receive Message

## Arguments

### number-of-outlets `int` *(optional)*

TEXT_HERE

The first argument sets the number of outlets, in addition to the right outlet. If there is no argument, `grab` has 1 additional outlet.

### receive-name `symbol` *(optional)*

TEXT_HERE

If a symbol is present as a second argument, the message received in the inlet is sent to all `receive` objects named by the symbol, instead of being sent out the right outlet. In this case the rightmost outlet, which would normally send out the incoming message if no second argument were present, will not exist.

## Messages

### `bang`

Performs the same function as `anything`.

### `int input`

Performs the same function as `anything`.

### `float input`

Performs the same function as `anything`.

### `list input`

Performs the same function as `anything`.

### `anything input`

The message is sent out the right outlet, or if a second argument is present the message is sent to `receive` objects named by the second argument.

### `set input`

If a second argument has been typed into `grab` specifying the name of a `receive` object, then the word `set`, followed by a symbol, specifies the name of a (different)

If a second argument has been typed into `grab` specifying the name of a `receive` object, then the word `set`, followed by a symbol, specifies the name of a (different) `receive` object via which `grab` can grab messages from remote objects.

## See Also

- [preset](preset.md)
- [table](table.md)
