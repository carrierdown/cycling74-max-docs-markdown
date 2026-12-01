# dict.join

**Module:** max · **Category:** Dictionary

> Merge the content of two dictionaries

Use the `dict.join` object to merge the content of two dictionaries together into a single dictionary.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary to combined with dictionary at right inlet
- **1**: dictionary to combined with dictionary at left inlet

## Outlets

- **0**: dictionary of entries combined from both inlets

## Arguments

### default-values `list` *(optional)*

Dictionary syntax composing a dictionary to be joined with the object's input

Dictionary syntax composing a dictionary to be joined with the object's input. See [Dictionaries](dictionaries) for more information on dictionary syntax. This dictionary will be replaced by any dictionaries received at the object's right inlet.

## Messages

### `bang`

Resend the most recently combined dictionary

TEXT_HERE

### `array ARG_NAME_0`

TEXT_HERE

### `dictionary name`

Dictionary from the second inlet is combined with the dictionary from the first inlet and a new dictionary is sent

TEXT_HERE

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.pack](dict.pack.md)
- [dict.print](dict.print.md)
- [dict.route](dict.route.md)
- [dict.serialize](dict.serialize.md)
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
