# jit.net.recv

**Module:** jit · **Category:** Jitter Networking

> Receive matrices from a `jit.net.send` object via TCP/IP

Use `jit.net.recv` to output matrices and messages sent over a network connection by `jit.net.send`.

**Tags:** Jitter, Jitter Networking

## Inlets

- **0**:

## Outlets

- **0**: out
- **1**: dumpout
- **2**: dumpout

## Messages

### `getmatrix`

Retrieve the next incoming matrix

Retrieves the next incoming matrix. This message is only useful when used in conjunction with Javascript, Java, and C.

### `getmessage`

Retrieve the next incoming message

Retrieves the next incoming message. This message is only useful when used in conjunction with Javascript, Java, and C.

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `summary`

## Attributes

### connected `(int, get/set)`

*Connected*

Connection status

Whether or not the object is currently connected to a `jit.net.send` client.

### ip `(symbol, get/set)`

*IP Address*

IP address to monitor

The IP address to monitor for incoming connections (default = ANY)

### port `(int, get/set)`

*Port*

Port number to monitor

The port to monitor for incoming connections (default = 7474)

## See Also

- [jit.broadcast](jit.broadcast.md)
- [jit.net.send](jit.net.send.md)
- [jit.qt.broadcast](jit.qt.broadcast.md)
