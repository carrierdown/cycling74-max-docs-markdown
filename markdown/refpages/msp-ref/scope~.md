# scope~

**Module:** msp · **Category:** MSP U/I

> Visualize an audio signal

Use the `scope~` object to visualize an audio signal using an oscilloscope-style display.

**Tags:** MSP, MSP U/I

## Inlets

- **0** (signal): (signal) X Display, int Sets Buffers Per Pixel
- **1** (signal): (signal) Y Display, Samples Per Buffer

## Messages

### `int object-settings`

Function depends on inlet

Left inlet: Number of samples collected for each value in the display buffer. Smaller numbers expand the image but make it scroll by on the screen faster. The minimum value is 2, the maximum is 8092, and the default initial value is 256. In X or Y mode, the most maximum or minimum value seen within this period is used. In X-Y mode, a representative sample from this period is used. Right inlet: Size of the display buffer. This controls the rate at which `scope~` redisplays new information as well as the scaling of that information. If the buffer size is larger, the signal image will stay on the screen longer and be visually compressed. If the buffer size is smaller, the signal image will stay on the screen a shorter time before it is refreshed and will be visually expanded. It might appear that the samples per display buffer element and the display buffer size controls do the same thing but they have subtly different effects. You may need to experiment with both controls to find the optimum display parameters for your application.

### `(mouse)`

Click to freeze the display for as long as you hold the click

TEXT_HERE

### `signal`

Function depends on inlet

Left inlet: signal to display on the X axis of the oscilloscope Right inlet: signal to display on the Y axis of the oscilloscope If signal objects are connected to both the left and right inlets, `scope~` operates in X-Y mode, plotting points whose horizontal position corresponds to the value of the signal coming into the left (X) inlet and whose vertical position corresponds to the value of the signal coming into the right (Y) inlet. If the two signals are identical and in phase, a straight line increasing from left to right will be seen. If the two signals are identical and 180 degrees out of phase, a straight line decreasing from left to right will be seen. Other combinations may produce circles, ellipses, and [Lissajous](http://en.wikipedia.org/wiki/Lissajous_curve) figures.

## Attributes

### automatic `(int, get/set)`

*Automatic Mode*

Automatic Mode

TEXT_HERE

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### bufsize `(atom_long, get/set)`

*Buffer Size*

Buffer Size

Number of samples stored in the buffer

Default: `128`

### calccount `(atom_long, get/set)`

*Calccount - samples per pixel*

Calccount - samples per pixel

Sets the number of samples per pixel to display

Default: `256`

### delay `(float, get/set)`

*Onset Delay*

Onset Delay

Delay between each "trace" of oscilloscope in milliseconds

Default: `0.`

### displaychan `(int, get/set)`

*Display Channel*

Display Channel

TEXT_HERE

Default: `1`

### displaysinglechannel `(int, get/set)`

*Single Channel*

Single Channel

TEXT_HERE

Default: `0`

### drawstyle `(int, get/set)`

*Drawing Style*

Drawing Style

Toggles an alternate drawing style which may make some waveforms more easily visible

Default: `0`

### fgcolor `(float, size 4, get/set)`

*Phosphor Color*

Phosphor Color

Sets the phosphor color in RGBA format. The `fgcolor` attribute is mapped to the `color` style color.

### gridcolor `(float, size 4, get/set)`

*Grid Color*

Grid Color

Sets the grid color in RGBA format. The `gridcolor` attribute is mapped to the `elementcolor` style color.

### inactivealpha `(float, get/set)`

*Inactive Channel Alpha*

Inactive Channel Alpha

When `scope~` shows multiple channels, `inactivealpha` sets the opacity used to draw channels other than the currently highlighted channel.

Default: `0.3`

### mctrigchan `(int, get/set)`

*Trigger Channel*

Trigger Channel

When `scope~` shows multiple channels and `trigger` is enabled, `mctrigchan` sets the channel used for the trigger input. When `mctrigchan` is 0, all channels are used for the trigger. When `mctrigchan` is a non-zero value, it sets the channel that will be used for the trigger. If you wish to use a Y input as a trigger channel, add the total number of X input channels to the channel number. For example, if there are 4 X channels and 4 Y channels, channel 5 represents the first Y channel to use as a triger.

Default: `0`

### range `(float, size 2, get/set)`

*Lo and Hi Display Range (Y-Axis)*

Lo and Hi display range (Y-axis)

Minimum/maximum amplitudes displayed vertically

Default: `-1. 1.`

### rounded `(atom, get/set)`

TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### trigger `(int, get/set)`

*Trigger Mode*

Trigger mode

Trigger mode determines when a new waveform trace begins (following the delay). `trigger 1` sets an upward trigger in which the signal must go from being below the triglevel to being equal to it or above it. `trigger 2` sets a downward trigger in which the signal must go from being above the triglevel level to being equal to it or below it. The default trigger mode is 0, which does not wait after a non-zero delay period before collecting samples again.

Default: `0`

Values:
- `None` — TEXT_HERE
- `Up` — TEXT_HERE
- `Down` — TEXT_HERE

### triglevel `(float, get/set)`

*Value for Trigger*

Trigger threshold

Threshold to trip trigger mode. When trigger mode is 1 or 2, the waveform must increase or decrease past this value to trigger a new trace. If you are displaying a periodic waveform, slight changes to the trigger level will shift the waveform to the left or right.

Default: `0.`

## See Also

- [gridmeter~](gridmeter~.md)
- [meter~](meter~.md)
