# bangbang

**Module:** max · **Category:** Right-to-Left

> Output a bang from many outlets

Outputs `bang` messages out of each outlet (in right-to-left order) when it receives any input. The number of outlets is determined by an argument.

**Tags:** Max, Right-to-Left

## Inlets

- **0**: Any Message, Repeated as One or More bangs

## Outlets

- **0**: Last bang Output
- **1**: First bang Output

## Arguments

### outlets `number` *(optional)*

Define the number of outlets

Sets the number of outlets. The number of outlets can be any number between 1 and 40. Floats are converted to ints.

## Messages

### `bang`

Send `bang` out all outlets

Causes a `bang` to be sent out all outlets in right-to-left order.

### `int input`

Send `bang` out all outlets

Causes a `bang` to be sent out all outlets in right-to-left order.

### `float input`

Send `bang` out all outlets

Causes a `bang` to be sent out all outlets in right-to-left order.

### `anything input`

Send `bang` out all outlets

Causes a `bang` to be sent out all outlets in right-to-left order.

## See Also

- [button](button.md)
- [jstrigger](jstrigger.md)
- [trigger](trigger.md)
