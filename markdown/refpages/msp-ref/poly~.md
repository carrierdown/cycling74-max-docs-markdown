# poly~

**Module:** msp · **Category:** MSP Polyphony

> Manage polyphony/DSP for patchers

Use the `poly~` to encapsulate a patcher inside an object box, to specify the patcher filename and the number of instances you want to load as arguments to the `poly~` object, and to control object processing and routing in the loaded patcher instances.

The `poly~` object directs signals and events (messages) received in its inlets to `in` and `in~` objects inside patcher instances, and handles the output of signals or events from instances of the `poly~` object using the `out` and `out~` objects.

**Tags:** MSP, MSP Polyphony

## Inlets

- **0** (signal, message): Input 1 of

## Arguments

### patcher-name `symbol`

Name of a patcher to be loaded

The first argument must specify the name of a patcher to be loaded which already exists and is in the Max search path. A subpatch window is not automatically opened for editing when a patcher argument is supplied for the `poly~` object.

### number-of-instances `int` *(optional)*

Number of patcher instances to be loaded

The number of patcher instances corresponds to the number of available "voices" This number can be any number between 1 and 1023, and may be dynamically changed by using the `voices` message.

### 'up' and up-sampling-factor `symbol` *(optional)*

Enable local upsampling

Use the `up` argument followed by a number which is a power of two to upsample local DSP processing on the currently loaded patcher (e.g., `up 2` specifies 88200 Hz at a sampling rate of 44100 Hz). Upsampling may be dynamically changed by using the `up` message.

### 'down' and down-sampling factor `symbol` *(optional)*

Enable local downsampling

Use the `down` argument followed by a number which is a power of two to downsample local DSP processing on the currently loaded patcher (e.g., `down 2` specifies 22050 Hz at a sampling rate of 44100 Hz). Downsampling may be dynamically changed by using the `down` message.

### 'args' and list-of-argument-values `symbol` *(optional)*

Initialize argument values

Use the argument `args` followed by an argument value to initialize any pound-sign arguments in the loaded patcher (e.g., `args #1`). If used, the `args` argument must be the last argument word used; everything which appears after the word `args` will be treated as an argument value.

## Messages

### `bang`

Send a bang to the patcher loaded into the `poly` object.

Sends a bang to the patcher loaded into the `poly` object. The result of the message is determined by the loaded patcher.

### `int input`

Perform patcher-specific functions

Performs functions which are specific to the user-designed `poly~` patcher itself.

### `float input`

Perform patcher-specific functions

Performs functions which are specific to the user-designed `poly~` patcher itself.

### `list message`

Send a list to a poly instance

To send a message to a `poly~` instance that starts with one of the words used to control the `poly~` object itself, begin the message with the word `list`. For example, the message `list target 2` sent to the left inlet of `poly~` will output `target 2` out the outlet of all [in 1](in) objects, rather than changing the current target instance to the second patcher.

### `anything message`

TEXT HERE

The number of inlets and outlets for `poly~` is determined by the patcher that is loaded. The inlets for the patcher loaded by a `poly~` object accept both signal and event connections. The signals are routed inside of the loaded patcher by using the `in~` objects for signals or the `in` object for events. The total number of inlets in a `poly~` object is determined by the highest number of an `in~` or `in` object in the loaded patcher (e.g., if there is an `in~` with argument 3 and an `in` with argument 4, the `poly~` object will have four inlets. All the inlets accept signal connections even though there may not be an `in~` object corresponding to each inlet. Signal inputs are fed to all instances.

### `(drag)`

Load a file when dragging a patch from the Max File Browser

Loads a file when dragging a patch from the Max File Browser to a `poly~` object.

### `allnotesoff`

Disable all currently playing notes

Disables all playing notes by sending a message to each instance with a playing note consisting of the MIDI pitch most recently received via the `note` or `midinote` message followed by a zero velocity (note off message).

### `assignpatcher instance-index oatcher-name`

Load patcher into a specific voice

Use `assignpatcher` to load a named patcher into a numbered voice location, leaving patchers assigned to other voices unchanged. The `assignpatcher` message cannot be used increase the number of voices -- its first voice number argument must be between 1 and the current total voice count. Moreover, `assignpatcher` will only work once a patcher has been loaded into the first instance of the `poly~` either via an argument or the `patchername` attribute. After the `assignpatcher` message has been used the contents of the `patchername` attribute will be modified to contain named patchers for each current voice.

### `busymap message-outlet-number`

Report voice busy states

Reports the voice busy state for the number specified as the argument out the specified message outlet of the `poly~` object.

### `bypass voice on/off`

Bypass `poly~` processing.

Pass through incoming signals. The first argument specifies the voice, and the second argument specifies the state. To bypass all voices, send the message 'bypass 0 1'.

### `(mouse)`

Open a display window to view loaded patch contents

Double-clicking on the `poly~` opens a display window where you can view the contents of a loaded patcher.

### `down sampling-factor`

Downsample the audio on the currently loaded patcher

Use the `down` message followed by a number which is a power of two to downsample local DSP processing on the currently loaded patcher (e.g., `down 2` specifies 22050 Hz at a sampling rate of 44100 Hz). Downsampling is not dynamic. DSP must be restarted before the change can take effect. Although both `up` and `down` are permissible messages to the `poly~` object, the `down` message takes precedence over `up`.

### `exclude voice-number status`

Exclude a voice from note allocation

Sending the word `exclude`, followed by a voice number and a one, prevents a `poly~` instance from being sent messages via note allocation when the `poly~` receives a `note` or `midinote` message. By default, all voices are enabled for note allocation. The word `exclude`, followed by a voice number and a zero re-enables the instance to receive messages when the `poly~` receives a `note` or `midinote` message.

### `midievent MIDI-message (2 to 4 numbers)`

Send a MIDI event to a `poly~` voice

The word `midievent`, followed by two to four numbers, sends a MIDI event to `poly~`. The first three number arguments are the bytes of the MIDI message. The fourth, optional, argument is a detune parameter used for MIDI note messages. `midievent` messages are intended to be used with the `polymidiin` object.

### `midinote voice note-values`

Send a MIDI note event or list of values to a `poly~` instance

The `midinote` message is followed by two or more values. While note values are ordinarily two numbers that specify a MIDI note number and a velocity value, any numbers may be used for patches which work differently than the standard MIDI model. If the second note value is not 0, the `poly~` object routes the pitch velocity to the first available instance. If the velocity is 0 (i.e. a MIDI note-off message), the pitch velocity will be sent to the `poly~` instance that generated the note. To determine which instance of the loaded patcher the `midinote` message will be sent to, send a `0` (non-busy) or `1` (busy) message to a `thispoly~` object located in the loaded patcher.

### `mpeevent message`

MPE Event Message

The MPE event message is a list composed of the symbol `mpeevent`, followed by 6 integers which specify the Zone First Channel, Zone Index, Voice Number, Channel Number, MIDI Message Number, and Data. This message can be sent to a patch encapsulated in a `poly~` object using the `polymidiin` object.

### `mute instance on/off-flag`

Mute processing for a patcher instance

Turns off signal processing for the specified instance of of a patcher loaded by the `poly~` object and sends a `bang` message to the `thispoly~` object for the specified instance. Sending a `0` as the second argument turns the patcher instance on. The message `mute 0 1` mutes all instances, and `mute 0 0` turns on signal processing for all instances of the patcher. If all are muted using a `mute 0 1` message, individual instances cannot be unmuted until all are unmuted with a `mute 0 0` message.

### `mutemap outlet-number`

Report voice mutes out of a specified `poly~` message outlet

### `note voice-allocated-data`

Send data to an available voice instance

The word `note`, followed by a message, will send the data to the first `in` object of the first instance of the patcher that has not marked itself "busy" by sending a `1` to a `thispoly~` object inside the patcher instance.

### `notemessage message`

Send an individual note control message

The `notemessage` message is used to send messages to each active voice (i.e. an individual instances of a subpatcher loaded by the `poly~` object). The message is sent directly to the `poly~` object by means of `in` objects (When addressing a `poly~` object, the first `in` object in the subpatcher is reserved for `midinote` messages). Sequentially, `notemessage` messages follow a `note` message - the first argument of that message being taken as a pitch for the ID of subsequent `notemessage` messages. The `notemessage` messages can be of arbitrary length, and may be unpacked and routed inside the subpatcher. In situations where a note-off message that involves a time duration before its completion (e.g. by the use of an `adsr~` object), `notemessage` messages will be received for processing until the voice is turned off. Note: The only way to turn a voice off properly when using a `notemessage` is to use a signal to a `thispoly~` object in the subpatcher loaded by the `poly~` object (if a signal is *not* connected to the `thispoly~` object, the MIDI note-off message turns off the voice assignment immediately).

### `open instance-index`

Open a patcher instance for viewing

The word `open`, followed by a number, opens the specified instance of the patcher. You can view the activity of any instance of the patcher up to the number of voices (set by the `voices` message or by an argument to the `poly~` object). With no arguments, the `open` message opens the instance that is currently the target (see the `target` message).

### `setvalue instance-index message message arguments?`

Direct a message to an individual voice

The word `setvalue`, followed by both an instance index (starting at 1) and any message, sends the message to an individual voice of within the MC wrapper. `setvalue 0`, followed by a message, sends the message to all voices. The `setvalue` message can be used in any inlet. The instance index specified by `setvalue` overrides the current value of the `target` attribute but leaves it unchanged after the message has been sent.

### `threadcount number of threads`

Set the number of threads used to divide `poly~` instances' audio processing

The word `threadcount`, followed by a number, sets the number of threads used to divide `poly~` instances' audio processing. The default is the number of processor cores available in your computer. Typically, the number of threads should be set to the number of processor cores in your computer for best performance. This can also be accomplished by sending the message `threadcount 0`. If a `poly~` object has sixteen instances and the threadcount is 4, four of the `poly~` instances will process audio in each of four threads.

### `up sampling-factor`

Upsample the audio on the currently loaded patcher

Use the `up` message followed by a number which is a power of two to upsample local DSP processing on the currently loaded patcher (e.g., `up 2` specifies 88200 Hz at a sampling rate of 44100 Hz). Upsampling is not dynamic. DSP must be restarted before the change can take effect. Although both `up` and `down` are permissible messages to the `poly~` object, the `down` message takes precedence over `up`.

### `wclose instance-index`

Close a numbered patcher instance's window

Closes the window for the numbered instance specified by the argument. If no number argument is used, `wclose` will close the patcher window with the highest numbered index.

## Attributes

### args `(atom, size 20, get/set)`

*Arguments*

Arguments for the Loaded Patch

When using messages to specify arguments for a `poly~` object's loaded patch, the patch must be reloaded by setting the `patchername` attribute for new arguments to take effect after initial load.

### filterparams `(int, get/set)`

*Parameter Filter Mode*

Parameter Filter Mode

When enabled, Parameters defined via classical Parameter objects, like `live.dial` or `number` with `parameter_enable` turned on, will not appear in the top-level patcher's Parameter list. Parameters defined via the `param` object will always be published to the top-level. Filtered parameters will appear in a `poly~`-local Parameter list, similar to how Parameters appear inside of the `amxd~` object.

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Filter non-'param' Parameters` — Filter non- `param` Parameters

### legacynotemode `(int, get/set)`

*Legacy Note Mode*

Legacy Note Mode

When set to 1, `legacynotemode` allows note and midinote messages to use the old (pre Max 8) voice assignment algorithm, which continues to play voice 1. When set to 0, note and midinote messages cycle through the least recently used voice.

Default: `0`

### midimode `(int, get/set)`

*Send MIDI Events to All Voices*

Send MIDI Events to All Voices

When midimode is set to '1', all MIDI messages sent to `poly~` will be sent to all voices. Note that this does not apply to `mpeevent` messages. In order to send all `mpeevent` messages to all voices, use a '-1' value for the voice argument, eg: 'mpeevent 1 1 2 210 117' (an aftertouch message to all voices).

Default: `0`

### mpemode `(int, get/set)`

*Use MPE Channel as Voice*

Use MPE Channel as Voice

When this attribute is set to '1', `poly~` will perform direct voice allocation based on the voice argument of an mpeevent message.

Default: `0`

### parallel `(int, get/set)`

*Parallel Processing*

Parallel Processing Toggle

When this attribute is set to enable parallel processing, the `poly~` object enables the use of multiple threads to run audio processing for all patcher instances. If disabled `poly~` runs all patcher instances in the audio processing thread. The DSP chain must be restarted whenever the parallel attribute is changed. This attribute is disabled it when Max is hosted by the Live application. **Note:** At this time, you cannot specify a single subpatcher on a different core. When enabled, this attribute splits up the number of voices between the number of processors available. It is primarily intended for patches that use a significant amount of CPU within multiple voices of the same `poly~` object, and the multithreading overhead is primarily useful for larger signal vector sizes (at least 32 or greater). Other situations will not benefit. Using the default threadcount (which is equal to the number of physical cores) is best.

### patchername `(symbol, size 32, get/set)`

*Patcher File(s)*

Patcher File(s)

Sets the filename(s) of a patcher file or files loaded into the `poly~` object. The `poly~` object can load different patchers on different voices, specified as arguments to the patchername/patchernames attribute. If there is no voices argument to `poly~`, the total number of patchers specified by the typed-in `patchername` attribute will be the number of voices; if there is a voices argument, then patchers are repeated in a cycle up to the voice number. You cannot increase the number of voices in `poly~` by supplying more filenames to the `patchername` attribute than there are voices. However, you can use the `voices` attribute to increase the number of voices before setting the value of `patchername`.

### replicate `(int, get/set)`

*Replicate Inputs*

Replicate Inputs

TEXT_HERE

Default: `1`

### resampling `(int, get/set)`

*Use Resampling Filters*

Use Resampling Filters

Toggles the use of high-quality resampling filters. These filters are enabled by default.

### steal `(int, get/set)`

*Voice Stealing*

Voice Stealing Enable

Voice stealing enable causes the `poly~` object sends the data from the `note` or `midinote` messages to instances that are still marked "busy"; this can result in clicks depending on how the instances handle the interruption. Voice stealing is disabled by default.

### target `(int, get/set)`

*Target Voice Number*

Target Voice Number

The `poly~` instance that will receive subsequent messages (other than messages specifically used by the `poly~` object itself) arriving at the `poly~` object's inlets - for example, The message `target 2` routes messages to the second instance. If the `target` message specifies a value greater than the current number of instances (copies) of the loaded patcher, the message will be sent to the highest numbered instance (e.g., sending the message `target 2` to a `poly~` object containing only a single instance will send subsequent messages to the first instance). The message `target 0` sends input to *all* instances, and using any negative number value with the `target` message will disable input to all instances.

### voices `(int, get/set)`

*Number of Voices*

Number of Voices

### vs `(int, get/set)`

*Fixed Vector Size*

Signal Vector Size for the Loaded Patch

Specifies the signal vector size for the `poly~` object's loaded patch. The signal vector size will be set on the next compilation of the DSP chain. The `vs` message does not force a recompilation of the DSP chain. `vs 0` specifies no fixed vector size. The default is the current signal vector size.

### zone `(int, get/set)`

*MPE Zone Select*

MPE Zone Select

Use this attribute to set the MPE 'zone' that the `poly~` will listen to. The default is '0' (ignore zones).

Default: `0`

## See Also

- [in](in.md)
- [in~](in~.md)
- [out](out.md)
- [out~](out~.md)
- [mc.poly~](mc.poly~.md)
- [mcs.poly~](mcs.poly~.md)
- [patcher](patcher.md)
- [thispoly~](thispoly~.md)
- [param](param.md)
