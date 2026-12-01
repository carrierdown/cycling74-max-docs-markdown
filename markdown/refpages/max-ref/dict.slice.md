# dict.slice

**Module:** max · **Category:** Dictionary

> Split a dictionary into two dictionaries

Use the `dict.slice` object to split a dictionary into two dictionaries. The first dictionary will be created from a set of keys you provide, sent to the left outlet. The remaining dictionary content will form the second dictionary, sent to the right outlet.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input

## Outlets

- **0**: dictionary output sliced of specified keys
- **1**: series of key/value pairs sliced from the dictionary

## Messages

### `dictionary name`

Name of a dictionary to be split into two dictionaries

TEXT_HERE

## Attributes

### keys `(symbol, size 256, get/set)`

*Keys*

List of keys to extract from the incoming dictionary to create the two output dictionaries

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.pack](dict.pack.md)
- [dict.print](dict.print.md)
- [dict.route](dict.route.md)
- [dict.serialize](dict.serialize.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
