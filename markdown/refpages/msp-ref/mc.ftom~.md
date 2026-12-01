# mc.ftom~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Convert frequency to MIDI note numbers at signal-rate (multichannel)

Use `ftom~` to convert frequency to MIDI note numbers at signal rate

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): Frequency in Hz

## Outlets

- **0** (signal): Floating-point MIDI Note Number

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `signal`

Convert frequency to MIDI note number

Outputs the MIDI note number (from 0 to 127) corresponding to the input frequency

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### base `(float, get/set)`

*Base Frequency*

Base frequency for conversion

Sets the "base frequency" used when converting frequency values (e.g., A = 440.). The default is 440.

### map `(atom, get/set)`

*Keyboard Map*

Keyboard Map

A set of values for a keyboard map in Scala format: Size of map; the pattern repeats every so many keys (example: 12) First MIDI note number to retune (example: 0) Last MIDI note number to retune (example: 127) Middle note where the first entry of the mapping is mapped to (example: 60) Reference note for which frequency is given (example: 69) Frequency for reference note, as a float (example: 440.0) Frequency for reference note, as a float (example: 440.0) Scale degree to consider as formal octave, determines difference in pitch between adjacent mapping patterns (example: 12) Mapping (example: 0 1 2 3 4 5 6 7 8 9 10 11) Note: to indicate an unmapped key, you can use either an "x" or "-1". At the end of the list, unmapped keys may be left out. For more information about mappings, visit [the Scala documentation.](https://www.huygens-fokker.org/scala/help.htm#mappings)

### mapname `(symbol, get/set)`

*Keyboard Map File*

Keyboard Map File

The name of a valid keyboard map file in Scala format that has been saved in Max's search path will cause `ftom~` to use that mapping. The file extension (.kbm) can be omitted. For more information about keyboard mappings, visit [the Scala documentation.](https://www.huygens-fokker.org/scala/help.htm#mappings)

### mid `(int, get/set)`

*Middle Note Number*

Middle Note Number

The note number where a Scala scale begins (default 60).

### ref `(int, get/set)`

*Reference Note Number*

Reference Note Number

The MIDI note number assigned to the base frequency (default 69).

### scale `(atom, get/set)`

*Scale Data*

Scale Data

A set of values, given as a list, for a scale described using the Scala format. The first value is the count of notes, followed either by floats defining a value in cents (example: 579.47057) or a ratio of two ints (example: 5/4). For more information, see the [the Scala documentation.](https://www.huygens-fokker.org/scala/scl_format.html)

### scalename `(symbol, get/set)`

*Scale Name*

Scale Name

A valid scale name from the [Scala archive](https://www.huygens-fokker.org/docs/scalesdir.txt), will cause `ftom~` to use the tuning described in that scale for its frequency to MIDI conversion. For this purposes of this attribute, the file extension (.scl) can be omitted.

## See Also

- [expr](expr.md)
- [ftom](ftom.md)
- [mtof](mtof.md)
- [mtof~](mtof~.md)
