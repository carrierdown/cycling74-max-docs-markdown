# pattrhub

**Module:** max · **Category:** Data

> Access all pattr objects in a patcher

Centralizes communication with all pattr objects in a patcher.

The `pattrhub` object has a single inlet and two outlets. The inlet is used for all incoming messages. Messages that can be understood by a `pattr` object within the `pattrhub` object's patcher (e.g. `get` or `set` messages) will be automatically forwarded to that object, and any response will be sent from the `pattrhub` object's right outlet.

**Tags:** Max, Data

## Inlets

- **0**: messages in

## Outlets

- **0**: passout
- **1**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Pass through

`bang` is passed through the `pattrhub` object and output from its left outlet.

### `int input`

Pass through

An `int` is passed through the `pattrhub` object and output from its left outlet.

### `float input`

Pass through

`float` is passed through the `pattrhub` object and output from its left outlet.

### `list input`

Pass through

`list` is passed through the `pattrhub` object and output from its left outlet.

### `anything arguments`

Send values to pattr objects

Incoming messages to the `pattrhub` object are analyzed. If the first element of the `message` matches the name of a `pattr`- or `autopattr`-maintained object, the subsequent arguments in the message set that object's value. If the first element of the message matches `get` (name), where (name) matches the name of a `pattr`- or `autopattr`-maintained object, the value of that object is sent from the `pattrhub` object's right outlet, preceded by the object's name. Otherwise, the message is passed through the `pattrhub` object and output from its left outlet.

### `getattributes`

Output a list of pattr object names

The `getattributes` message causes a list of all `pattr`- or `autopattr`-maintained object names to be output from the `pattrhub` object's right outlet, preceded by the symbol `attributes`.

### `getstate`

Retrieve pattr objects and values

The `getstate` message causes a series of lists to be output from the `pattrhub` object's right outlet -- one for every `pattr`- or `autopattr`-maintained object in the patcher containing the `pattrhub` object. Each list begins with the name of the object, and is followed by the object's current value.

## Attributes

### bound `(int, get)`

*Patcher is bound/valid*

Patcher is bound/valid

TEXT_HERE

### patcher `(symbol, get/set)`

Patcher reference

The word `patcher`, followed by a symbol describing a valid path to a patcher, sets the patcher referenced by the `pattrhub` object. The default is the special symbol `this`, which represents the patcher the pattrhub object resides within. The `pattrhub` object can refer to patchers other than the one in which the object resides. A double-colon syntax ('::') is used to separate levels of patcher hierarchy. See the `pattrhub` help file for further information on this feature.

## See Also

- [autopattr](autopattr.md)
- [pattr](pattr.md)
- [pattrforward](pattrforward.md)
- [pattrmarker](pattrmarker.md)
- [pattrstorage](pattrstorage.md)
