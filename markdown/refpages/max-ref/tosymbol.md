# tosymbol

**Module:** max · **Category:** Messages

> Convert messages, numbers, or lists to a single symbol

`tosymbol` accepts any message, number, or list, and converts it into a single symbol. The symbol has a maximum length of 2048 characters.

**Tags:** Max, Messages

## Inlets

- **0**: Input to be Symbolized

## Outlets

- **0**: The Input, as a Symbol

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Converts any input to a single symbol

See the `anything` listing

### `int input`

Converts any input to a single symbol

See the `anything` listing

### `float input`

Converts any input to a single symbol

See the `anything` listing

### `list input`

Converts any input to a single symbol

See the `anything` listing

### `anything input-for-conversion`

Converts any input to a single symbol

The `tosymbol` object accepts any message, number, or list for an input, and sends a single symbol out its output. The symbol can have a maximum length of 2048 characters.

## Attributes

### separator `(symbol, get/set)`

*Separator*

Specifies the separator character or symbol to be used when concatenating.

Specifies the separator character or symbol to be used when concatenating. The message `separator` with no arguments removes all spaces when creating a symbol (e.g., `1 2 3 4` becomes `1234`). When used with slash or colon separators, the `separator` attribute can be used to construct pathnames (e.g., `./patches myjunk myfile` becomes `./patches/myjunk/myfile`). The default separator is a space.

## See Also

- [conformpath](conformpath.md)
- [fromsymbol](fromsymbol.md)
- [regexp](regexp.md)
- [zl](zl.md)
