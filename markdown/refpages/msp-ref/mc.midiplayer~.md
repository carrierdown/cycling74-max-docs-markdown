# mc.midiplayer~

> Generate MIDI Events from Audio Signals

The `mc.midiplayer~` object generates `midievent` note-on and note-off messages from audio signals representing triggers, note numbers, and velocity values. Typically you'll connect `mc.midiplayer~` to `vst~` which allows sample-accurate MIDI events at audio rates (assuming the hosted plug-in supports it).

**Tags:** MSP, MC

## Inlets

- **0** (multi-channel signal): Note Trigger Input
  One or more signals that trigger note-on and note-off events according to the current `triggermode`. Each channel of the input plays notes on a corresponding MIDI channel.
- **1** (multi-channel signal, float): Note Number
  When a note-on event is triggered, `mc.midiplayer~` uses the current sample value of signals connected to this inlet as the note number.
- **2** (multi-channel signal, float): Velocity
  When a note-on event is triggered, `mc.midiplayer~` uses the current sample value of signals connected to this inlet as the velocity. Values between 0 and 1 are scaled to MIDI velocity values 0 to 127 and a velocity curve is applied according to the setting of the `velcurve` attribute.

## Outlets

- **0** (signal): MIDI Events for vst~
  The object sends `midievent` messages for note-ons and note-offs. Each `midievent` message contains three MIDI bytes followed by values for detune and sample offset.
- **1** (midievent): MIDI Event Output Not for vst~

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int ARG_NAME_0`

Set note number or velocity values

A number in the middle inlet sets a note number for future note events. A number in the right inlet sets a velocity value for future note events. This sets values globally for all MIDI channels. To set note numbers, velocities, or durations per channel, use the `setvalue` message. These values are ignored if a signal is connected to the corresponding inlet.

### `float ARG_NAME_0`

Set note number or velocity values

See the `int` message.

### `setvalue ARG_NAME_0`

Set note number, velocity, or duration per channel

The `setvalue` message assigns note numbers, velocities or durations for future note-events to individual challenge. A channel number always follows the word `setvalue`. Following the channel number, if the `setvalue` message is sent to the middle inlet, a number sets the note number for the specified channel. If the `setvalue` message is sent to the right inlet, a number sets the velocity for the specified channel. In any inlet, `setvalue` *channel* `dur` *value* assigns a duration proportion to the channel when the `triggermode` is set to Phasor. See the `defaultdur` attribute for more details.

### `signal`

Set trigger, note number, or velocity values

If a signal is connected to the middle inlet, it sets the note number used when triggering a new note. If a signal is connected to the right inlet, it sets the velocity value used when triggering a new note-on.

## Attributes

### chanmod `(int, get/set)`

*Channel Modulo*

Channel Modulo

Each incoming audio channel to `mc.midiplayer~` can only generate one MIDI event at a time. The `chanmod` attribute determines how multiple audio channels map to MIDI channels. The minimum value of `chanmod` is 1, which means all audio channels generate note events on MIDI channel 1. The maximum value of `chanmod` is 16, where `mc.midiplayer~` uses all 16 available MIDI channels. When `mpemode` is enabled, the maximum value of `chanmod` is 15, since MPE uses channel 1 for global MIDI events.

### defaultdur `(float, get/set)`

*Default Duration Proportion*

Default Duration Proportion

When `triggermode` is set to Phasor, `mc.midiplayer~` sends a note-on at the beginning of a phasor ramp and a note-off when the phasor resets. The `defaultdur` sets the point in the ramp that triggers the note-off event. For example, if `defaultdur` is set to 0.5, a note-off is sent when the input phasor reaches 0.5. To set a duration proportion for each channel, use the `setvalue` message with the `dur` selector. When `defaultdur` is changed, it does not override any channel-specific duration values set. To cause a channel to use the value of `defaultdur` for note durations, set its channel-specific dutation to zero.

### defaultnote `(int, get/set)`

*Default Note Number*

Default Note Number

Sets the note number to use for all future note events. It has the same effect as sending a number to the middle inlet of the object. This setting is ignored if a signal is connected to the middle (note number) inlet of `mc.midiplayer~`. To set a note number for each channel, send the `setvalue` message with a number argument to the middle inlet. When `defaultnote` is changed, it does not override any channel-specific note number values set. To cause a channel to use the value of `defaultnote` for note number, set its channel-specific note number to zero.

### defaultvelocity `(int, get/set)`

*Default Velocity*

Default Velocity

Sets the velocity to use for all future note-on events. It has the same effect as sending a number to the middle inlet of the object. This setting is ignored if a signal is connected to the right (velocity) inlet of `mc.midiplayer~`. To set a velocity value for each channel, send the `setvalue` message with a number argument to the right inlet. When `defaultvelocity` is changed, it does not override any channel-specific note number values set. To cause a channel to use the value of `defaultvelocity` for its velocity, set its channel-specific velocity to zero.

### mpemode `(int, get/set)`

*MPE Mode*

MPE Mode

When `mpemode` is enabled, note events are not sent on MIDI channel 1 and the `chanmod` attribute has a maximum value of 15.

### playzero `(int, get/set)`

*Play MIDI Note 0*

Play MIDI Note 0

When `playzero` is enabled, MIDI note events play even if the note number is zero. Disabling `playzero` is useful when using the same signal for triggering and assigning note numbers when `triggermode` is set to Edge or Change. Note: input *velocity* values of 0 disable note events irrespective of the setting of `playzero`.

### triggermode `(int, get/set)`

*Note Trigger Mode*

Note Trigger Mode

Determines how the input trigger signal (connected to the left inlet) generates note events

Values:
- `Phasor` — Trigger notes based on phasor ramps
- `Edge` — Trigger notes based on logical sample value transitions
- `Change` — Trigger notes based on sample value changes

### velcurve `(float, get/set)`

*Velocity Curve Factor (-1 to 1)*

Velocity Curve Factor (-1 to 1)

The `velcurve` attribute introduces a non-linearity into the velocity values of MIDI events. For a more traditional curve, use a negative value (the default is -0.75). A value of 0 means there is no non-linearity, and positive values introduce a less traditional non-linearity where lower input values rise more quickly relative to higher input values. The built-in non-linear function is based on a simple Bezier curve; for more options scaling the input before it arrives at the right inlet of `mc.midiplayer~` refer to the Ease package.

## See Also

- [phasor~](phasor~.md)
- [vst~](vst~.md)
