# udpsend

**Module:** max · **Category:** Devices

> Send messages over a network

Transmits messages over a network using the User Datagram Protocol (UDP).

**Tags:** Max, Devices

## Arguments

### host `symbol`

Destination host ID

Specifies the host destination to which messages will be sent over a network. Host destinations can be specified either by name (e.g., localhost) or by IP address (e.g., 127.0.0.1).

### port `int`

Destination network port

Specifies the remote port that the `udpsend` object will use when sending messages.

## Messages

### `bang`

Send the message via UDP

Sends the `bang` message over the network using UDP.

### `int message`

Send the message via UDP

Sends an `int` message over the network using UDP.

### `float message`

Send the message via UDP

Sends a `float` message over the network using UDP.

### `list message`

Send the message via UDP

Sends a `list` message over the network using UDP.

### `anything message`

Send the message via UDP

Sends the given message over the network using UDP.

### `FullPacket behavior number`

Set full packet mode

The `udpsend` object and its counterpart the `udpreceive` object provide support for third-party Max objects that work with the Open Sound Control (OSC) protocol developed by the Center for New Music and Audio Technologies (CNMAT) at the University of California, Berkeley. The `FullPacket` message toggles support for the 'FullPacket' message used by the CNMAT Open Sound Control externals or the Max `udpreceive` object--when set, the `udpsend` object will send UDP buffers in the form of OSC 'FullPacket' messages.

### `host host`

Set the destination host

The word `host`, followed by a symbol, specifies the host destination to which messages will be sent. Host destinations can be specified either by name (e.g., localhost) or by IP address (e.g., 127.0.0.1).

### `maxpacketsize maximum`

Set maximum packet size

The word `maxpacketsize`, followed by an integer, sets the size, in bytes, of the largest UDP packet that you can send (default=5096). Since this value is related to the largest Max message you can possibly send, you may need to increase this value if you are sending very long Max messages.

### `maxqueuesize maximum`

Set maximum message queue size

The word `maxqueuesize`, followed by an integer, sets the maximum number of incoming messages that can be in the queue at any given time (default=512). The work queue will grow as needed until this maximum limit is reached. In high-traffic or high-speed situations, you may need to increase the maximum queue size to avoid dropped messages.

### `osc_packet ARG_NAME_0`

TEXT_HERE

### `port port`

Set the destination port

The word `port`, followed by a number, specifies the remote port that the `udpsend` object will use to send outgoing messages.

### `rawbytes ARG_NAME_0`

TEXT_HERE

## See Also

- [udpreceive](udpreceive.md)
