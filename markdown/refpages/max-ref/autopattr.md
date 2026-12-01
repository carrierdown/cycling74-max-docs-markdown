# autopattr

**Module:** max · **Category:** Data

> Expose multiple objects to the pattr system

Causes multiple objects within a patcher to be automatically included in the pattr system. Note: you should use only one instance of an `autopattr` object per level in a patch.

**Tags:** Max, Data

## Inlets

- **0**: messages or data in

## Outlets

- **0**: include connection
- **1**: exclude connection
- **2**: passout
- **3**: dumpout

## Arguments

### name `symbol` *(optional)*

Object name

A symbol argument can be used to set the `autopattr` object's `name`. In the absence of an argument, the `autopattr` object is given an arbitrary, semi-random name, such as u197000004.

## Messages

### `bang`

Message passed through

`bang` is passed through the `autopattr` object and output from its center right outlet.

### `int input`

Message passed through

An `int` is passed through the `autopattr` object and output from its center right outlet.

### `float input`

Message passed through

`float` is passed through the `autopattr` object and output from its center right outlet.

### `list input`

Message passed through

`list` is passed through the `autopattr` object and output from its center right outlet.

### `anything input/arguments`

Analyze message, pass through non-functions

Any `message` is analyzed. If the first element of the `message` matches the name of an object maintained by the `autopattr`, the subsequent arguments in the `message` set that object's value. If the first element of the `message` matches `get` (name), where (name) matches the name of an object maintained by the `autopattr`, the value of that object is sent from the `autopattr` object's right outlet, prepended by the object's name. Otherwise, the `message` is passed through the `autopattr` object and output from its center right outlet.

### `getattributes`

Report accessed objects

Causes a list of all objects names maintained by the `autopattr` object to be output from the right outlet, prepended by the symbol `attributes`.

### `getstate`

Report accessed object values

Causes a series of lists to be output from the `autopattr` object's right outlet, one for every object maintained by the `autopattr`. Each list begins with the name of the object, and is followed by the object's current value.

## Attributes

### autoname `(int, get/set)`

Auto-name state

The word `autoname`, followed by a 1 or 0, enables or disables the `autopattr` object's autoname state. The default is 0 (off). When enabled, the `autopattr` object will automatically name any unnamed objects in the patcher supported by the `pattr` system and bind to them, if possible. Naming only occurs when the patcher loads, when the `autopattr` object is again instantiated, or when the `autopattr` object receives the message `autoname 1`. New objects placed in a patcher after the `autopattr` has been instantiated will not be autonamed until one of these conditions is met.

### autorestore `(int, get/set)`

Auto-restore state

The word `autorestore`, followed by a 1 or 0, enables or disables the `autopattr` object's autorestore state. The default is 1 (on). When enabled, the `autopattr` object will automatically output its last-saved values when the patcher is loaded, and distribute them to bound objects. Values are saved whenever the patcher is saved.

### dirty `(int, get/set)`

Patcher dirty flag

The word `dirty`, followed by a 1 or 0, enables or disables the patcher-dirty flag. The default is 0 (disabled). When enabled, the `autopattr` object will dirty the patch whenever its state changes.

### greedy `(int, get/set)`

Greedy mode

The word `greedy`, followed by a 1 or 0, enables or disables the attribute-gathering feature of the `autopattr` object. The default is 0 (disabled). When enabled, any internal attributes of objects attached to the left outlet of the `autopattr` object will be exposed to the `pattr` system (as well as the normal value, if present).

### name `(symbol, get/set)`

Object name

The word `name`, followed by a symbol, sets the `autopattr` object's patcher name.

## See Also

- [pattr](pattr.md)
- [pattrforward](pattrforward.md)
- [pattrhub](pattrhub.md)
- [pattrmarker](pattrmarker.md)
- [pattrstorage](pattrstorage.md)
