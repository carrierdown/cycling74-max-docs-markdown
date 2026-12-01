# dict.strip

**Module:** max · **Category:** Dictionary

> Remove keys from a dictionary

Use the `dict.strip` object to remove the specified keys from a dictionary and return their values through an outlet. Following this operation, the dictionary will no longer contain the specified keys.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input

## Outlets

- **0**: dictionary output stripped of specified keys
- **1**: series of key/value pairs stripped from the dictionary

## Arguments

### keys `list` *(optional)*

Keys to be stripped from the dictionary

## Messages

### `dictionary name`

Name of a dictionary from which to strip the specified keys

TEXT_HERE

## Attributes

### keys `(symbol, size 256, get/set)`

*Keys*

List of keys to strip from incoming dictionaries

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
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
