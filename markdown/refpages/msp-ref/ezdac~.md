# ezdac~

**Module:** msp · **Category:** MSP I/O, MSP U/I

> Audio output and on/off button

`ezdac~` works as a user interface version of the `dac~` object. It appears as a button which can be clicked with the mouse to turn audio on or off.

**Tags:** MSP, MSP I/O, MSP U/I

## Inlets

- **0** (signal): (signal) start/stop, Audio Out Ch 1
- **1** (signal): (signal) Audio Out Ch 2

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int on/off-flag`

Enable/disable audio processing

A non-zero number turns on audio processing in all loaded patches. `0` turns off audio processing in all loaded patches.

### `list output-channel-designations`

Set the logical output channels for each signal inlet

`list` comprised of integers, sets the logical output channels for each signal inlet in order from left to right.

### `(mouse)`

Click to enable/disable audio processing

Clicking on `ezdac~` toggles audio processing on or off. Audio on is represented by the object being highlighted.

### `local behavioral`

Enable audio processing in local patch and subpatches only

The word `local`, followed by `1`, makes a click to turn on an `ezdac~` object equivalent to sending it the `startwindow message`. The message `local 0` returns the `ezdac~` object to its default mode where a click to turn it on is equivalent to the `start` message.

### `open`

Open the Audio Status window

Opens the Audio Status window. The window is also brought to the front.

### `set output-channel-designation`

Set the output channel for signal inlet where the `set` message was received

In any inlet: The word `set`, followed by a number, sets the logical output channel for the signal inlet in which the `set` message was received. For instance, sending `set 3` to the left inlet of `ezdac~` makes the signal coming in the left inlet output to logical output channel 3. Note that if the audio is on and you use the `set` message to change a `ezdac~` to use logical channels that are not currently in use, no sound will be heard from these channels until the audio is turned off and on again.

### `signal`

Function depends on inlet

In left inlet: The signal is sent to audio output channel 1. The signal in each inlet must be between -1 and 1 to avoid clipping by the DAC. In right inlet: The signal is sent to audio output channel 2.

### `start`

Turn on audio processing in all loaded patches.

Turns on audio processing in all loaded patches.

### `startwindow`

Enable audio processing in local patch and subpatches only

Turns on audio processing only in the patch in which this `ezdac~` is located, and in subpatches of that patch. Turns off audio processing in all other patches.

### `stop`

Turns off audio processing in all loaded patches.

### `wclose`

Close the Audio Status window

Closes the Audio Status window.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Button background color

Sets the color of the `ezdac~` button background in RGBA format.

### border `(atom, get/set)`

Border color

Border size in pixels

### bordercolor `(atom, get/set)`

Border color

Sets the border color in RGBA format.

### color `(float, size 4, get/set)`

*On Color*

On Color

Sets the icon color in RGBA format when ezdac~ is on.

### elementcolor `(float, size 4, get/set)`

*Off Color*

Off Color

Sets the icon color in RGBA format when ezdac~ is off.

### local `(int, get/set)`

*Switch is Local*

Toggle audio processing in local patch and subpatches only

Toggles enabling/disabling audio input for the local window only in the patch in which this `ezdac~` is located, and in subpatches of that patch. Turns off audio processing in all other patches.

Default: `0`

### offgradcolor1 `(atom, get/set)`

First gradient button color in off position

Sets the first gradient color used in the `ezdac~` button in the off position in RGBA format.

### offgradcolor2 `(atom, get/set)`

Second gradient button color in off position

Sets the second gradient color used in the `ezdac~` button in the off position in RGBA format.

### ongradcolor1 `(atom, get/set)`

First gradient button color in on position

Sets the first gradient color used in the `ezdac~` button in the on position in RGBA format

### ongradcolor2 `(atom, get/set)`

Second gradient button color in on position

Sets the second gradient color used in the `ezdac~` button in the on position in RGBA format.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [adstatus](adstatus.md)
- [ezadc~](ezadc~.md)
- [adc~](adc~.md)
