# spectroscope~

**Module:** msp · **Category:** MSP U/I

> Signal spectrogram or sonogram

`spectroscope~` serves as a visual spectrogram or sonogram interface for the analysis of signals.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (signal): Input signal
- **1** (signal): Imaginary Signal (Inside pfft~)

## Outlets

- **0**: undefined

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Output mouse coordinates

In "spectrogram" mode, output the coordinates of the mouse within the objects' boundaries. The Y-axis will be provided in a linear range of 0.0 to 1.0. The X-axis will be providsed as the frequency of that location in Hertz. If the mouse has exited the object's bounds the pair of values -1, -1 will be returned. In other modes, the mouse does nothing.

### `signal`

Function depends on inlet

In left inlet: The input signal is analyzed and its spectrum is displayed. If the object is placed inside a `pfft~` object's subpatcher, the left inlet is used for the real signal coming from the left outlet of a `fftin~` object. In right inlet: If the object is placed inside a `pfft~` object's subpatcher, the right inlet is used for the imaginary signal coming from the second outlet of a `fftin~` object. When not inside a `pfft~` subpatcher, this inlet does nothing.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `spectroscope~` object in RGBA format.

### border `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### curvecolor `(atom, get/set)`

TEXT_HERE

### displaychan `(int, get/set)`

*Display Channel*

Display Channel

When displaying a multi-channel signal, define which channel will be displayed.

Default: `1`

### domain `(float, size 2, get/set)`

*Lo and Hi Domain Display Value (X-Axis)*

Low and high domain (frequency)

Sets the low and high domain (frequency) values.

Default: `0. 22050.`

### fgcolor `(float, size 4, get/set)`

*Spectrogram Foreground Color*

Foreground color

Sets the Spectrogram Foreground Color of the `spectroscope~` object in RGBA format. The `fgcolor` attribute is mapped to the `color` style color.

### interval `(int, get/set)`

*Polling Interval*

Polling interval

Sets the polling interval, in milliseconds.

Default: `20`

### logamp `(int, get/set)`

*Display Amplitude Axis*

Amplitude display toggle

Toggles between linear (0) and logarithmic (1) amplitude display. By default it is set to logarithmic display.

Default: `1`

Values:
- `Linear Scale` — TEXT_HERE
- `Logarithmic Scale` — TEXT_HERE

### logfreq `(int, get/set)`

*Display Frequency Axis Scale*

Log frequency display toggle

Toggles log frequency display. By default it is off, but when turned on, the spectrogram or sonogram's frequencies are shown on a logarithmic scale.

Default: `0`

Values:
- `Linear Scale` — TEXT_HERE
- `Logarithmic Scale` — TEXT_HERE

### markercolor `(float, size 4, get/set)`

*Marker Color*

Spectroscope marker color

Sets the marker color of the `spectroscope~` object in RGBA format. The `markercolor` attribute is mapped to the `elementcolor` style color.

### monochrome `(int, get/set)`

*Sonogram Color*

Monochrome sonogram display toggle

Toggles monochrome display of the sonogram. When turned off, the sonogram display uses a series of five colors.

Default: `1`

Values:
- `Color` — Two-color sonogram display
- `Monochrome` — Monochrome sonogram display

### orientation `(int, get/set)`

*Orientation*

Vertical/Horizontal spectroscope display select

Sets the vertical or horizontal orientation of the `spectroscope~` object. By default it is horizontal, which means frequencies are displayed along the horizontal axis and amplitudes are displayed along the vertical axis in spectrogram mode, and time is displayed along the horizontal axis and frequency is displayed along the vertical axis in sonogram mode. In vertical mode the axes are reversed.

Default: `0`

Values:
- `Horizontal` — Horizontal display
- `Vertical` — Vertical display

### phasespect `(int, get/set)`

*Display Amplitude/Phase Spectrum*

Amplitude/Phase spectrum display toggle

Toggles the Amplitude/Phase spectrum display.

Default: `0`

Values:
- `Amplitude` — TEXT_HERE
- `Phase` — TEXT_HERE

### range `(float, size 2, get/set)`

*Lo and Hi Display Range (Y-Axis)*

Minimum/maximum amplitude display

Sets the minimum and maximum displayed amplitudes of the spectrum. The default values are 0 and 1.2, for the minimum and maximum, respectively. If the word `range` is followed by only one number, then it is used as the maximum value, and the minimum range is set to zero.

Default: `0. 1.2`

### rounded `(atom, get/set)`

TEXT_HERE

### scroll `(int, get/set)`

*Sonogram Scrolling*

Sonogram scrolling mode.

Sets the sonogram scrolling mode. By default the sonogram scrolling mode is set to Forward Draw.

Default: `0`

Values:
- `Forward Draw` — TEXT_HERE
- `Reverse Draw` — TEXT_HERE
- `Forward Scroll` — TEXT_HERE
- `Reverse Scroll` — TEXT_HERE

### sono `(int, get/set)`

*Display Mode*

Toggles sonogram mode. By default the sonogram display is off.

Toggles sonogram mode. By default the sonogram display is off (meaning it displays a spectrogram, instead). N.B.: Although the terms "spectrogram" and "sonogram" are generally used interchangably to refer to a graph of the spectrum over time, we are using "spectrogram" in its literal sense - to refer to the drawing of a spectrum as an amplitude/frequency representation.

Default: `0`

Values:
- `Spectrogram` — TEXT_HERE
- `Sonogram` — TEXT_HERE

### sonohicolor `(float, size 4, get/set)`

*Sonogram Color Hi Color*

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the high audio range when the object is in color sonogram mode

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the high audio range when the object is in color sonogram mode.

### sonolocolor `(float, size 4, get/set)`

*Sonogram Color Lo Color*

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the low audio range when the object is in color sonogram mode

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the low audio range when the object is in color sonogram mode.

### sonomedcolor `(float, size 4, get/set)`

*Sonogram Color Med Color*

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the medium audio range when the object is in color sonogram mode

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the medium audio range when the object is in color sonogram mode.

### sonomedhicolor `(float, size 4, get/set)`

*Sonogram Color Med-Hi Color*

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the medium high audio range when the object is in color sonogram mode

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the medium high audio range when the object is in color sonogram mode.

### sonomedlocolor `(float, size 4, get/set)`

*Sonogram Color Med-Lo Color*

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the low medium audio range when the object is in color sonogram mode

Sets the color in RGBA format used by the `spectroscope~` for displaying frequencies in the low medium audio range when the object is in color sonogram mode.

### sonomonobgcolor `(float, size 4, get/set)`

*Sonogram Monochrome Background Color*

Sets the background color of the `spectroscope~` display in RGBA format when the object is displaying sonograms in monochrome mode

Sets the background color of the `spectroscope~` display in RGBA format when the object is displaying sonograms in monochrome mode.

### sonomonofgcolor `(float, size 4, get/set)`

*Sonogram Monochrome Foreground Color*

Sets the foreground color of the `spectroscope~` display in RGBA format when the object is displaying sonograms in monochrome mode

Sets the foreground color of the `spectroscope~` display in RGBA format when the object is displaying sonograms in monochrome mode.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [meter~](meter~.md)
- [scope~](scope~.md)
