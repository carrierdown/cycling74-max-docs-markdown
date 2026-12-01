# midiselect

**Module:** max · **Category:** MIDI

> Select and interpret raw MIDI data

`midiselect` receives raw MIDI bytes and separates the input stream. MIDI data to be selected for output is set using object attributes. There is a separate data outlet associated with each MIDI data selection attribute. Any input data which is unselected will be sent out the object's eighth outlet.

Note: Due to the nature of the MIDI coding, use of the `ch` attribute is cumulative: *at least one* channel needs to be specified; otherwise, all raw MIDI data will be sent out the 8th outlet.

**Tags:** Max

## Inlets

- **0**: Raw MIDI Data

## Outlets

- **0**: Note-on and Note-off (list: Pitch, Velocity)
- **1**: Poly Key Pressure (list: Key, Value)
- **2**: Control Change (list: Controller Number, Value)
- **3**: Program Change
- **4**: Aftertouch
- **5**: Pitch Bend
- **6**: MIDI Channel
- **7**: Unselected Raw MIDI Data

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Clear partial MIDI messages

Clears the `midiselect` object's memory of any partial MIDI messages received up to that point.

### `int byte`

Evaluate and output MIDI messages

Numbers received in the inlet (usually from a `seq` or `midiin` object) are treated as bytes of a MIDI message. The status byte and the filtering attributes determine the outlet which will be used to output the data bytes.

### `float byte`

Evaluate and output MIDI messages

Floating-point numbers received in the inlet are converted to integer values and treated as bytes of a MIDI message. The status byte and the filtering attributes determine the outlet which will be used to output the data bytes.

## Attributes

### bend `(int, get/set)`

*Select Pitch Bend*

Pitch bend select

When then `bend` attribute is set to 1, `Pitch Bend` information is sent out the 6th outlet, otherwise the `Pitch Bend` is sent out the 8th outlet as `raw MIDI Data`.

Default: `0`

### ch `(atom, size 16, get/set)`

*Selected Channel(s)*

Channel(s) select

The `ch` attribute allows you to specify which MIDI input `channels` will be selected. While you can choose input from all channels by instantiating the `midiselect` object the the argument `@ch all`, you can also select specific channels (e.g., the argument `@ch 1 3 5` will only select MIDI information on the first, third and fifth channels).

### ctl `(atom, size 128, get/set)`

*Control Change(s) to Be Selected*

Controller change(s) select

The `ctl` attribute allows you to specify which MIDI `controller` messages will be selected. By default, no `controlers` are selected. You can select specific controlers to be filtered (e.g., the argument `@ctl 7 9 64` will select the controler 7 (Volume), 9 (Pan), 64 (Sustain Pedal)). To select all controllers, use the argument `@ctl all`. To select no controllers (the default), use `@ctl none`.

### hires `(int, get/set)`

*High-resolution Pitch Bend*

High-resolution Pitch Bend

An integer in the range 0 - 2 sets the range used for pitch bend messages by the `midiparse` object.

Default: `0`

Values:
- `Off (0-127)` — Standard 8-bit MIDI pitch bend range (default)
- `Float (-1 to 1)` — Uses pitch bend messages in the audio signal range
- `14-bit Fixed (-8192 to 8191)` — Standard 14-bit MIDI high resolution pitch bend range

### note `(atom, size 128, get/set)`

*Note(s) to Be Selected*

Note(s) select

The `note` attribute allows you to specify which MIDI `note` messages will be selected. By default, no `notes` are selected. You can select specific notes to be filtered (e.g., `@note 60 64 67` will select the C4, E4, G4 notes). To select all notes, use the argument `@note all`. To select no notes (the default), use `@note none`.

### pgm `(int, get/set)`

*Select Program Changes*

Program change select

When then `pgm` attribute is set to 1, `Program Change` information is sent out the 4th outlet. Otherwise, the `Program Change` is sent out the 8th outlet as `raw MIDI Data`.

Default: `0`

### poly `(atom, size 128, get/set)`

*Poly Pressure Note(s) to Be Selected*

Poly pressure Note(s) select

The `poly` attribute allows you to specify which MIDI `poly pressure` will be selected. By default, no `poly pressure` is selected. You can select specific notes to be filtered (e.g., `@poly 60 64 67` will select the C4, E4, G4 notes). To select all the notes, use the argument `@poly all`. To select no notes (the default) use `@poly none`.

### touch `(int, get/set)`

*Select After Touch*

Aftertouch select

When then `touch` attribute is set to 1, `After touch` data is sent out the 5th outlet. Otherwise, the `Aftertouch` is sent out the 8th outlet as `raw MIDI Data`.

Default: `0`

## See Also

- [midiparse](midiparse.md)
- [borax](borax.md)
- [midiformat](midiformat.md)
- [midiin](midiin.md)
- [midiinfo](midiinfo.md)
