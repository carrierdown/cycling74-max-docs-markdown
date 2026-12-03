# dict.serialize

**Module:** max · **Category:** Dictionary

> Convert a dictionary's content to text

Use the `dict.serialize` object to output a serialized form of the contents of dictionary in text format. The text may be Dictionary Syntax, JSON, or Base64-compressed forms of these formats.

**Note:** The colon (:) is a reserved character and is not supported in keys or values. Different formats of serialization may be accessed by changing attributes to this object. However, these attributes should be used carefully. the mode attribute may choose between JSON and dictionary syntax the compress attribute will apply a compression algorithm The non-default options all result in a single max symbol as output. This symbolization has the potential to bloat max's symbol table and thus degrade the overall performance of the max environment. Therefore it is recommended that you use the default (dictionary) mode with no compression.

**Tags:** Dictionary

## Inlets

- **0**: dictionary whose contents will be serialized

## Outlets

- **0**: serialized data from dictionary

## Messages

### `dictionary name`

Name of a dictionary whose content will be serialized

TEXT_HERE

## Attributes

### compress `(int, get/set)`

*Compress Output*

Apply compression to the serialized dictionary

### mode `(symbol, get/set)`

*Mode*

Switch between dictionary syntax and JSON format

Values:
- `dictionary` — TEXT_HERE
- `json` — TEXT_HERE

### stringmode `(int, get/set)`

*Output Result as String*

Output Result as String

Place the serialized dictionary (either format, compressed or uncompressed) into a string object. Outputs the string object's name preceded by the word `string`.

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
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
