# jit.net.send

**Module:** jit · **Category:** Jitter Networking

> Send matrices to a `jit.net.recv` object via TCP/IP

Use `jit.net.send` to send matrices and messages over a network connection to an instance of `jit.net.recv`.

**Tags:** Jitter, Jitter Networking

## Inlets

- **0**: in
- **1**:

## Outlets

- **0**: dumpout

## Messages

### `int`

Send numbers to a connected `jit.net.recv` object.

Any number sent in the object's right inlet is output by the middle outlet of the connected `jit.net.recv`.

### `float`

Send numbers to a connected `jit.net.recv` object.

Any number sent in the object's right inlet is output by the middle outlet of the connected `jit.net.recv`.

### `list`

Send data to a connected `jit.net.recv` object.

Any message sent in the object's right inlet is output by the middle outlet of the connected `jit.net.recv`.

### `anything matrix-name`

Send data to a connected `jit.net.recv` object.

Any message sent in the object's right inlet is output by the middle outlet of the connected `jit.net.recv`.

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### connected `(int, get/set)`

*Connected*

Server connect flag

Whether or not the object is currently connected to a `jit.net.recv` server.

### host `(symbol, get/set)`

*Host*

Domain name to connect with

The domain name to form a connection with (default = localhost)

### ip `(symbol, get/set)`

*IP Address*

IP address to connect with

The IP address to form a connection with (default = 127.0.0.1, the local loopback)

### latency `(float, get/set)`

*Latency*

Estimated current latency

An estimate of the time between a matrix being input to the `jit.net.send` object and being output from the corresponding `jit.net.recv`.

### nagle `(int, get/set)`

*Nagle*

Nagle's algorithm flag

Toggles the use of Nagle's algorithm flag (default is 0/off). Improves network efficiency for small packet sizes, though at the possible expense of latency.

### port `(int, get/set)`

*Port*

Port for connection

The port to use when creating the connection (default = 7474)

### report `(int, get/set)`

*Report*

Connection reporting enable

Toggles the report connected flag (default is 1/on). When enabled, the `jit.net.recv` object will report connection information out the dumpout outlet.

## See Also

- [jit.broadcast](jit.broadcast.md)
- [jit.net.recv](jit.net.recv.md)
- [jit.qt.broadcast](jit.qt.broadcast.md)
