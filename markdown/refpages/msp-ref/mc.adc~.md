# mc.adc~

**Module:** msp · **Category:** MSP I/O

> Multichannel audio input and on/off

The `mc.adc~` ("analog-to-digital converter") object outputs a multichannel signal with audio from hardware input devices.

**Tags:** mc

## Inlets

- **0**: start, stop Turn Audio On and Off

## Outlets

- **0** (multi-channel signal): Audio Input (multichannel)

## Arguments

### inputs `symbol` *(optional)*

TEXT_HERE

By default, `mc.adc~` outputs a multichannel signal consisting of audio from hardware input devices, starting a logical channel 1. If a symbol is provided as the first argument to a `mc.adc~` object, its output will come from a named inport port in the Max mixer. If `mc.adc~` instances in a patcher hierarchy share the same name they will use the same mixer input port.

## Messages

### `int on/off-flag`

Enable/disable audio processing

A non-zero number turns on audio processing in all loaded patches. `0` turns off audio processing in all loaded patches.

### `list input-channel-designations`

Set the logical input channels for each signal inlet

`list` comprised of integers sets the logical input channels for each signal inlet.

### `(mouse)`

Open the Audio Status window

Double-clicking on `mc.adc~` opens the Audio Status window.

### `open`

Open the Audio Status window

Opens the Audio Status window.

### `set logical-output-channel logical-input-channel`

Set the logical input channel for a signal outlet

The word `set`, followed by two numbers, sets the logical input channel for one of the object's signal outlets. The first number specifies the outlet number, where `1` is the leftmost outlet. The second number specifies the logical input channel (from 1 to 1024). If the second number is `0`, the outlet sends out the zero signal.

### `start`

Turn on audio processing in all loaded patches

Turns on audio processing in all loaded patches.

### `startwindow`

Turn on audio processing only in the patch in which this `mc.adc~` is located, and in subpatches of that patch

Turns on audio processing only in the patch in which this `mc.adc~` is located, and in subpatches of that patch. Turns off audio processing in all other patches.

### `stop`

Turn off audio processing in all loaded patches

Turns off audio processing in all loaded patches.

### `wclose`

Close the Audio Status window

Closes the Audio Status window if it is open

## See Also

- [mc](mc.md)
- [adc~](adc~.md)
- [adstatus](adstatus.md)
- [mc.ezadc~](mc.ezadc~.md)
- [mc.ezdac~](mc.ezdac~.md)
- [mc.dac~](mc.dac~.md)
