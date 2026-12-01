# dict.unpack

**Module:** max · **Category:** Dictionary

> Extract values from a dictionary

Use the `dict.unpack` object to return the values of specified keys through dedicated outlets.

**Note:** The colon (:) is a reserved character and is not supported in keys or values.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input

## Outlets

- **0**: value for the 'foo' key
- **1**: dictionary: unmatched keys

## Arguments

### name `symbol` *(optional)*

Name of the dictionary to unpack

Initial name of the dictionary to unpack when receiving a `bang` message. This will be replaced by the name of any dictionaries received at the object's inlet.

### default-values `list` *(optional)*

Dictionary syntax specifying initial keys and values to be fetched

Dictionary syntax specifying initial keys and values to be fetched. See [Dictionaries](dictionaries) for more information on dictionary syntax.

## Messages

### `bang`

Re-fetch the values from the dictionary last received

TEXT_HERE

### `array ARG_NAME_0`

TEXT_HERE

### `dictionary name`

Name of a dictionary from which to fetch values for output

TEXT_HERE

## Attributes

### keys `(symbol, size 256, get/set)`

*Keys*

List of keys from the incoming dictionary from which to fetch values and send to outlets

TEXT_HERE

### legacy `(int, get/set)`

*Legacy output mode for arrays*

Legacy output mode for arrays

TEXT_HERE

### unmatched `(int, get/set)`

*Add Unmatched Outlet*

Add Unmatched Outlet

TEXT_HERE

Default: `1`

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
- [dict.view](dict.view.md)
- [dict](dict.md)
