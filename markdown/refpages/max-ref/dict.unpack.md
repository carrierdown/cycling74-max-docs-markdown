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

In versions of Max previous to Max 8.6, the `dict.unpack` object output arrays as lists, which were difficult to parse, particularly if those arrays contained other dictionaries. Since Max 8.6, the default behavior of `dict.unpack` is to output Max Array objects instead. The `legacy` attribute restores the old behavior, and is automatically enabled for objects created with older versions of Max. It can be manually switched on or off as necessary.

### unmatched `(int, get/set)`

*Add Unmatched Outlet*

Add Unmatched Outlet

If enabled (default), the `dict.unpack` object will add a rightmost outlet to output unmatched key/values. Otherwise, that outlet will be supressed. This attribute must be added at instantiation-time as part of the box text and isn't visible in the inspector.

Default: `1`

## See Also

- [dictionaries](dictionaries.md)
- [arrays](arrays.md)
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
