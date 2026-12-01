# pvar

**Module:** max · **Category:** Control, Data

> Connect to a named object in a patcher

The `pvar` object lets you build user interfaces in one part of your patcher that are associated with the "process" part in another part of the patcher. Unlike the `send` and `receive` objects, `pvar` does not work globally; the `pvar` object and its associated object must be in the same patcher. To set an object's name, select the object, open the inspector, then enter a name under Name > Scripting Name. The name cannot be a number, although it can contain numbers.

**Tags:** Max, Control, Data

## Inlets

- **0**: Messages for Object (Disconnected)

## Outlets

- **0**: Object (Disconnected) output 1 (Not In Use)

## Arguments

### object-name `symbol` *(optional)*

TEXT_HERE

The first argument specifies the name of the object to which `pvar` will be associated with. If no name is supplied, the `setname` message can be used to connect later.

### number-of-outlets `int` *(optional)*

TEXT_HERE

The second argument specifies the number of outlets `pvar` will have. `pvar` connects to as many outlets as its associated object has, unless it is more than the number you specify as an argument. The default number of outlets is 1.

## Messages

### `bang`

Performs the same function as `anything`.

### `int input-message`

Performs the same function as `anything`.

### `float input-message`

Performs the same function as `anything`.

### `list input-message`

Performs the same function as `anything`.

### `anything input-message`

The message is sent to the named object currently associated with `pvar`.

### `loadbang`

Performs the same function as `anything`.

### `setname object-name`

The word `setname`, followed by a symbol, specifies the name of the object to which `pvar` will be associated with.

The word `setname`, followed by a symbol, specifies the name of the object to which `pvar` will be associated with. The named object must be in the same patcher as the `pvar` object.

## See Also

- [receive](receive.md)
- [send](send.md)
- [thispatcher](thispatcher.md)
- [value](value.md)
