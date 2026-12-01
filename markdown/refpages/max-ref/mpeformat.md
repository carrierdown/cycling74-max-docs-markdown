# mpeformat

**Module:** max · **Category:** MIDI

> Prepare data in the form of a Multidimensional Polyphonic Expression (MPE) MIDI message

Numbers received in the inlets from `midiformat` objects are routed as MPE-compatible MIDI messages. In addition, the object outputs `mpeevent` messages for use with instruments hosted by the `vst~` object.

**Tags:** TEXT_HERE

## Inlets

- **0**: MIDI Input (Zone Master Channel)
- **1**: MIDI Input (for MIDI Output Channel 2)
- **2**: MIDI Input (for MIDI Output Channel 3)
- **3**: MIDI Input (for MIDI Output Channel 4)
- **4**: MIDI Input (for MIDI Output Channel 5)
- **5**: MIDI Input (for MIDI Output Channel 6)
- **6**: MIDI Input (for MIDI Output Channel 7)
- **7**: MIDI Input (for MIDI Output Channel 8)
- **8**: MIDI Input (for MIDI Output Channel 9)
- **9**: MIDI Input (for MIDI Output Channel 10)
- **10**: MIDI Input (for MIDI Output Channel 11)
- **11**: MIDI Input (for MIDI Output Channel 12)
- **12**: MIDI Input (for MIDI Output Channel 13)
- **13**: MIDI Input (for MIDI Output Channel 14)
- **14**: MIDI Input (for MIDI Output Channel 15)
- **15**: MIDI Input (for MIDI Output Channel 16)

## Outlets

- **0**: MIDI Output
  Out left outlet: MIDI messages are sent out as individual bytes.
- **1**: mpeevent Message Output
  Out rightmost outlet: The MPE Event Message. The MPE event message is a list composed of the symbol mpeevent, followed by 6 integers which specify the Zone Master Channel, Zone Index, Voice Number, Channel Number, MIDI Message Number, and Data. This message can be sent to a patch encapsulated in a `poly~` object using the `polymidiin` object.

## Arguments

### channels `int`

Number of MIDI input channels

An argument can be used to set the number of MIDI input channels. The number of inlets will be one more than the argument value, since the leftmost inlet is a global MIDI input. If no argument is specified, one Zone Master Channel input and 15 channel inputs will be created.

## Messages

### `bang`

`bang` message to the leftmost inlet will send out the MPE configuration message for the current state of this object out the `mpeformat` object's left outlet.

TEXT_HERE

### `int byte`

MIDI message data

Numbers received in the other inlets are used as data for MIDI messages and routed to the input channel corresponding to the inlet.

### `float byte`

Converted to `int`.

TEXT_HERE

### `midievent ARG_NAME_0`

MIDI event message

In any inlet: The MIDI Event Message. The message is a list composed of the symbol `midievent`, followed by a list of integers which specify the MIDI event type and value.

### `mpeevent MPE message`

MPE MIDI event message

In any inlet: The MPE event message is a list composed of the symbol `mpeevent`, followed by 6 integers which specify the Zone Master Channel, Zone Index, Voice Number, Channel Number, MIDI Message Number, and Data.

### `reset`

Reset input channel/global

The message `reset` resets an individual voice (if received in a voice inlet) or all voices (if received in the leftmost inlet).

## Attributes

### chanrange `(int, get/set)`

*Channel Range*

Channel Range

The channel range specifies the number of channels following the Zone Master Channel (15 by default. `masterchannel 1, chanrage 15` will be all 16 channels, and `masterchannel 1, chanrange 5` will be master channel 1 and the zone will run until the end of channel 6). The default value of the attribute is the same value as the first argument to the `mpeformat` object (i.e. the number of input channels). If you set the attribute's value as an argument (e.g. `@chanrange 4`, you will set the number of inlets the object has, as well. Note: You can set this attribute to a value between 1 and the Channel range if this change only effects the config MIDI message received from a `mpeconfig` object.

Default: `1`

### masterchan `(int, get/set)`

*Zone Master Channel*

Master MIDI Channel

Sets the first MIDI channel to be addressed. All other channels number from there.

Default: `1`

### zone `(int, get/set)`

*Zone ID*

Zone ID

Sets the MPE MIDI Zone ID.

Default: `1`

## See Also

- [midiformat](midiformat.md)
- [midiin](midiin.md)
- [midiparse](midiparse.md)
- [mpeconfig](mpeconfig.md)
- [mpeparse](mpeparse.md)
- [polymidiin](polymidiin.md)
