# xbendout

**Module:** max · **Category:** MIDI

> Format extra precision MIDI pitch bend messages

Formats messages which occupy both bytes of the MIDI pitch bend message. [xbendout2](xbendout) allows you to send the pitch bend data as two bytes from 0-127.

**Tags:** Max, MIDI

## Inlets

- **0**: MSB of Pitch Bend
- **1**: LSB of Pitch Bend

## Outlets

- **0**: Raw MIDI Bytes to midiout

## Arguments

### xbendout2 `symbol`

Add extra inlet

If the object is called [xbendout2](xbendout), there will be three inlets. The most significant byte of the pitch bend message is received in the left inlet, and the least significant (extra precision) byte is received in the middle inlet.

### channel `int` *(optional)*

MIDI channel

The number sets an initial value for the MIDI channel of the pitch bend messages. If there is no argument, the initial channel number is `1`.

## Messages

### `bang`

Output most recent value

Sends out a MIDI pitch bend message using the numbers currently stored in `xbendout`.

### `int input`

Send 14-bit pitch bend value

The number is a 14-bit pitch bend value to be formatted into a complete MIDI pitch bend message by `xbendout`.

### `in1 channel`

Set the MIDI output channel

In right inlet: The number is stored as the MIDI channel for the pitch bend message sent out by `xbendout`. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### `in2 channel`

Set MIDI output channel

The number is stored as the MIDI channel for the pitch bend message sent out by `xbendout`. Channel numbers greater than 16 will be wrapped around to stay within the 1-16 range.

### `list value channel`

Input both values, send pitch bend data

The first number is a 14-bit pitch bend value, and the second number is the channel. Both numbers are stored and are formatted into a MIDI pitch bend message which is sent out the outlet.

## See Also

- [bendout](bendout.md)
- [midiout](midiout.md)
- [xbendin](xbendin.md)
