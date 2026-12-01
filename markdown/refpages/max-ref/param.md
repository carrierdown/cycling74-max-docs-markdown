# param

> Define a polyphonic-compatible parameter in `poly~`

The `param` object appears as an attribute on the `poly~` object, in addition to being published to the Parameter system, and can be attached to UI objects via the [Parameter Connect feature](param_connect). It currently only supports single numeric values (int/float), but not symbols nor lists. Parameters defined with the `param` object will only appear once in the Parameter Window for the top-level patcher containing the hosting `poly~` object, regardless of how many voices of polyphony are configured, and changes will be propagated to all voices. This feature is useful for defining "monophonic" parameters which apply to every voice of a polyphonic structure (such as amplitude envelope attack).

**Tags:** TEXT_HERE

## Inlets

- **0**: messages or data in

## Outlets

- **0**: value out
- **1**: normalized value out

## Arguments

### name `symbol` *(optional)*

The parameter name

If no name is provided, the parameter will be named `param`.

## Messages

### `bang`

Output the current value

The current value of the object will be sent from the outlets.

### `int value`

Set the parameter value

The current value of the object will be updated and sent from the outlets.

### `float value`

Set the parameter value

The current value of the object will be updated and sent from the outlets.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### default `(atom, get/set)`

Default/initial value

By default, the object has no initial value (and a default value of 0, or the parameter's minimum value).

### max `(atom, get/set)`

Maximum value

The upper range of the parameter's value (default = `1`).

### min `(atom, get/set)`

Minimum value

The lower range of the parameter's value (default = `0`).

## See Also

- [poly~](poly~.md)
- [rnbo](rnbo.md)
- [gen~](gen~.md)
- [amxd~](amxd~.md)
