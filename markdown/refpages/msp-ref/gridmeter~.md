# gridmeter~

**Module:** msp · **Category:** MSP U/I

> Display signal levels as brightness

The `gridmeter~` object displays the RMS levels of multiple signals (usually from a multichannel Max object) as brightness, and will indicate the presence or absence of an input signal.

**Tags:** TEXT_HERE

## Inlets

- **0** (multi-channel signal): Input
  MC audio signal input

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int ARG_NAME_0`

Integer number input

Sets the amount of active grid cells

### `float ARG_NAME_0`

Floating number input

Sets the amount of active grid cells

### `list ARG_NAME_0`

List input

Sets the grid cells state

### `(mouse)`

Mouse over grid and click

Mousing over the grid and clicking disables a meter cell

### `mute ARG_NAME_0`

A mute message

A mute 1 or Mute 0 sets the selected gridmeter cell On or Off

### `muteall ARG_NAME_0`

TEXT_HERE

A mute 1 or Mute 0 sets the entire gridmeter On or Off

### `signal`

audio input signal

Any MC audio signal into the input

### `solo ARG_NAME_0`

Solo any channel/cell of the gridmeter

Use the message solo followed by the number of the channel/cell you would like to solo

## Attributes

### attack `(float, get/set)`

*Attack Time*

Attack Time

Sets the meter's attack time in milliseconds

Default: `300.`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color

### cellheight `(int, get/set)`

*Meter Height*

Meter Height

Sets the meter cell height in pixels

Default: `12`

### cellwidth `(int, get/set)`

*Meter Width*

Meter Width

Sets the meter cell width in pixels

Default: `16`

### color `(float, size 4, get/set)`

*Meter Color*

Meter Color

Sets the Meter color

### columns `(int, get/set)`

*Max Columns*

Max Columns

Sets the maximum number of columns

Default: `8`

### contrast `(float, get/set)`

*Contrast*

Contrast

Sets the brightness range of the signal level (default 0.5). The range of the `contrast` attribute is 0.1 - 0.9.

Default: `0.7`

### dividersize `(int, get/set)`

*Divider Size*

Divider Size

Sets the size, in pixels, of the horizontal and vertical dividers that separate the meters.

Default: `2`

### elementcolor `(float, size 4, get/set)`

*Empty Color*

Empty Color

Sets the color of each indicator when no signal is present

### hotcolor `(float, size 4, get/set)`

*Hot Color*

Hot Color

Sets the color displayed when the signal value exceeds 0 dB

Default: `0.86275 0.39126 0.39126 1.`

### interval `(float, get/set)`

*Update Interval*

Polling Interval

Sets the signal polling interval in milliseconds

Default: `20.`

### range `(float, get/set)`

*dB Range*

dB Range

Sets the displayed dB range; larger values can decrease the color contrast.

Default: `60.`

### release `(float, get/set)`

*Release Time*

Release Time

Sets the meter's release time in milliseconds

Default: `300.`

### shape `(int, get/set)`

*Meter Shape*

Meter Shape

Sets the shape of the meter cells

Default: `0`

Values:
- `Square` — Rectangular shape
- `Round` — Round or ellipse chape

### style `(symbol, get/set)`

*Style*

Style

Sets the style to be used for the `gridmeter~` display.

## See Also

- [average~](average~.md)
- [levelmeter~](levelmeter~.md)
- [live.meter~](live.meter~.md)
- [meter~](meter~.md)
- [scope~](scope~.md)
