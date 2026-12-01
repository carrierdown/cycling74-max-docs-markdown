# dict.route

**Module:** max · **Category:** Dictionary

> Compare dictionaries

Use the `dict.route` object to compare two dictionaries. If the dictionary received at the left inlet meets the specifications set by the dictionary at the right inlet, then pass the dictionary through the left outlet. Otherwise passes the dictionary through the right outlet.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input
- **1**: dictionary input

## Outlets

- **0**: dictionary matching specified keys/values
- **1**: dictionary not-matching specified keys/values

## Arguments

### default-values `list` *(optional)*

Dictionary syntax composing a dictionary to be compared with the object's input

Dictionary syntax composing a dictionary to be compared with the object's input. See [Dictionaries](dictionaries) for more information on dictionary syntax. This dictionary will be replaced by any dictionaries received at the object's right inlet.

## Messages

### `dictionary name`

Dictionary in the first inlet is compared with the reference. Dictionary in the second inlet sets the reference.

TEXT_HERE

## See Also

- [dictionaries](dictionaries.md)
- [dict.compare](dict.compare.md)
- [dict.deserialize](dict.deserialize.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.pack](dict.pack.md)
- [dict.print](dict.print.md)
- [dict.serialize](dict.serialize.md)
- [dict.slice](dict.slice.md)
- [dict.strip](dict.strip.md)
- [dict.unpack](dict.unpack.md)
- [dict.view](dict.view.md)
- [dict](dict.md)
