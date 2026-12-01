# mcs.amxd~

**Module:** msp · **Category:** Live MSP Objects

> Host Max for Live devices

Use the `mcs.amxd~` object to load a Max for Live device and use it in MSP. With `mcs.amxd~` the audio inputs are combined into a single multichannel input and its audio outputs are combined into a single multichannel output.

**Tags:** Live, MC

## Inlets

- **0** (multi-channel signal): Input
  Multi-channel signal to the Max for Live device.
- **1** (multi-channel signal): MIDI In
  MIDI input to the Max for Live device (byte-by-byte).

## Outlets

- **0** (multi-channel signal): Output
  Out left outlet: Multi-channel signal from the Max for Live device.
- **1** (multi-channel signal): MIDI Out
  Out middle outlet: MIDI output from the Max for Live device (byte-by-byte).
- **2** (multi-channel signal): Info Out
  Out right outlet: Info output from the Max for Live device.

## Arguments

### devicename `symbol`

Device name

Name of the Max for Live device to load.

## Messages

### `anything Parameter`

Control parameters

Control Parameter values with a message consisting of the parameter name and the value e.g.: "Gain -6"

### `(drag)`

Load a Max for Live device via drag & drop

Drag a Max for Live.amxd file from the patcher window sidebar or the Finder/Explorer onto an `mcs.amxd~` object to load the Max for Live device into the object.

### `(mouse)`

Interact with a Max for Live device through the UI editor

Sending the " `open` 1" message to an `mcs.amxd~` object, will open the UI editor where you can adjust parameters with your mouse.

### `drag_replace`

Drag a Max for Live device onto the object to replace

In an unlocked patch, drag any Max for Live device onto the mcs.amxd~ object to replace the loaded device.

### `getinfo parameter-name`

Get info about parameter

Get info about a specific parameter out of the 3rd outlet.

### `getparams`

Get list of parameters

Get a list of all available parameters out of the 3rd outlet.

### `getvalue parameter-name`

Get value of a parameter

Get the value of a specific parameter out of the 3rd outlet.

### `midievent MIDI-message (2 to 4 numbers)`

Send a MIDI event to the Max for Live device

The word `midievent`, followed by two to four numbers, sends a MIDI event to the Max for Live device. The first three number arguments are the bytes of the MIDI message. The fourth, optional, argument is a detune parameter used for MIDI note messages. The value ranges from -63 to 64 cents, with 0 being the default.

### `midiin MIDI`

Send MIDI messages to the Max for Live device

In the second inlet, send MIDI messages to the Max for Live device.

### `open window-coordinates`

Open the Max for Live device window

The `open` message with no arguments opens a floating window for the Max for Live device. If the window was previously opened, then the edit window location will be brought to the front.

### `signal`

Input to be processed by the Max for Live device

Input to be processed by the Max for Live device. If the device is an instrument plug-in, the input will be ignored.

## Attributes

### active `(int, get/set)`

*Audio & MIDI processing active*

Audio &amp; MIDI processing active

Setting `active` to false will disable audio and MIDI processing.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### autosize `(int, get/set)`

*Automatically Calculate Size*

Automatically Calculate Size

Automatically calculate the window size for the Max for Live device on load.

Default: `1`

### mcisolate `(int, get/set)`

*Isolate Parameter Changes*

Isolate Parameter Changes

Isolate parameter changes to a specified channel.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](live_parameters) and allows for [setting initial parameter values](parameter_enable) in the Max environment.

### patchername `(symbol, get/set)`

*Patcher/Device File*

Patcher/Device File

Specify the Max for Live device to be loaded

Default: `<none>`

### showheader `(int, get/set)`

*Show Header*

Show Header

Show a Header for the Max for Live device.

Default: `1`

## See Also

- [vst~](vst~.md)
- [amxd~](amxd~.md)
