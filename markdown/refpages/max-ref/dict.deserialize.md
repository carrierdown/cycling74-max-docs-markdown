# dict.deserialize

**Module:** max · **Category:** Dictionary

> Create a dictionary from text

Use the `dict.deserialize` object to create a dictionary from text passed in using Max's dictionary syntax or JSON. Alternatively, compressed forms of either format may be used.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary whose contents will be deserialized

## Outlets

- **0**: deserialized data from dictionary

## Arguments

### name `symbol` *(optional)*

Name of the dictionary to create from serialized input

## Messages

### `anything serialized-dictionary`

Dictionary syntax, JSON, or a compressed form of either, from which a dictionary will be created

TEXT_HERE

### `string string-name`

Dictionary syntax, JSON, or a compressed form of either, as a string object, from which a dictionary will be created

TEXT_HERE

## Attributes

### name `(symbol, get/set)`

*Name*

Name associated with the created/sent dictionary

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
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
