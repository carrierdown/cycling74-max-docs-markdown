# levelmeter~

**Module:** msp · **Category:** MSP U/I

> RMS level meter

Use the `levelmeter~` when you need a signal level-meter with ballistics. The `meter~` object provides metering in a simpler and more compact form.

**Tags:** MSP, MSP U/I

## Inlets

- **0**: signal to be monitored

## Outlets

- **0**: volume unit (dB)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Display and output the most recent RMS amplitude

The RMS amplitude most recently calculated for an input signal is displayed and output by the needle of the on-screen level meter.

### `int input`

Set and output a dB value

An `int` sets dB value displayed and output by `levelmeter~`.

### `clear`

Clear the memory

The word `clear` clears the FB delay stage memory.

### `mode operational-mode`

Set the operational mode of the `levelmeter~` object

The word `mode` followed by an integer between 0 and 5 will set the operational mode of `levelmeter~` as follows: 0 = "fast"(no ballistics or dB-offset) 1 = "VU" (attack = 330; release = 330; dB-offset = -20) 2 = "DIN 45 406(IEC PPM type IIb)"(attack = 10; release = 1500; dB-offset = -14) 3 = "BBC (IEC PPM type IIa)" (attack = 10; release = 3000; dB-offset = -14) 4 = "Nordic (IEC PPM type I)" (attack = 5; release = 2000; dB-offset = -14) 5 = "EBU Digital" (attack = 0; release = 1500; dB-offset = -14) (Object defaults to "fast" mode.)

### `(mouse)`

Switch MC channel view

If the input is an MC signal, click the dots below the number to choose a channel value to display.

### `signal`

Display the RMS amplitude of a signal

The RMS amplitude of the incoming signal is displayed by the needle of the on-screen level meter. When a multichannel signal is received, the RMS amplitude of each channel will be displayed on individual channel selectors.

## Attributes

### attack `(atom_long, get/set)`

*Attack Time*

Object attack time

The word `attack`, followed by a number, sets the `levelmeter~` object attack time, in milliseconds. The default is 0.

Default: `300`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### coolcolor `(float, size 4, get/set)`

*Cool Color*

Lower “cool” range color

Sets the RGBA values for the color for the lower “cool” range of the `levelmeter~` object.

Default: `0.70588 0.82353 0.39126 1.`

### displaychan `(int, get/set)`

*Display Channel*

Display Channel

TEXT_HERE

Default: `1`

### fgcolor `(atom, get/set)`

TEXT_HERE

### hotcolor `(float, size 4, get/set)`

*Hot Color*

Hot Color

Sets the RGBA values for the color for the hot “overload” range of the `levelmeter~` object.

Default: `0.86275 0.39126 0.39126 1.`

### inactivealpha `(float, get/set)`

*Inactive Channel Alpha*

Inactive Channel Alpha

When a multichannel signal is sent to `levelmeter~`, the `inactivealpha` attribute sets the alpha of the needle color color for non-focused channels.

Default: `0.3`

### interval `(atom_long, get/set)`

*Polling Interval*

Update interval

Sets the update time interval in milliseconds, of the `levelmeter~` display. The minimum update interval is 10 milliseconds, the maximum is 2 seconds, and the default is 100 milliseconds. This message also sets the rate at which `levelmeter~` sends out the peak value received in that time interval.

Default: `20`

### markercolor `(float, size 4, get/set)`

*Marker Color*

Marker Color

Sets the marker color in RGBA format. The `markercolor` attribute is mapped to the `accentcolor` style color.

### markers `(int, size 8, get/set)`

*DeciBel Marker Locations*

DeciBel Marker Locations

Sets the numerical location for markers in the `levelmeter~` display (e.g. -60 -48 -36 -24 -12 -6 0 6 12).

Default: `-60 -48 -36 -24 -12 -6 0 6 12`

### markersused `(int, get/set)`

*Number of Markers Used*

Number of Markers Used

Sets the number of markers in the `levelmeter~` display.

Default: `9`

### needlecolor `(float, size 4, get/set)`

*Needle Color*

Needle Color

Sets the RGBA values for the color for the needle of the `levelmeter~` object. The `needlecolor` attribute is mapped to the `color` style color.

### offset `(atom_long, get/set)`

*dB Offset*

deciBel offset

Sets the `levelmeter~` object display's deciBel offset.

Default: `0`

### overloadcolor `(atom, get/set)`

TEXT_HERE

### range `(atom_long, size 2, get/set)`

*DeciBel Range*

Display range

Sets the display range of the `levelmeter~` object. The default range is -40 dB to 12 dB.

Default: `-60 12`

### release `(atom_long, get/set)`

*Release Time*

Release time (ms)

Sets the `levelmeter~` object release time, in milliseconds. The default is 0.

Default: `300`

### rounded `(atom, get/set)`

TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### tepidcolor `(atom, get/set)`

TEXT_HERE

### warmcolor `(float, size 4, get/set)`

*Warm Color*

Middle “warm” range color

Sets the RGBA values for the color for the middle “warm” range of the `levelmeter~` object.

Default: `0.86275 0.58824 0.31373 1.`

## See Also

- [average~](average~.md)
- [gridmeter~](gridmeter~.md)
- [meter~](meter~.md)
- [scope~](scope~.md)
