# value

**Module:** max · **Category:** Data

> Share data between other value objects

Shares data with other `value` objects of the same name. If you send a message (number, list, or anything else) to one value object, it is set for all value objects with the same 'name' argument. You can get the contents out of a particular `value` object by sending it a `bang`.

**Tags:** Max, Data

## Inlets

- **0**: int or float Sets Value, bang Causes Output

## Outlets

- **0**: Value Shared by All value a Objects

## Arguments

### name `symbol`

Shared context name

Sets the name of the `value` object. Other `value` objects with the same name will share it's contents.

### initial `anything` *(optional)*

Initial contents

Additional arguments after the naming symbol initialize the contents of `value`. If no additional arguments are present, `value` contains nothing.

## Messages

### `bang`

Output the stored value

Sends out the stored message.

### `int input`

Store and share data

Performs the same function as `anything`.

### `float input`

Store and share data

Performs the same function as `anything`.

### `list input`

Store and share data

Performs the same function as `anything`.

### `anything input`

Store and share data

The message is stored, to be shared by all other `value` objects with the same name, even if they are in another patch. A message received in any other `value` object that has the same name will change the stored value.

### `(mouse)`

Open windows with shared value objects

Double-clicking on a `value` object opens all windows containing `value` objects with the same name.

### `symbol input`

Store and share data

Performs the same function as `anything`.

## See Also

- [float](float.md)
- [int](int.md)
- [pv](pv.md)
- [pvar](pvar.md)
- [send](send.md)
- [receive](receive.md)
