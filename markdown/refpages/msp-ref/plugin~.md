# plugin~

**Module:** msp · **Category:** MSP Plug-ins

> Define a Max for Live device's audio inputs

The `plugin~` object receives its input from the Live application as part of a Max for Live audio device.

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0** (signal): (signal) Test input to pass thru for audio device channel 1.
- **1** (signal): (signal) Test input to pass thru for audio device channel 2.

## Outlets

- **0** (signal): (signal) Channel 1 audio input from the Live application.
- **1** (signal): (signal) Channel 2 audio input from the Live application.

## Arguments

### input-channels `list` *(optional)*

Set the logical input channels for the Max For Live device.

Up to 64 input channels can be used, and the number refers to the logical input position. If there are no channels specified, a default of 2 channels will be used.

## Messages

### `signal`

Receive audio from Max for Live

By convention, a Max for Live gets all its audio from the Live application using the `plugin~` object and sends its audio output using the `plugout~` object. This audio output determined by the channel arguments to the object. This behavior is modified when Max for Live is in [Preview Mode](m4l/live_preview).

## Attributes

### chans `(int, get/set)`

*Maximum Channels*

Maximum Channels

TEXT_HERE

## See Also

- [plugout~](plugout~.md)
