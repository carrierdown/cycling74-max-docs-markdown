# live.miditool.in

**Module:** m4l · **Category:** Live MIDI Objects

> Retrieve notes and contextual data of MIDI clips in Live. Designed for use in a MIDI Tool Generator or MIDI Tool Transformation.

The `live.miditool.in` object is used in a MIDI Tool Generator or MIDI Tool Transformation and is responsible for retrieving note and contextual information of the currently selected clip in Live. In combination with the `live.miditool.out` object, you can develop a generative or transformative process that can be controlled and triggered from the Tool Tabs.

The `live.miditool.in` object is an essential building block of a Max for Live MIDI Tool and can only be used in an AMXD with the Note Generator or Note Transformation type. It will not work in an Audio Effect, MIDI Effect or Instrument device. When `live.miditool.in` receives a bang it will start a new apply cycle or continue an existing one. Starting an apply cycle will retrieve the notes and contextual information of the currently selected clip. The notes are sent out the leftmost outlet as a dictionary, and the contextual information is sent out the middle outlet as a dictionary. Performing a user interaction outside of the MIDI Tool, for example, selecting a different clip, will cause the apply cycle to stop. The next time a bang is received, a new apply cycle will start. Continuation of the apply cycle will return the notes and contextual information of the clip from *when you began the cycle* and won't reflect the updated state of the clip if you modified it in the previous cycle. If you click the "Apply" button in the Tool Tabs, a cycle is started and ended in one interaction. The rightmost outlet is used for receiving notifications from Live that happen independently of the apply cycle. For instance, Live will send a "pitch_range" message through this outlet when a user selects a pitch range.

**Tags:** Live, Live MIDI Objects

## Inlets

- **0** (bang): Trigger output

## Outlets

- **0**: Dictionary containing the notes from Live
- **1**: Dictionary containing the note context
- **2**: Notifications from Live

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Triggers the retrieval of the clip data and starts or continues an iteration of an apply cycle.

A bang will continue or start an iteration of the apply cycle. In either case, a dictionary of notes is provided from the left outlet, and another dictionary of contextual information is provided from the right outlet.

### `(MIDI)`

TEXT_HERE

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [m4l/live_miditools](m4l/live_miditools.md)
- [Live Object Model](Live Object Model.md)
- [live.miditool.out](live.miditool.out.md)
- [live.object](live.object.md)
- [live.path](live.path.md)
- [live.observer](live.observer.md)
