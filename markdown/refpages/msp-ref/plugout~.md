# plugout~

**Module:** msp · **Category:** MSP Plug-ins

> Define a Max for Live Device's audio outputs

The `plugout~` object sends its output to the Live application as part of a Max for Live Audio device or Instrument.

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0** (signal): (signal) Channel 1 audio from a Max patch in a Max for Live Audio device or Instrument to be sent to the Live application
- **1** (signal): (signal) Channel 2 audio from a Max patch in a Max for Live Audio device or Instrument to be sent to the Live application

## Outlets

- **0** (signal): (signal) Test output to pass thru for audio device channel 1.
- **1** (signal): (signal) Test output to pass thru for audio device channel 2.

## Arguments

### output-channel-destination `int` *(optional)*

Output channel (Legacy)

Although the `plugout~` object will accept one or two int arguments as a courtesy to Max 4 users who wish to port older plug-ins, output channel specifications are disabled. This behavior is modified when Max for Live is in [Preview Mode](m4l/live_preview).

## Messages

### `signal`

Send audio to Max for Live

By convention, a Max for Live gets all its audio from the Live application using the `plugin~` object and sends its audio output using the `plugout~` object. This audio output is limited to two channels.

## Attributes

### chans `(int, get/set)`

*Maximum Channels*

Maximum Channels

Sets a maximum amount of channels for plugout~. These channels will be accessible in other Max for Lives devices and audio channels within Live.

## See Also

- [plugin~](plugin~.md)
