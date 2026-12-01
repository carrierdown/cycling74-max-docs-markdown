# fontlist

**Module:** max · **Category:** Files, System

> List system fonts

Outputs a list of system fonts and, optionally, their system identification numbers. Optionally filters the list by font-family.

**Tags:** Max, Files, System

## Inlets

- **0**: bang to output font list

## Outlets

- **0**: connect to an umenu object

## Arguments

### font-type `symbol` *(optional)*

Font types to display

Font types (see above) may be used as arguments to specify font types the `fontlist` object will recognize.

## Messages

### `bang`

Output available fonts

Sends the names of all currently installed fonts out the `fontlist` object's outlet as a series of messages. The messages are formatted for use by the `umenu` menu display objects. The list begins with a single line containing the message `clear`, followed by single line messages in the form append font-name.

## See Also

- [umenu](umenu.md)
