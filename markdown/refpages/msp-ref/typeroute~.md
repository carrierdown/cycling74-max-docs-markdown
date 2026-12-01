# typeroute~

**Module:** msp · **Category:** MSP Routing

> Route input based on the type of data received

`typeroute~` directs input based on the type of data received.

**Tags:** MSP

## Inlets

- **0**: Input
  Any kind of message or data, including signals.

## Outlets

- **0** (signal): (signal) An audio signal, if the input type is an audio signal
- **1** (bang): (bang) A bang, if the input type is a bang
- **2** (int): (int) An int, if the input type is an int
- **3** (float): (float) A float, if the input type is a float
- **4** (symbol): (symbol) A symbol, if the input type is a symbol
- **5** (list): (list) A list, if the input type is a list

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Message to be routed by type

A message to be routed by type.

### `int`

Message to be routed by type

A message to be routed by type.

### `float`

Message to be routed by type

A message to be routed by type.

### `list`

Message to be routed by type

A message to be routed by type.

### `anything`

Message to be routed by type

A message to be routed by type.

### `signal`

Message to be routed by type

A message to be routed by type.

## See Also

- [route](route.md)
- [select](select.md)
