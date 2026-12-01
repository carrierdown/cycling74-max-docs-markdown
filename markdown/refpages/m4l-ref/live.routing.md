# live.routing

**Module:** m4l · **Category:** Live API Objects

> Route MIDI and Audio Inputs and Outputs in Ableton Live

Route MIDI and Audio data in Ableton Live using available inputs and outputs. `live.routing` only supports one midi or audio port at a time per Max for Live device. So, if you use two `live.routing` objects in one Max for Live device, they will both point to the same port. This is because the Live API currently supports only one port at a time per Max for Live device. To route audio data through a Max for Live device, you will need to use the `plugin~` and `plugout~` objects to recieve audio data from Live in Max. Similarly, to route midi data through a Max for Live device, you will need to use the `midiin` and `midiout` objects to recieve midi data from Live in Max. You can then build your routing patch in Max using the `live.routing` object. To learn more about Ableton Live's I/O, look up the Device I/O Object Class in the [Live Object Model](m4l/live_api_overview).

**Tags:** Live API Objects

## Inlets

- **0**: int, messages in
  messages, int, attributes

## Outlets

- **0**: current type
  Outputs the index into the list of available types of the chosen type of i/o. In Ableton Live, this is typically the index of a Track name, if you are routing data from a Live Track.
- **1**: current channel
  Outputs the index into the list of available channels of the chosen channel on the i/o. In Ableton Live, this is typically the index of one of the "Pre Fx", "Post FX" and "Post Mixer" options, if you are routing data from a Live Track.
- **2**: available types (list)
  Lists all the available types of I/Os in Live.
- **3**: available channels (list)
  Lists all the available channels of the selected I/Os in Live.
- **4**: dumpout
  outputs unsupported data.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `channel input`

Set the I/O channel by its index

Set the current Audio or MIDI channel to be routed by the specified index number.

### `type input`

Set the I/O type by its index

Set the current Audio or MIDI type to be routed by the specified index number.

## Attributes

### index `(int, get/set)`

Set the Audio or MIDI I/O of the current Max device

Set the Audio or MIDI I/O of the current Max device by its index number.

### port `(symbol, get/set)`

Port Live Audio and MIDI I/Os

Port Live Audio and MIDI inputs and outputs to Max to enable routing.

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [Live Object Model](Live Object Model.md)
- [live.object](live.object.md)
- [live.observer](live.observer.md)
- [live.path](live.path.md)
- [live.banks](live.banks.md)
