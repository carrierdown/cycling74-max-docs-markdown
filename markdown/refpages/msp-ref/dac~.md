# dac~

**Module:** msp · **Category:** MSP I/O

> Audio output and on/off

The `dac~` ("digital-to-analog converter") object sends its signal inputs to audio hardware. Double-click on a `dac~` to open the Audio Status window to configure audio settings and hardware.

**Tags:** MSP, MSP I/O

## Inlets

- **0** (signal): (signal) Audio Out Ch 1, start (1) and stop (0)
- **1** (signal): (signal) Audio Out Ch 2

## Arguments

### outputs `int/symbol` *(optional)*

TEXT_HERE

You can create a `dac~` object with one or more logical channel numbers between 1 and 1024. Logical channels are assigned to audio device channels using either the Audio Status window, its I/O Mappings subwindow, or an `adstatus` object (with keyword `output`). If the computer's built-in audio hardware is being used, there will be two output channels available. Other audio drivers and/or devices may have more than two channels. If no argument is typed in, `dac~` will have two inlets, for input channels 1 and 2. If a symbol is provided as the first argument to a `dac~` object, its output will be sent to the Max mixer. If `dac~` instances in a patcher hierarchy share the same name they will use the same mixer output.

## Messages

### `int on/off-flag`

Enable/disable audio processing

A non-zero number turns on audio processing in all loaded patches. `0` turns off audio processing in all loaded patches.

### `list output-channel-designations`

Set the logical output channels for each signal inlet

`list` comprised of integers sets the logical output channels for each signal inlet in order from left to right.

### `(mouse)`

Double-click to open the Audio Status window

Double-clicking on `dac~` opens the Audio Status window.

### `open`

Open the Audio Status window

Opens the Audio Status window.

### `set output-channel-designation`

Set the output channel for signal inlet where the `set` message was received

In any inlet: The word `set`, followed by a number, sets the logical output channel for the signal inlet in which the `set` message was received. For instance, sending `set 3` to the left inlet of `dac~` makes the signal coming in the left inlet output to logical output channel 3. Note that if the audio is on and you use the `set` message to change a `dac~` to use logical channels that are not currently in use, no sound will be heard from these channels until the audio is turned off and on again. For example, if you have a `dac~` object with arguments 1 2 3 4 and signals are only connected to the two leftmost inlets (for channels 1 and 2), the message `set 1 3` will not immediately route the leftmost audio signal to logical channel 3, because it is not currently in use. A method to get around this is to connect a `sig~` `0` to each channel of a `dac~` you plan on using for a `set` message. At this point, you might as well use a `matrix~` or `selector~` object to do something similar before the audio signal reaches the `dac~`.

### `signal`

Function depends on inlet

A signal coming into an inlet of `dac~` is sent to the audio output channel corresponding to the inlet. The signal must be between -1 and 1 to avoid clipping.

### `start`

Turn on audio processing in all loaded patches.

Turns on audio processing in all loaded patches.

### `startwindow`

Enable audio processing in local patch and subpatches only

Turns on audio processing only in the patch in which this `dac~` is located, and in subpatches of that patch. Turns off audio processing in all other patches.

### `stop`

Disable audio processing in all loaded patches

Turns off audio processing in all loaded patches.

### `wclose`

Close the Audio Status window

Closes the Audio Status window if it is open.

## See Also

- [mc.dac~](mc.dac~.md)
- [adc~](adc~.md)
- [adstatus](adstatus.md)
- [ezadc~](ezadc~.md)
- [ezdac~](ezdac~.md)
