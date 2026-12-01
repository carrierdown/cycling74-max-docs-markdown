# xbendin

**Module:** max · **Category:** MIDI

> Interpret extra precision MIDI pitch bend values

Acts as a 14-bit pitch bend filter/processor and [xbendin2](xbendin) serves as a 2-byte pitch bend filter/processor.

**Tags:** Max, MIDI

## Inlets

- **0**: Raw MIDI Bytes From midiin

## Outlets

- **0**: MSB of Pitch Bend
- **1**: LSB of Pitch Bend

## Arguments

### channel `int` *(optional)*

MIDI channel

The number specifies a MIDI channel on which to recognize pitch bend messages. If there is no argument, `xbendin` recognizes pitch bend messages on all channels, and the channel number is sent out the extra outlet on the right.

### xbendin2 `symbol` *(optional)*

Additional outlet

Normally, `xbendin` sends pitch bend values out the left outlet as 14-bit values. If the object is called [xbendin2](xbendin), however, there will be an additional outlet. The most significant data byte of the message is sent out the leftmost outlet, and the least significant data byte is sent out the second outlet.

## Messages

### `int input`

Evaluate as pitch bend data

The numbers are individual bytes of a MIDI message stream, received from an object such as `midiin` or `seq`. MIDI pitch bend messages are recognized by `xbendin`, and the pitch bend data is sent out in full precision.

## See Also

- [bendin](bendin.md)
- [midiin](midiin.md)
- [xbendout](xbendout.md)
