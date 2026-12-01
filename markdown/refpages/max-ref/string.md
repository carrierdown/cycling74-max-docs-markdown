# string

**Module:** max · **Category:** String

> Create or duplicate a string object

Create a string, a block of text in memory that is not stored in Max's symbol table.

Because strings are not stored in Max's symbol table, it can be more efficient to work with strings when the text contents change frequently. String objects are also more efficient than symbols for operations like splitting, replacing, substring searching, etc.

**Tags:** string

## Inlets

- **0**: messages in
- **1**: set string value, messages in

## Outlets

- **0**: string out
- **1**: atoms out
- **2**: dumpout

## Arguments

### value `atoms` *(optional)*

initial string value

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

### `int value`

Convert an integer to a string.

Convert an incoming integer to a string, then output the string.

### `float value`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then output the string.

### `list list-value`

Convert a list to a string.

Convert an incoming list to a string, then output the string.

### `anything list-value`

Convert a list to a string.

Convert an incoming list to a string, then output the string.

### `append ARG_NAME_0`

Append a list to the string.

Convert a list to a string, then append it to the currently stored string value.

### `atoms`

Convert the string to a list of atoms.

Separate the string on every space character, then send the list out the middle outlet. Commas and other special characters are escaped. If you want to separate on another character, use `string.tolist`.

### `clear`

Clear the currently stored string value.

After clearing, the contents of the string object will be the empty string.

### `prepend ARG_NAME_0`

Prepend a list to the string.

Convert a list to a string, then add it to the beginninng of the currently stored string value.

### `string ARG_NAME_0`

Copy a string's contents.

The contents of the received string are copied to the internal string. The internal string is not renamed.

## Attributes

### length `(int, get)`

Get the legnth of the string

Get the length of the string.

### name `(symbol, get/set)`

The unique name of the internal string.

Similar to an array, dictionary, or matrix, all string objects have a name. If no name is given, a unique one is assigned automatically. If two string objects share the same name, they also share the same memory, so updating one will update the other.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

TEXT_HERE

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

TEXT_HERE

Default: `1`

## See Also

- [string.append](string.append.md)
- [string.bytes](string.bytes.md)
- [string.change](string.change.md)
- [string.compare](string.compare.md)
- [string.concat](string.concat.md)
- [string.contains](string.contains.md)
- [string.endswith](string.endswith.md)
- [string.frombytes](string.frombytes.md)
- [string.fromsymlist](string.fromsymlist.md)
- [string.fromutf8](string.fromutf8.md)
- [string.index](string.index.md)
- [string.indexof](string.indexof.md)
- [string.iter](string.iter.md)
- [string.length](string.length.md)
- [string.passcmp](string.passcmp.md)
- [string.prepend](string.prepend.md)
- [string.remove](string.remove.md)
- [string.replace](string.replace.md)
- [string.replaceall](string.replaceall.md)
- [string.reverse](string.reverse.md)
- [string.rotate](string.rotate.md)
- [string.slice](string.slice.md)
- [string.split](string.split.md)
- [string.startswith](string.startswith.md)
- [string.substring](string.substring.md)
- [string.toarray](string.toarray.md)
- [string.tolist](string.tolist.md)
- [string.tolower](string.tolower.md)
- [string.tosymbol](string.tosymbol.md)
- [string.toupper](string.toupper.md)
- [string.trim](string.trim.md)
- [string.trimend](string.trimend.md)
- [string.trimstart](string.trimstart.md)
- [string.utf8](string.utf8.md)
