# ftom

**Module:** max · **Category:** Math

> Convert frequency to a MIDI note number

`ftom` converts frequency to MIDI note numbers

**Tags:** Max, math, MIDI

## Inlets

- **0**: Frequency In

## Outlets

- **0**: MIDI Note Number Out

## Arguments

### format `float` *(optional)*

Float output

If a float value is present, the `ftom` object outputs floating-point values with fractional parts. By default, it outputs whole number values.

## Messages

### `int frequency`

Convert frequency to MIDI note number

Outputs the MIDI note number (from 0 to 127) corresponding to the frequency

### `float frequency`

Convert frequency to MIDI note number

Outputs the MIDI note number (from 0 to 127) corresponding to the frequency

### `list list of frequencies`

Convert frequencies to MIDI note numbers

Outputs a list of MIDI note numbers (from 0 to 127) corresponding to the frequencies in the input list

## Attributes

### base `(float, get/set)`

*Base Frequency*

Base frequency

Sets the "base frequency" used when converting frequency values (e.g., A = 440.). The default is 440.

### map `(atom, get/set)`

*Keyboard Map*

Keyboard Map

A set of values for a keyboard map in Scala format: Size of map; the pattern repeats every so many keys (example: 12) First MIDI note number to retune (example: 0) Last MIDI note number to retune (example: 127) Middle note where the first entry of the mapping is mapped to (example: 60) Reference note for which frequency is given (example: 69) Frequency for reference note, as a float (example: 440.0) Frequency for reference note, as a float (example: 440.0) Scale degree to consider as formal octave, determines difference in pitch between adjacent mapping patterns (example: 12) Mapping (example: 0 1 2 3 4 5 6 7 8 9 10 11) Note: to indicate an unmapped key, you can use either an "x" or "-1". At the end of the list, unmapped keys may be left out. For more information about keyboard mappings, visit [the Scala documentation.](https://www.huygens-fokker.org/scala/help.htm#mappings)

### mapname `(symbol, get/set)`

*Keyboard Map File*

Keyboard Map File

The name of a valid keyboard map file in Scala format that has been saved in Max's search path will cause `ftom` to use that mapping. The file extension (.kbm) can be omitted. For more information about keyboard mappings, visit [the Scala documentation.](https://www.huygens-fokker.org/scala/help.htm#mappings)

### mid `(int, get/set)`

*Middle Note Number*

Middle Note Number

The note number where a Scala scale begins (default 60).

### ref `(int, get/set)`

*Reference Note Number*

Reference Note Number

The MIDI note number assigned to the base frequency (default 69).

### round `(int, get/set)`

*Round Output*

Round Output

When `round` is non-zero, `ftom` outputs the closest whole MIDI note number value for the frequency it receives. Otherwise if in float mode, `ftom` outputs a number with a fractional part corresponding to the distance between the two closest MIDI note numbers. If `ftom` is in int output mode, it outputs the MIDI note number at or below the input frequency value. Example: in int mode with other attributes at their default values, 439 would output 69 when `round` is enabled and 68 when `round` disabled. 439 is closest to 440 Hz (MIDI note number 69).

### scale `(atom, get/set)`

*Scale Data*

Scale Data

A set of values, given as a list, for a scale described using the Scala format. The first value is the count of notes, followed either by floats defining a value in cents (example: 579.47057) or a ratio of two ints (example: 5/4). For more information, see [the Scala documentation.](https://www.huygens-fokker.org/scala/scl_format.html)

### scalename `(symbol, get/set)`

*Scale Name*

Scale Name

A valid scale name from the [Scala archive](https://www.huygens-fokker.org/docs/scalesdir.txt), will cause `ftom` to use the tuning described in that scale for its frequency to MIDI conversion. For this purposes of this attribute, the file extension (.scl) can be omitted.

## See Also

- [expr](expr.md)
- [ftom~](ftom~.md)
- [mtof](mtof.md)
