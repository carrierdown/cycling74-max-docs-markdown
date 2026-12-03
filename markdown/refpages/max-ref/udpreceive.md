# udpreceive

**Module:** max · **Category:** Devices

> Receive messages over a network

Receives messages transmitted over a network using the User Datagram Protocol (UDP).

**Tags:** Max, Devices

## Inlets

- **0**: messages in

## Outlets

- **0**: data out

## Arguments

### port `int`

Local network port

Specifies the local port that the `udpreceive` object will use to listen for incoming messages.

### full-packet `symbol` *(optional)*

Full packet mode

The `udpreceive` object and its counterpart the `udpsend` object provide support for third-party Max objects that work with the Open Sound Control (OSC) protocol developed by the Center for New Music and Audio Technologies (CNMAT) at the University of California, Berkeley. An optional symbol argument (it can be any symbol) specifies that the `udpreceive` object should pass on UDP buffers as OSC 'FullPacket' messages instead of decoding them and outputting them as Max messages.

## Messages

### `maxqueuesize maximum`

Set maximum queue size

The word `maxqueuesize`, followed by an integer, sets the maximum number of incoming messages that can be in the queue at any given time (default=512). The work queue will grow as needed until this maximum limit is reached. In high-traffic or high-speed situations, you may need to increase the maximum queue size to avoid dropped messages.

## Attributes

### active `(int, get/set)`

*Active*

Active

When enabled (default), messages are received on the observed `port`. When disabled, the object is functionally detached from the port and won't output data arriving there.

Default: `1`

### defer `(int, get/set)`

*Defer*

Low-priority queueing

When enabled, messages are sent out on the low-priority queue instead of the scheduler thread. Especially in Max for Live, this can reduce the chances of audio glitches and dropouts.

Default: `0`

### outputformat `(symbol, get/set)`

*Output Format*

Output Format

How the `udpreceive` object outputs data.

Default: `message`

Values:
- `message` — TEXT_HERE
- `osc_packet` — TEXT_HERE
- `fullpacket` — TEXT_HERE
- `rawbytes` — TEXT_HERE

### port `(int, get/set)`

*Port Number (1 - 65535)*

Port Number (1 - 65535)

Sets the local port that the `udpreceive` object will use to listen for incoming messages.

Default: `7374`

### quiet `(int, get/set)`

*Quiet*

Quiet

When enabled, status notifications to the Max Console are suppressed.

### usestring `(int, get/set)`

*Output String Data As String Object*

Output String Data As String Object

When enabled, string data will be output as a string object, bypassing Max's symbol table.

Default: `0`

## See Also

- [udpsend](udpsend.md)
