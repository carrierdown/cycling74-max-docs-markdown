# getattr

**Module:** max · **Category:** Control

> Query object attributes

Provides a user interface to query attribute values from an object. You can also retrieve a list of all available attributes for the attached object.

**Tags:** TEXT_HERE

## Inlets

- **0**: Message in

## Outlets

- **0**: Attribute Value
- **1**: Connect to An Object
- **2**: dumpout

## Arguments

### attribute `symbol` *(optional)*

The attribute to access

## Messages

### `bang`

Retrieve the current value

Queries the connected object and outputs the current value for the selected attribute.

### `getattrlist`

Retrieve all available attributes

Dumps all of the available attributes out the rightmost outlet. The list of attributes is prefaced by the work "attrlist", and can be used to load a menu or verify input.

## Attributes

### attr `(symbol, get/set)`

*Attribute*

Accessed attribute

The attribute to be accessed

### listen `(int, get/set)`

*Listen to Value Changes*

Active listening flag

When set to "1", outputs the current attribute value whenever it changes.

### prefix `(int, get/set)`

*Prefix Output*

Add a prefix to the output

Adds the attribute name as a prefix to all output values.

## See Also

- [attrui](attrui.md)
