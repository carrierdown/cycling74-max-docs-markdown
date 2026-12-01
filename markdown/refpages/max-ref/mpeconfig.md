# mpeconfig

**Module:** Max · **Category:** MIDI

> Configure a MIDI device that supports Multidimensional Polyphonic Expression (MPE) messages

The `mpeconfig` object is used to set up and configure zones for interpreting incoming MIDI to MPE devices.

**Tags:** TEXT_HERE

## Inlets

- **0**: MPE Configuration Messages

## Outlets

- **0**: MIDI Output
  Out left outlet: MIDI messages are sent out as individual bytes.
- **1**: midievent Message Output
  Out right outlet: A formatted `midievent` message for use with the `vst~` object.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Define a zone

The `bang` message causes a zone to be defined based on the current settings of `masterchan` and `chanrange`. You can have a maximum of 7 zones.

### `clear`

Clear all zones

The `clear` message clears all currently configured zones and returns them to their default state.

### `createzone master-channel note-bend-range`

Single-step zone definition

The word `createzone`, followed by a list of two integers that define the Master channel and the Note bend range, will define a zone. No `bang` message is required when using this message. You can have a maximum of 7 zones configured in any way you wish amongst the 16 channels.

### `masterbendrange max-bend-range`

Set the master bend range

The word `masterbendrange`, followed by an integer that specifies the maximum pitch bend range in semitones, will set the pitch bend range for all zones. that define the Master channel and the Note bend range, will define a zone. No `bang` message is required when using this message.

### `notebendrange max-bend-range`

Set the note bend range for a master channel

The word `notebandrange`, followed by an integer that specifies the maximum pitch bend range in semitones, will set the pitch bend range for a specified master channel. **Note:** If no master channel is set using a `@masterchan` attribute, the `notebandrange` message must always be preceded by a `masterchan` message to select a master channel, and followed by a `bang` message to define the zone.

## Attributes

### chanrange `(int, get/set)`

*Channel Range*

Channel Range

The channel range specifies the number of channels following the zone master channel. (e.g. `masterchannel 1, chanrage 15` will be all 16 channels, and `masterchannel 1, chanrange 5` will be master channel 1 and the zone will run until the end of channel 6).

Default: `15`

### masterchan `(int, get/set)`

*Zone Master Channel*

Zone Master Channel

The zone master channel specifies the first channel for the currently defined zone.

Default: `1`

## See Also

- [midiin](midiin.md)
- [midiformat](midiformat.md)
- [midiparse](midiparse.md)
- [mpeformat](mpeformat.md)
- [mpeparse](mpeparse.md)
- [polymidiin](polymidiin.md)
