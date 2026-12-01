# mc.amxd~

**Module:** m4l · **Category:** Live for Max, Multichannel

> Host Max for Live devices (multichannel)

Use the `amxd~` object to load a Max for Live device and use it in MSP. When the `amxd~` object is instantiated as `mcs.amxd~` its audio inputs combined into a single multichannel input and its audio outputs are combined into a single multichannel output.

**Tags:** Max for Live, Max for Live devices, Live MSP Objects

## Inlets

- **0** (signal): Channel 1 in
- **1** (signal): Channel 2 in
- **2** (signal): MIDI In
  MIDI input to the Max for Live device (byte-by-byte).

## Outlets

- **0** (signal): Channel 1 out
  Out left outlet: Audio output from the Max for Live device. The left outlet is the left channel (or channel 1).
- **1** (signal): Channel 2 out
  Out middle outlet: Audio output from the Max for Live device. The middle outlet is the right channel (or channel 2).
- **2** (signal): MIDI Out
  Out right outlet: MIDI output from the Max for Live device (byte-by-byte).
- **3** (signal): Info Out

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

Drag a Max for Live.amxd file from the patcher window sidebar or the Finder/Explorer onto an `amxd~` object to load the Max for Live device into the object.

### `(mouse)`

Load a Max for Live device from the patcher window sidebar

Click and drag a Max for Live.amxd file from the patcher window sidebar to create an `amxd~` object containing the Max for Live device.

### `drag_replace`

Drag a Max for Live device onto the object to replace

In an unlocked patch, drag any Max for Live device onto the amxd~ object to replace the loaded device.

### `getinfo parameter-name`

Get info about parameter

Get info about a specific parameter out of the 4th outlet.

### `getparams`

Get list of parameters

Get a list of all available parameters out of the 4th outlet.

### `getvalue parameter-name`

Get value of a parameter

Get the value of a specific parameter out of the 4th outlet.

### `midievent MIDI-message (2 to 4 numbers)`

Send a MIDI event to the Max for Live device

The word `midievent`, followed by two to four numbers, sends a MIDI event to the Max for Live device. The first three number arguments are the bytes of the MIDI message. The fourth, optional, argument is a detune parameter used for MIDI note messages. The value ranges from -63 to 64 cents, with 0 being the default.

### `midiin MIDI`

Send MIDI messages to the Max for Live device

In the third inlet, send MIDI messages to the Max for Live device.

### `open window-coordinates`

Open the Max for Live device window

The `open` message with no arguments opens a floating window for the Max for Live device. If the window was previously opened, then the edit window location will be brought to the front.

### `signal`

Input to be processed by the Max for Live device

Input to be processed by the Max for Live device. If the device is an instrument plug-in, the input will be ignored.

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

### active `(int, get/set)`

*Audio & MIDI processing active*

Audio & MIDI processing active

Setting `active` to false will disable audio and MIDI processing.

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

The string that is prepended to annotations. This shows up in the Info pane in Live, and the clue window in Max.

### autosave `(int, get/set)`

*Autosave Snapshot*

Autosave Snapshot

TEXT_HERE

Default: `1`

### autosize `(int, get/set)`

*Automatically Calculate Size*

Automatically calculate the window size for the Max for Live device

Automatically calculate the window size for the Max for Live device on load.

Default: `1`

### latency `(int, get/set)`

*Latency (ms)*

Latency (ms)

TEXT_HERE

Default: `0`

### mcisolate `(int, get/set)`

*Isolate Parameter Changes*

Isolate Parameter Changes

Isolate parameter changes to a specified channel.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial values of parameters](parameter_mode) in Max.

### patchername `(symbol, get/set)`

*Patcher/Device File*

Specify the Max for Live device to be loaded

Default: `<none>`

### realtime_params `(int, get/set)`

*Real-time parameter updates*

Real-time parameter updates

Enables real-time parameter info updates out of the 4th outlet.

Default: `0`

### showheader `(int, get/set)`

*Show Header*

Show Header

Show a Header for the Max for Live device.

Default: `1`

## See Also

- [vst~](vst~.md)
- [mcs.amxd~](mcs.amxd~.md)
