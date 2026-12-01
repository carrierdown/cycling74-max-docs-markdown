# live.miditool.out

**Module:** m4l · **Category:** Live MIDI Objects

> Set or replace notes of MIDI clips in Live. Designed for use in a MIDI Tool Generator or MIDI Tool Transformation.

The `live.miditool.out` object is used in a MIDI Tool Generator or MIDI Tool Transformation and is responsible for setting or replacing notes of the currently selected clip in Live. In combination with the `live.miditool.in` object, you can develop a generative or transformative process that can be controlled and triggered from the Tool Tabs.

**Tags:** Live, Live MIDI Objects

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `dictionary ARG_NAME_0`

Sets the currently selected clip to the notes contained in the dictionary.

When `live.miditool.out` receives a dictionary, it will set the currently selected clip to the notes contained in the dictionary. The dictionary must be formatted in the same way as the dictionary sent out from the `live.miditool.in` object. For an AMXD with the "Note Transformation" type, the notes in the dictionary become the new state of the clip. For an AMXD with the "Note Generator" type, the notes in the dictionary are added to the clip and can be superimposed on existing notes.

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [m4l/live_miditools](m4l/live_miditools.md)
- [Live Object Model](Live Object Model.md)
- [live.miditool.in](live.miditool.in.md)
- [live.object](live.object.md)
- [live.path](live.path.md)
- [live.observer](live.observer.md)
