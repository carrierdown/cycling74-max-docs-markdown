# mc.ezadc~

**Module:** msp · **Category:** MSP I/O, MSP U/I

> Audio input and on/off button

`mc.ezadc~` works as a user interface version of the `mc.adc~` object. It appears as a button which can be clicked with the mouse to turn audio on or off.

**Tags:** MC

## Inlets

- **0**: Start/Stop Audio

## Outlets

- **0** (multi-channel signal): Output from Audio Device Input

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int stop/start-flag`

Enable/disable audio processing in all loaded patches

A non-zero number turns on audio processing in all loaded patches. A value of `0` turns all audio processing off.

### `list input-channel-designations`

Set the logical input channels for each signal inlet

`list` comprised of integers sets the logical input channels for each signal inlet.

### `(mouse)`

Click to enable/disable audio processing

Clicking on `mc.ezadc~` toggles audio processing on or off. Audio on is represented by the object being highlighted.

### `local behavioral`

Enable audio processing in local patch and subpatches only

The word `local`, followed by `1`, makes a click to turn on an `mc.ezadc~` object equivalent to sending it the `startwindow message`. The message `local 0` returns the `mc.ezadc~` object to its default mode where a click to turn it on is equivalent to the `start` message.

### `open`

Open the Audio Status window

Opens the Audio Status window. The window is also brought to the front.

### `set logical-output-channel logical-input-channel`

Set the logical input channel for a signal outlet

The word `set`, followed by two numbers, sets the logical input channel for one of the object's signal outlets. The first number specifies the outlet number, where `1` is the leftmost outlet. The second number specifies the logical input channel (from 1 to 1024). If the second number is `0`, the outlet sends out the zero signal.

### `start`

Turns on audio processing in all loaded patches

Turns on audio processing in all loaded patches.

### `startwindow`

Enable audio processing in local patch and subpatches only

Turns on audio processing only in the patch in which this `mc.ezadc~` is located, and in subpatches of that patch. Turns off audio processing in all other patches.

### `stop`

Turns off audio processing in all loaded patches.

### `wclose`

Close the Audio Status window

Closes the Audio Status window.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color of the mc.ezadc~ button background in RGBA format.

### border `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### color `(float, size 4, get/set)`

*On Color*

On Color

Sets the icon color in RGBA format when mc.ezadc~ is on.

### elementcolor `(float, size 4, get/set)`

*Off Color*

Off Color

Sets the icon color in RGBA format when mc.ezadc~ is off.

### local `(int, get/set)`

*Switch is Local*

Switch is Local

Toggles enabling/disabling audio input for the local window only in the patch in which this mc.ezadc~ is located, and in subpatches of that patch. Turns off audio processing in all other patches.

Default: `0`

### offgradcolor1 `(atom, get/set)`

TEXT_HERE

### offgradcolor2 `(atom, get/set)`

TEXT_HERE

### ongradcolor1 `(atom, get/set)`

TEXT_HERE

### ongradcolor2 `(atom, get/set)`

TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [ezadc~](ezadc~.md)
- [mc.adc~](mc.adc~.md)
- [adstatus](adstatus.md)
- [mc.dac~](mc.dac~.md)
- [mc.ezdac~](mc.ezdac~.md)
