# dict.group

**Module:** max · **Category:** Dictionary

> Build a dictionary iteratively

Use the `dict.group` object to build up a dictionary by sending key-value pairs as lists. The key-value pairs will be collected into the dictionary until a 'bang' is received. The 'bang' will send out the dictionary and start the process over again.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary syntax for appending a key/value pair, bang sends the dictionary and resets

## Outlets

- **0**: dictionary output

## Arguments

### name `symbol` *(optional)*

Name of the dictionary to create

## Messages

### `bang`

Send out the dictionary and reset the contents

TEXT_HERE

### `list key-value`

Set a key and its values

Set a key and its values. The first element of the list is the key, followed by its values. Lists will be collected into the dictionary until a `bang` is received.

### `anything dictionary-or-keyvaluepair`

A key-value pair will add the key/value to the dictionary or use dictionary syntax to add more complex structures.

TEXT_HERE

## Attributes

### name `(symbol, get/set)`

*Name*

Name associated with the created/sent dictionary

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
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
