# mc.vst~

**Module:** msp · **Category:** MSP Plug-ins, Multichannel

> Host VST, VST3 and Audio Unit plug-ins (multichannel)

Use the `vst~` object to load a real-time VST, VST3 or Audio Unit plug-in and use its audio processing in MSP. When `vst~` is instantiated as `mcs.vst~`, the plug-in's audio inputs are combined into a single multichannel inlet and its audio outputs are combined into a single multichannel outlet.

Some plug-ins have their own editing window, which is visible when you double-click on the object. Otherwise, double-clicking on the object displays a default parameter editing window. The number of signal inputs and outputs default to 2, but the number required by the plug-in may be less than that. If you want to specify a larger number of inputs and outputs, you can supply them as optional arguments. Audio plug-ins loaded into a `vst~` object can be synchronized by enabling the global transport (choose **GlobalTransport** from the Extras menu and click on the global transport's Activate button).

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0**: Audio/Control Input
- **1** (signal): Audio Input 2

## Outlets

- **0** (signal): Audio Output 1
- **1** (signal): Audio Output 2
- **2** (signal): Parameter Names
- **3** (signal): Parameter Index and Value When Changed
- **4** (signal): Plug-in Generated MIDI Events
- **5** (signal): Program Names
- **6** (signal): Subnames (VST Shell Plug-ins Only)
- **7** (signal): Preset Names (Audio Unit Plug-ins Only)

## Arguments

### number-of-inputs/outputs `int` *(optional)*

Number of inputs/outputs

If the first or first and second arguments are numbers, they set the number of audio inputs and outputs. If there is only one number, it sets the number of outlets. If there are two numbers, the first one sets the number of inlets and the second sets the number of outlets.

### VST-plugin-filename `symbol` *(optional)*

Plug-in filename

Sets the name of a VST or Audio Unit plug-in file to load when the object is created. You can load a plug-in after the object is created (or replace the one currently in use) with the `plug` message.

### preset-effects-name `symbol` *(optional)*

Preset name

After the plug-in name, a name containing preset effects for the plug-in can be specified. If found, it will be loaded after the plug-in has been loaded.

## Messages

### `int effect-program`

Change the plug-in preset

In left inlet: Changes the effect program of the currently loaded plug-in. The first program is number 1.

### `float effect-program`

Change the plug-in preset

In left inlet: Floating point values are converted to `int` values and used to change the effect program of the currently loaded plug-in. The first program is number 1.

### `list plugin-parameter setting`

Change a parameter value in the currently loaded plug-in

In left inlet: Changes a parameter value in the currently loaded plug-in. The first list element is the parameter number (starting at 1) and the second element is the parameter value. The second number should be a float between 0 and 1, where 0 is the minimum value of the parameter and 1 is the maximum.

### `anything plugin-parameter setting`

Set the value of a parameter

A symbol that names a plug-in parameter followed by a float between 0 and 1 set the value of the parameter.

### `(drag)`

Click and drag to load a plug-in

When a plug-in file is dragged from the file browser to a `vst~` object, the plug-in will be loaded.

### `(mouse)`

Double-click to open the plug-in's edit window

Double-clicking on a `vst~` object opens the plug-in's edit window.

### `disable mute-flag (0 or nonzero)`

Stop plug-in processing and output a zero signal

The word `disable`, followed by a non-zero argument, stops any further processing by the currently loaded plug-in and outputs a zero signal. `disable 0` enables processing for the plug-in.

### `drop`

Unload the currently loaded plugin.

### `get parameter-data-query-index or parameter-name`

Report parameter values and plug-in information

The word `get`, followed by a number or symbol argument, reports parameter values and plug-in information. This is output from the fifth-from-right outlet of `vst~` as a list with the query index (or plug-in info index) as the first element and the desired information as the second element. If a symbol argument is provided, and the symbol corresponds to the name of a parameter, the `get` message outputs the current parameter value (a float between 0 and 1) of the named parameter. Otherwise, nothing is output. If a number argument is provided, and the number argument is between 1 and the number of parameters of the currently loaded plug-in (inclusive), the `get` message outputs the current parameter value (a float between 0 and 1) of the numbered parameter. If the argument is 0 nothing is output. If a negative number argument is provided, the `get` message outputs a list with the first element specifying the number argument and the remaining elements specifying the following information: `get -1` the plug-in's number of inputs `get -2` the plug-in's number of outputs `get -3` the plug-in's number of programs (VST) or factory presets (Audio Unit) `get -4` the plug-in's number of parameters `get -5` whether the plug-in's canMono flag is set. This indicates that the plug-in can be used in either a stereo or mono context `get -6` 1 if the plug-in has its own edit window, 0 if it doesn't `get -7` 1 if the plug-in is a synth plug-in, 0 if it isn't `get -8` the unique ID of the plug-in as an integer value `get -9` four integer values representing the left, top, right, and bottom coordinates of the desired rectangle of the plug-in UI edit window `get -10` an integer value representing the initial delay of the plug-in in samples to allow you to automatically compensate for the plugin's latency in your patch `get -11` the plug-in's number of user preset files (Audio Unit only)

### `getsubnames`

Report a list of sub plug-in names when hosting a VST shell plug-in

In left inlet: When using the `vst~` object to host a VST shell plug-in (e.g., WaveShell) that is not instantiated with a specific plug-in name, the word `getsubnames` causes a list of sub plug-in names to be sent out the second-from-right outlet of the `vst~` object.

### `midievent MIDI-message (2 to 4 numbers)`

Send a MIDI event to the plug-in

The word `midievent`, followed by two to four numbers, sends a MIDI event to the plug-in. The first three number arguments are the bytes of the MIDI message. The fourth, optional, argument is a detune parameter used for MIDI note messages. The value ranges from -63 to 64 cents, with 0 being the default.

### `mpeevent MPE-messages`

Send MPE messages

Send MPE messages to the hosted VST, VST3, or Audio Unit plug-in.

### `open window-coordinates`

Open the plug-in edit window

The word `open` with no arguments opens the plug-in's edit window. If the window was previously opened then the edit window location will persist. The word `open` followed by two integer values specifying the left and top window coordinates respectively will open or move the plug-in's edit window to the given coordinates.

### `params`

Print a list of the plug-in's parameters

The word `params` causes a list of the plug-in's parameters to be sent out the sixth-from-right outlet.

### `pgmnames`

Output a list of the plug-in's program names

The word `pgmnames` causes a list of the plug-in's current program names to be sent out the right outlet.

### `plug plug-in-name`

Load a plug-in

In left inlet: The word `plug` with no arguments opens a standard open file dialog allowing you to choose a new VST or Audio Unit plug-in to host. The word `plug` followed by a symbol argument searches for plug-in with the specified name in the Max search path. If a new plug-in is opened and found, the old plug-in (if any) is discarded and the new one loaded. An optional second argument to the `plug` message can be used to specify a plug-in name within a shell plug-in (e.g., WaveShell). This can either be a symbolic plug-in name or an associated ID value as displayed by the `printids` message). For mc.vst~, if the attribute @mcisolate is set to 1, sending a plug message will allow the user to load a VST for each instance individually. When @mcisolate is set to 0, any plug message received loads that plug-in to all instances. When the Max application starts up, the system VST folder will be added to the max search path. On the Macintosh this is generally /Library/Audio/Plug-ins/VST/ and on windows this is the folder specified in the VSTPluginsPath string value under the registry key HKLM\Software\VST. On Mac OS, Audio Unit plug-ins will be scanned and.auinfo files for Apple built-in and user-installed plug-ins will be added to the search path.

### `plug_au filename`

Load AU plug-in.

Attempt to load an AudioUnit plug-in by name. Equivalent to `plug C74_AU:/<plug-in name>`.

### `plug_vst filename`

Load VST plug-in.

Attempt to load a VST plug-in by name. Equivalent to `plug C74_VST:/<plug-in name>`.

### `plug_vst3 filename`

Load VST3 plug-in.

Attempt to load a VST3 plug-in by name. Equivalent to `plug C74_VST3:/<plug-in name>`.

### `presetnames`

Output a list of the plug-in's user preset filenames

For Audio Unit plug-ins only, the word `presetnames` causes a list of the plug-in's user preset filenames to be sent out the right outlet.

### `printids`

Print a list of sub plug-in IDs for a VST shell plug-in to the Max Console

In left inlet: When using the `vst~` object to host a VST shell plug-in (e.g., WaveShell) that is not instantiated with a specific plug-in name, the word `printids` causes a list of sub plug-in IDs to be displayed in the Max Console.

### `read filename`

Read an effect program in bank or individual program format

With no arguments, `read` opens a standard open file dialog prompting for a file of effect programs, either in bank or individual program format. `read` accepts an optional symbol argument where it looks for a VST plug-in bank or effect program file in the Max search path.

### `scan scan type?`

Re-scan for new plug-ins.

Re-scan the system VST folders for new plug-ins. On the Macintosh this is generally /Library/Audio/Plug-ins/VST/ and on windows this is the folder specified in the VSTPluginsPath string value under the registry key HKLM\Software\VST. On Mac OS, Audio Unit plug-ins will be scanned and.auinfo files for Apple built-in and user-installed plug-ins will be added to the search path. The optional arguments 0, 1, 2, or 3, set the scan type to 0=default, 1=partial, 2=full, and 3=reset.

### `set effect-program-name`

Change the name of the current effect program

In left inlet: The word `set`, followed by a symbol, changes the name of the current effect program to the symbol.

### `signal`

Input to be processed by the plug-in

Input to be processed by the plug-in. If the plug-in is an instrument plug-in, the input will be ignored.

### `subname plug-in-name`

Load a shell VST plug-in

In left inlet: The word `subname`, followed by a plug-in name or plug-in ID, will cause a shell VST plug-in (e.g., WaveShell) to be re-instantiated with the specified name/ID.

### `sysexevent sample-offset? sysex-bytes`

Send a system exclusive message to a plugin.

The word `sysexevent`, followed by a sequence of numbers, sends a sysex message to the plug-in. The message should be complete and properly formatted (e.g. with a header `240` ( `240`) byte and a trailing `247` ( `247`) byte). If the first number in the list is *not* `240` ( `240`), it will be interpreted as a sample offset for the message.

### `unplug`

Unload the currently loaded plugin.

### `wclose`

Close the plug-in edit window

Closes the plug-in's edit window.

### `write file/pathname`

Write an effect program file

For VST plug-ins, with no arguments, `write` opens a standard Save As dialog box prompting you to choose the name and type of the effect program file (single program or bank). `write` accepts an optional symbol argument that specifies a full or partial destination pathname. An individual program file is written in this case. For Audio Unit plug-ins, the filename argument is required, and specifies the name of a user preset that will be written to a standard plug-in user preset location.

### `writebank program-bank-file/pathname`

Write an effect program bank file

With no arguments, `writebank` opens a standard Save As dialog box prompting you to choose the name of the effect program bank file. `writebank` accepts an optional symbol argument that specifies a full or partial destination pathname. For Audio Unit plug-ins, the `writebank` message is the same as `write` and saves only the current settings to a named file.

### `writepgm inividual-effect-program-file/pathname`

Write an individual effect program file

With no arguments, `writepgm` opens a standard Save As dialog box prompting you to choose the name of the individual effect program file. `writepgm` accepts an optional symbol argument that specifies a full or partial destination pathname. For Audio Unit plug-ins, the `writepgm` message is the same as `write` and saves the current settings to a named file.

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

### annotation_name `(symbol, get/set)`

*Info View Title*

Annotation Name

TEXT_HERE

### autosave `(int, get/set)`

*Autosave Snapshot*

Autosave Snapshot

TEXT_HERE

Default: `1`

### bypass `(int, get/set)`

*Bypass*

Bypass

Bypasses plug-in processing and passes all audio through the `vst~` object.

Default: `0`

### currentplug `(atom, get)`

*Currently Loaded Plugin*

Currently Loaded Plugin

TEXT_HERE

### enablehscroll `(int, get/set)`

*Enable Horizontal Scrollbar*

Enable Horizontal Scrollbar

TEXT_HERE

Default: `0`

### enablevscroll `(int, get/set)`

*Enable Vertical Scrollbar*

Enable Vertical Scrollbar

TEXT_HERE

Default: `1`

### floateditorwindow `(int, get/set)`

*Float Editor Window*

Float Editor Window

TEXT_HERE

Default: `0`

### genericeditor `(int, get/set)`

*Always Use Generic Editor*

Use Generic Editor

Use a generic editor interface for a plug-in. Note that some Audio Unit plug-ins will not show generic interfaces.

Default: `0`

### legacytransport `(int, get/set)`

*Legacy Transport Mode*

Legacy Transport Mode

Previous versions of Max did not correctly link the Max transport with plug-ins' internal transport. If existing patchers require the old behavior for proper operation, this attribute can be enabled for backward compatibility. The new behavior (attribute disabled) is generally preferable.

Default: `0`

### mcisolate `(int, get/set)`

*Isolate Parameter Changes*

Isolate Parameter Changes

Isolate parameter changes to a specified channel.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### prefer `(symbol, get/set)`

*Preferred Plug-in Format*

Preferred Plug-in Format

In the absence of other information, such as an absolute path to a plug-in file or an explicit typed plug-in path (e.g. `C74_VST:/[pluginname]`, `C74_VST3:/[pluginname]`, or `C74_AU:/[pluginname]` on OSX), the `prefer` attribute will be used to preferentially load one type of plug-in before other available formats when using the `plug` message. Note that the variations `plug_vst`, `plug_vst3`, and `plug_au` can also be used to override the specified preference.

Default: `VST`

Values:
- `VST` — TEXT_HERE
- `VST3` — TEXT_HERE
- `AudioUnit` — TEXT_HERE

### transport `(symbol, get/set)`

*Transport Name*

Transport Name

Sets the transport name. By default, this is unset, and the `vst~` object will use the default transport (the Global Transport in Max, Live's transport in Max for Live). Setting this enables sync to [user-defined transports and clock sources](transport).

### valuemode `(int, get/set)`

*Parameter Value Output Format*

Parameter Value Output Format

Determines the output at the `vst~` object's fifth-from-right outlet. In Value mode (the default: 0), the object will send the parameter's index followed by a floating-point value between 0. and 1. (e.g. `2 0.25`). In String mode (1), the object will send the parameter's index followed by a symbol value (e.g. `2 -6dB`). In Both mode (2), the object will send the parameter's index followed by a floating-point value and a symbol value (e.g. `2 0.25 -6dB`).

Default: `0`

Values:
- `Value` — Output parameter's normalized value (0. - 1.)
- `String` — Output parameter's symbolic value
- `Both` — Output parameter's normalized value followed by the symbolic value

## See Also

- [amxd~](amxd~.md)
