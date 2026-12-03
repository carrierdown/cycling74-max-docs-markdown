# dict.print

**Module:** max · **Category:** Dictionary

> Post a dictionary to the Max Console

Use the `dict.print` object to post the content of a dictionary to the Max Console. For more control over how the printing is formatted, use `dict.iter` and `print`.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input

## Arguments

### identifier `anything` *(optional)*

Max Console identifier

The argument is an identifier for the `dict.print` object. Each message printed in the Max Console is preceded by the name of the `dict.print` object. If there is no argument, the name is `dict.print`.

## Messages

### `array ARG_NAME_0`

TEXT_HERE

### `dictionary name`

Dictionary whose contents will be posted to the Max Console

TEXT_HERE

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.pack](dict.pack.md)
- [dict.route](dict.route.md)
- [dict.serialize](dict.serialize.md)
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
- [messageview](messageview.md)
