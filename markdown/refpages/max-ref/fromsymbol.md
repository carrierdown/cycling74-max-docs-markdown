# fromsymbol

**Module:** max · **Category:** Messages

> Convert a symbol into numbers/messages

`fromsymbol` will take the individual characters in a symbol and convert them from a symbol back to numbers/messages.

**Tags:** Max, Messages

## Inlets

- **0**: Symbol Input to be Analyzed

## Outlets

- **0**: Input Converted from Symbol

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Convert bang to message

The word `bang` sent as a part of a symbol will be converted to a message. The message `bang` will simply pass through to the output.

### `int value`

Pass integer to output

Any integer will simply pass through to the output.

### `float value`

Pass float to output

Any float will simply pass through to the output.

### `anything any symbol`

Convert symbol to numbers/messages

Any symbol will be converted to numbers/messages.

## Attributes

### separator `(symbol, get/set)`

*Separator*

Separator

Define the separator character or symbol to be used when converting the symbol to a message. The default separator is a space.

Default: `nothing`

## See Also

- [regexp](regexp.md)
- [sprintf](sprintf.md)
- [tosymbol](tosymbol.md)
- [zl](zl.md)
