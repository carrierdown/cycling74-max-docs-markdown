# dict.pack

**Module:** max · **Category:** Dictionary

> Create a dictionary and set its values

Use the `dict.pack` object to create a dictionary and set its values using dedicated inlets.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: value for the 'foo' key

## Outlets

- **0**: dictionary output

## Arguments

### name `symbol` *(optional)*

Name of the dictionary to create

### default-values `list` *(optional)*

Dictionary syntax specifying initial keys and values composing the dictionary

Dictionary syntax specifying initial keys and values composing the dictionary. See [Dictionaries](dictionaries) for more information on dictionary syntax.

## Messages

### `bang`

Send out the dictionary

TEXT_HERE

### `int value`

Define the value for the key associated with the inlet

TEXT_HERE

### `float value`

Define the value for the key associated with the inlet

TEXT_HERE

### `list value`

Define the value for the key associated with the inlet

TEXT_HERE

### `anything value`

Define the value for the key associated with the inlet

TEXT_HERE

### `array ARG_NAME_0`

TEXT_HERE

### `clear`

Set all dictionary keys to `*` (wildcard)

TEXT_HERE

### `dictionary value`

Define the value for the key associated with the inlet

TEXT_HERE

### `reset`

Restore dictionary to its original state (before any values were changed or keys appended)

TEXT_HERE

### `string ARG_NAME_0`

TEXT_HERE

## Attributes

### keys `(symbol, size 256, get/set)`

*Keys*

List of keys associated with the inlets

### name `(symbol, get/set)`

*Name*

Name associated with the created/sent dictionary

### triggers `(int, size 256, get/set)`

*Triggers*

List of inlets that trigger output of the dictionary

### unmatched `(int, get/set)`

*Add Unmatched Inlet*

Add Unmatched Inlet

TEXT_HERE

Default: `1`

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.print](dict.print.md)
- [dict.route](dict.route.md)
- [dict.serialize](dict.serialize.md)
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
