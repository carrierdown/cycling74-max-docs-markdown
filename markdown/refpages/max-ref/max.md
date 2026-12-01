# max

**Module:** max · **Category:** Unlisted

> Max

This is where you send those messages

**Tags:** TEXT_HERE

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `about ARG_NAME_0`

TEXT_HERE

### `audiosetup ARG_NAME_0`

TEXT_HERE

### `bringalltofront ARG_NAME_0`

TEXT_HERE

### `buildcollective name filename`

Build a collective

The word `buildcollective`, followed by a reference name symbol and an output filename, builds a collective using the patcher associated with the symbol. The collective is named with the output filename.

### `buildplugin ARG_NAME_0 ARG_NAME_1`

TEXT_HERE

### `cascade ARG_NAME_0`

TEXT_HERE

### `checkforupdates ARG_NAME_0`

TEXT_HERE

### `checkpreempt receive-name`

Report overdrive mode

The word `checkpreempt`, followed by a symbol, sends the current Overdrive mode to the `receive` object named by the symbol.

### `clean`

Causes Max not to display a Save Changes dialog when you close a window or quit, even if there are windows that have been modified.

Causes Max not to display a Save Changes dialog when you close a window or quit, even if there are windows that have been modified. This is useful in conjunction with the `quit` message.

### `closeall ARG_NAME_0`

TEXT_HERE

### `closefile name`

Close a file that was opened with the `openfile` message

The word `closefile`, followed by a symbol, closes the patcher file previously opened with the `openfile` message to Max associated with the symbol.

### `db.reset ARG_NAME_0`

TEXT_HERE

### `debug ARG_NAME`

Toggle debug posts to the Max Console.

The word `debug`, followed by a zero or one, toggles the sending of Max's internal debugging output to the Max Console. Debug information may be of limited use for anyone who isn't debugging Max itself.

### `debugpanel ARG_NAME_0`

TEXT_HERE

### `deeplink ARG_NAME_0`

TEXT_HERE

### `defaultglcontext ARG_NAME_0`

Set the default GL context

Sets the default OpenGL context.

### `defaults ARG_NAME_0`

TEXT_HERE

### `definecommand ARG_NAME_0`

TEXT_HERE

### `definecommandinstructions ARG_NAME_0`

TEXT_HERE

### `definemodule ARG_NAME_0`

TEXT_HERE

### `deps.clear`

TEXT_HERE

### `deps.update`

TEXT_HERE

### `disablealldebugging ARG_NAME_0`

TEXT_HERE

### `docintro ARG_NAME_0`

TEXT_HERE

### `doclive ARG_NAME_0`

TEXT_HERE

### `docnew ARG_NAME_0`

TEXT_HERE

### `doctesting ARG_NAME_0`

TEXT_HERE

### `documentation ARG_NAME_0`

TEXT_HERE

### `dspstatus ARG_NAME`

Open the Audio Status Window

The word `dspstatus` will open the Audio Status Window

### `dumppathcache`

Report the path cache

TEXT_HERE

### `editcolors ARG_NAME_0`

TEXT_HERE

### `editor ARG_NAME_0`

TEXT_HERE

### `enablepathcache ARG_NAME`

Turn on Max's search path cache.

The word `enablepathcache`, followed by a zero or one, turns on (or off) Max's search path cache. This should only be done if you noticed unusual behavior when opening files.

### `example ARG_NAME_0`

TEXT_HERE

### `examplebyname ARG_NAME_0`

TEXT_HERE

### `externs`

List all of the external objects currently loaded in the Max Console.

### `extra ARG_NAME_0`

TEXT_HERE

### `extrabyname ARG_NAME_0`

TEXT_HERE

### `extrapackage ARG_NAME_0`

TEXT_HERE

### `fileformat extension filetype`

Associate a filename extension with a particular filetype.

The word `fileformat`, followed by two symbols that specify a file extension and a four-character file type, tells Max to associate a filename extension with a particular filetype. The message `max fileformat.tx TEXT` associates the extension *.tx* with TEXT (text) files. This allows a user to send a message read george and locate a file with the name *george.tx*. It also ensures that files with the extension *.tx* will appear in a standard open file dialog where text files can be chosen.

### `filepreferences ARG_NAME_0`

TEXT_HERE

### `forcestartuptour ARG_NAME_0`

TEXT_HERE

### `getarch receive-name`

Report the current computing architecture.

The word `getarch`, followed by a symbol used as the name of a `receive` object, causes Max to report the current computing architecture to the named `receive` object.

### `getdefaultpatcherheight receive-name`

Report the current default patcher height in pixels.

The word `getdefaultpatcherheight` followed by a symbol used as the name of a `receive` object, causes Max to report the current default patcher height in pixels to the named `receive` object (See also the `setdefaultpatcherheight` message to Max.)

### `getdefaultpatcherwidth receive-name`

Report the current default patcher width in pixels.

The word `getdefaultpatcherwidth`, followed by a symbol used as the name of a `receive` object, causes Max to report the current default patcher width in pixels to the named `receive` object (See also the `setdefaultpatcherwidth` message to Max.)

### `getenablepathcache receive-name`

Report whether the path cache is enabled.

The word `getenablepathcache`, followed by a symbol used as the name of a `receive` object, will report whether the path cache is enabled to the named `receive` object. (See also the `enablepathcache` message to Max.)

### `geteventinterval receive-name`

Report the event interval.

The word `geteventinterval`, followed by a symbol used as the name of a `receive` object, will report the event interval to the named `receive` object. (See also the `seteventinterval` message to Max.)

### `getgfxengine ARG_NAME_0`

TEXT_HERE

### `getpollthrottle receive-name`

Report the current poll throttle value.

The word `getpollthrottle`, followed by a symbol used as the name of a `receive` object, causes Max to report the current poll throttle value to the named `receive` object. (See also the `setqueuethrottle` message to Max.)

### `getqueuethrottle receive-name`

Report the current queue throttle value.

The word `getqueuethrottle`, followed by a symbol used as the name of a `receive` object, causes Max to report the current queue throttle value to the named `receive` object. (See also the `setpollthrottle` message to Max.)

### `getrefreshrate receive-name`

Report the current refresh rate in fps

The word `getrefreshrate`, followed by a symbol used as the name of a `receive` object, causes Max to report the current refresh rate in frames per second (fps) to the named `receive` object. (See also the `refreshrate` message to Max.)

### `getruntime receive-name`

Report if the current version of Max is a runtime version.

The word `getruntime`, followed by a symbol used as the name of a `receive` object,sends a 1 to the named `receive` object if the current version of Max is a runtime version, and a 0 if not.

### `getslop receive-name`

Report the scheduler slop value.

The word `getslop`, followed by a symbol used as the name of a `receive` object, reports the scheduler slop value to the named `receive` object. (See also the `setslop message` to Max.)

### `getsupportinfo ARG_NAME_0`

TEXT_HERE

### `getsysqelemthrottle receive-name`

Report the maximum number of patcher UI update events processed at a time.

The word `getqueuethrottle`, followed by a symbol used as the name of a `receive` object, reports the maximum number of patcher UI update events processed at a time to the named `receive` object. (See also the `setsysqelemthrottle` message to Max.)

### `getsystem receive-name`

Report the name of the system (macintosh or windows).

The word `getsystem`, followed by a symbol used as the name of a `receive` object, will report the name of the system (macintosh or windows) to the named `receive` object.

### `getversion receive-name`

Report the Max version number.

The word `getversion`, followed by a symbol used as the name of a `receive` object, will report the Max 6 version number in HEX format (e.g. 6.0.0 is reported as 1536) to the named `receive` object.

### `gfxengine ARG_NAME_0`

TEXT_HERE

### `hidecursor`

Hide the cursor

Hides the cursor if it is visible.

### `hidemenubar`

Hide the menu bar.

Hides the menu bar. Although the pull-down menus are not available when the menu bar is hidden, menu shortcut (accelerator) keys continue to work.

### `hidesubs ARG_NAME_0`

TEXT_HERE

### `htmlref object`

Look for an html file in the search path.

The word `htmlref`, followed by an object name as a symbol, looks for a file called *<object-name>*.html in the search path. If found, a web browser is opened to view the page.

### `install ARG_NAME_0`

TEXT_HERE

### `jitindex ARG_NAME_0`

TEXT_HERE

### `jopen ARG_NAME_0`

TEXT_HERE

### `keycommands ARG_NAME_0`

TEXT_HERE

### `launchbrowser URL`

Open a URL in a web browser.

The word `launchbrowser`, followed by a URL as a symbol, opens a web browser to view the URL. For example:

### `learnpage ARG_NAME_0`

TEXT_HERE

### `lookupcommand ARG_NAME_0`

TEXT_HERE

### `lookupcommandinstructions ARG_NAME_0`

TEXT_HERE

### `lowprioritycollectives ARG_NAME_0`

TEXT_HERE

### `magnifier ARG_NAME_0`

TEXT_HERE

### `maxindex ARG_NAME_0`

TEXT_HERE

### `maxinwmenu value`

Enable 'Status' menu item.

When using the runtime version of Max, `maxinwmenu`, followed by the number 1, will place an item called Status in the Windows menu, allowing users to see the Max Console (labeled Status in the runtime version). When `maxinwmenu` is followed by 0 the menu item is not present. The default is for the Status item to be present in the Windows menu.

### `maxwindow ARG_NAME_0`

TEXT_HERE

### `midi config`

Configure the system MIDI object.

The word `midi`, followed by a variable-length message, allows messages to be sent to configure the system MIDI object. The following is a list of the available options: `autosetup`: Duplicates the action of clicking on the Auto Setup button in the MIDI Setup window `portabbrev` *<innum / outnum>* *<portname>* *<abbrev>*: *innum* specifies an input port, *outnum* specifies an output port, *portname* is the name of the port as a single symbol (i.e. It is necessary to use double quotes). An *abbrev* value is 0 for no abbrev (- in menu), 1 for 'a' and 26 for 'z' `portenable` *<portname>* *<0/1>*: Enables (1) or disables (0) the port specified by *portname*. All ports are enabled by default. `portoffset` *<innum / outnum>* *<portname>* *<offset>*: Similar to `portabbrev`, but offset is the channel offset added to identify input or output ports when a MIDI object can send to or receive from multiple ports by channel number. Must be a multiple of 16 (e.g. `max midi portoffset innum PortA 16` sets the channel offset for PortA device to 16). `midilist`: Prints the names of all current MIDI devices in the Max Console. (See also MIDI Messages to Max, above.)

### `midisetup ARG_NAME_0`

TEXT_HERE

### `minimizeall ARG_NAME_0`

TEXT_HERE

### `moveallwindowstomaindisplay ARG_NAME_0`

TEXT_HERE

### `mspindex ARG_NAME_0`

TEXT_HERE

### `newfromclipboard ARG_NAME_0`

TEXT_HERE

### `newjpatcher ARG_NAME_0`

TEXT_HERE

### `newpatcher ARG_NAME_0`

TEXT_HERE

### `newproj ARG_NAME_0`

TEXT_HERE

### `newtable ARG_NAME_0`

TEXT_HERE

### `newtext ARG_NAME_0`

TEXT_HERE

### `newtimeline ARG_NAME_0`

TEXT_HERE

### `notypeinfo value`

Save files with Mac OS type information.

(Macintosh) The word `notypeinfo`, followed by zero or one, sets whether Max saves files with traditional Mac OS four-character type information. By default, Max does save this information in files.

### `objectfile object-name filename`

Create a mapping between an object and its filename.

The word `objectfile`, followed by two symbols that specify an object name and a file name, creates a mapping between the external object and its filename. For example, the `*~` object is in a file called *times~* so at startup Max executes the command `max objectfile *~ times~`.

### `open ARG_NAME_0`

TEXT_HERE

### `openastext ARG_NAME_0`

TEXT_HERE

### `opendoc ARG_NAME_0`

TEXT_HERE

### `openfile reference-name filename`

Open a patcher.

The word `openfile`, followed by two symbols that specify an reference name and a file name or path name, attempts to open the patcher with the specified name. If successful, the patcher is associated with the reference symbol, which can be passed as argument to the `buildcollective`, `buildplugin`, and `closefile` messages to Max. The `openfile` message is intended for batch collective building.

### `openhelp ARG_NAME_0 ARG_NAME_1`

TEXT_HERE

### `openiomappings ARG_NAME_0`

TEXT_HERE

### `openrecent ARG_NAME_0`

TEXT_HERE

### `openrecenthelpfile ARG_NAME_0`

TEXT_HERE

### `openrecentproject ARG_NAME_0`

TEXT_HERE

### `opentutorial ARG_NAME_0`

TEXT_HERE

### `openunibrowser ARG_NAME_0`

TEXT_HERE

### `openweb ARG_NAME_0`

TEXT_HERE

### `optionsdirty`

TEXT_HERE

### `paths`

List the current search paths in the Max Console.

List the current search paths in the Max Console. There is a button in the File Preferences window that does this.

### `postobjectcasts ARG_NAME_0`

TEXT_HERE

### `preempt value`

Toggle Overdrive mode.

The word `preempt`, followed by a one (on) or zero (off), toggles Overdrive mode.

### `preferences ARG_NAME_0`

TEXT_HERE

### `pupdate horizontal vertical`

Move the mouse cursor.

The word `pupdate`, followed by two integer values that specify horizontal and vertical position, moves the mouse cursor to that global location.

### `purgemididevices`

Purge the missing MIDI device cache.

Max maintains a cache of the [MIDI Setup](midi) settings for known, but detached MIDI devices. Sending the message `purgemididevices` to Max will 'forget' any missing devices.

### `quit`

Quit the Max application.

Quits the Max application; equivalent to choosing `Quit` from the File menu. If there are unsaved changes to open files, and you haven't sent Max the `clean` message, Max will ask whether to save changes.

### `recentbyname ARG_NAME_0`

TEXT_HERE

### `recentfile ARG_NAME_0 ARG_NAME_1 ARG_NAME_2`

TEXT_HERE

### `recentproject ARG_NAME_0 ARG_NAME_1 ARG_NAME_2`

TEXT_HERE

### `recentprojectbyname ARG_NAME_0`

TEXT_HERE

### `reference ARG_NAME_0`

TEXT_HERE

### `refresh`

Causes all Max Consoles to be updated.

### `refreshrate FPS`

Set the rate limit at which the UI for user interface objects is updated.

The word `refreshrate`, followed by a number, sets the rate limit, in frames per second, at which user interface objects are updated. Better visual performance can be achieved - at the cost of a slight performance decrease in Jitter, and little or no performance decrease for audio processing - by specifying a higher frame rate.

### `relaunchmax`

TEXT_HERE

### `restoreall ARG_NAME_0`

TEXT_HERE

### `resume ARG_NAME_0`

TEXT_HERE

### `rnbo_class_is_loaded ARG_NAME_0`

TEXT_HERE

### `runfuzzyfloatcmptests`

TEXT_HERE

### `runtime value`

Execute a message if the current version of Max is a runtime version.

The word `runtime`, followed by a zero or one and a message, executes the message if the current version of Max is a runtime version (1) or non-runtime (0).

### `runtime_newtext ARG_NAME_0`

TEXT_HERE

### `savesingletonspref`

TEXT_HERE

### `sendapppath receive-name`

Report the path of the Max application.

The word `sendapppath`, followed by a symbol, sends a symbol with the path of the Max application to the `receive` object named by the symbol.

### `sendrecentlist ARG_NAME_0`

TEXT_HERE

### `sendrecentprojectlist ARG_NAME_0`

TEXT_HERE

### `sendtonamed value`

Send a message to a named receive object

TEXT_HERE

### `setautosteptime ARG_NAME_0`

TEXT_HERE

### `setdefaultpatcherheight pixels`

Set the default patcher height in pixels.

The word `setdefaultpatcherheight`, followed by an integer value greater than 100, sets the default patcher height in pixels.

### `setdefaultpatcherwidth pixels`

Set the default patcher width in pixels.

The word `setdefaultpatcherwidth`, followed by an integer value greater than 100, sets the default patcher width in pixels.

### `seteventinterval value`

Set the time between calls of the event-level timer.

The word `seteventinterval`, followed by an integer value, sets the time between invocations of the event-level timer (The default value is 2 milliseconds). The event-level timer handles low priority tasks like drawing user interface updates and playing movies.

### `setillustrationmode ARG_NAME_0 ARG_NAME_1`

TEXT_HERE

### `setpollthrottle value`

Set the maximum number of events the scheduler executes each time it is called.

The word `setpollthrottle`, followed by an integer, sets the maximum number of events the scheduler executes each time it is called (The default value is 20). Setting this value lower may decrease accuracy of timing at the expense of efficiency.

### `setqueuethrottle value`

Set the maximum number of events handled at low-priority each time the low-priority queue handler is called.

The word `setqueuethrottle`, followed by an integer value, sets the maximum number of events handled at low-priority each time the low-priority queue handler is called (The default value is 2). Changing this value may affect the responsiveness of the user interface.

### `setslop value`

Set the scheduler slop value (ms).

The word `setslop`, followed by a floating-point value, sets the scheduler slop value - the amount of time a scheduled event can be earlier than the current time before the time of the event is adjusted to match the current time. The default value is 25 milliseconds.

### `setsysqelemthrottle value`

Set the maximum number of patcher UI update events to process at a time.

The word `setsysqelemthrottle`, followed by a number, sets the maximum number of patcher UI update events to process at a time. Lower values can lead to more processing power available to other low-priority Max processes, and higher values make the user interface more responsive (especially when using many bpatchers).

### `shortcuts ARG_NAME_0`

TEXT_HERE

### `showauthorizationwindow ARG_NAME_0`

TEXT_HERE

### `showcursor`

Show the cursor if it is hidden.

Shows the cursor if it is hidden.

### `showdoc ARG_NAME_0`

TEXT_HERE

### `showlastrefpage ARG_NAME_0`

TEXT_HERE

### `showlastuserguidepage ARG_NAME_0`

TEXT_HERE

### `showmenubar`

Show the menu bar

Shows the menu bar after it has been hidden with `hidemenubar`.

### `showprefsfolder`

Reveal the location of the preferences folder

Reveal the location of Max's preferences folder in the Finder/Explorer.

### `showtour ARG_NAME_0`

TEXT_HERE

### `showunibrowser ARG_NAME_0`

TEXT_HERE

### `showuserguide ARG_NAME_0`

TEXT_HERE

### `showwelcomescreen ARG_NAME_0`

TEXT_HERE

### `size`

Report the number of symbols in the symbol table.

Prints the number of symbols in the symbol table in the Max Console.

### `snaptogrid ARG_NAME_0`

TEXT_HERE

### `startglobalrecord`

TEXT_HERE

### `startuptour ARG_NAME_0`

TEXT_HERE

### `stopglobalrecord`

TEXT_HERE

### `stopscheduler ARG_NAME_0`

TEXT_HERE

### `subwindow ARG_NAME_0`

TEXT_HERE

### `subwindow2 ARG_NAME_0`

TEXT_HERE

### `supportpage ARG_NAME_0`

TEXT_HERE

### `system OS`

Execute a message if Max is running on the named OS

TEXT_HERE

### `template ARG_NAME_0`

TEXT_HERE

### `templatebyname ARG_NAME_0`

TEXT_HERE

### `tilehorizontally ARG_NAME_0`

TEXT_HERE

### `tilevertically ARG_NAME_0`

TEXT_HERE

### `traceabort ARG_NAME_0`

TEXT_HERE

### `traceautostep ARG_NAME_0`

TEXT_HERE

### `tracecontinue ARG_NAME_0`

TEXT_HERE

### `tracedisable ARG_NAME_0`

TEXT_HERE

### `traceenable ARG_NAME_0`

TEXT_HERE

### `tracepause ARG_NAME_0`

TEXT_HERE

### `tracestep ARG_NAME_0`

TEXT_HERE

### `userdb.purge`

TEXT_HERE

### `userdb.reset`

TEXT_HERE

### `userdb.resetvalidated`

TEXT_HERE

### `window ARG_NAME_0`

TEXT_HERE

## Attributes

### assistance `(int, get/set)`

*Assistance Bubbles*

Assistance Bubbles

When enabled, bubbles appear to describe objects' inlets and outlets when you move the cursor over them. When disabled, the descriptions appear in the Clue Window.

### autoboxedit_patching `(int, get/set)`

*Typing Edits Selected Box*

Edit Box on Click (patching mode)

When enabled, clicking once on a box selects its text for editing when in patching mode.

### autocompletionspace `(int, get/set)`

*Space Bar Accepts Autocompletion*

Space Bar Accepts Autocompletion

If enabled, a space bar will accept the currently highlighted autocompletion value. If disabled, the space bar will insert a space into an object box without choosing the autocompletion text.

### autoconnectusesmouseposition `(int, get/set)`

*Mouse Position Determines Auto-Connection*

Mouse position determines inlet/outlet autoconnection

If enabled, a new auto-connected object will be created just below or above an inlet or outlet that is closest to the current mouse location. If disabled, new auto-connected objects will always connect to the first inlet or outlet, though the object will be created at the mouse location.

### autolockunselected `(int, get/set)`

*Operate While Unlocked*

Operate While Unlocked

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Last Used` — TEXT_HERE

### checkforupdates `(int, get/set)`

*Check for Updates*

Check for updates automatically

Sets the automatic update checking.

### colortheme `(atom, get/set)`

*Color Theme*

Color Theme

Selects an available color theme for the Max interface.

Values:
- `dark-bronzite` — TEXT_HERE
- `dark-graphite` — TEXT_HERE
- `dark-lazurite` — TEXT_HERE
- `dark-over-light` — TEXT_HERE
- `dark-over-medium` — TEXT_HERE
- `dark-over-midlight` — TEXT_HERE
- `deepdark-carbon` — TEXT_HERE
- `deepdark-earth` — TEXT_HERE
- `deepdark-slate` — TEXT_HERE
- `default` — TEXT_HERE
- `light-desert` — TEXT_HERE
- `light-ice` — TEXT_HERE
- `light-rose` — TEXT_HERE
- `light-snow` — TEXT_HERE
- `light` — TEXT_HERE
- `live-dark-contrast` — TEXT_HERE
- `live-dark` — TEXT_HERE
- `live-light-contrast` — TEXT_HERE
- `live-light` — TEXT_HERE
- `max7` — TEXT_HERE
- `max8` — TEXT_HERE
- `middark-axinite` — TEXT_HERE
- `middark-garnet` — TEXT_HERE
- `middark-hematite` — TEXT_HERE
- `middark-sodalite` — TEXT_HERE
- `midlight-ash` — TEXT_HERE
- `midlight-sandstone` — TEXT_HERE
- `midlight-steel` — TEXT_HERE
- `solarized` — TEXT_HERE

### colortitlebar `(int, get/set)`

*Color Titlebar*

Color Titlebar

TEXT_HERE

### constrainduplicates `(int, get/set)`

*Keep Duplicated Objects in View*

Keep Duplicated Objects in View

When enabled, using Duplicate (Edit > Duplicate), duplicated objects will be placed inside the current patcher view. When disabled, objects will be dulplicated relative to original object position without regard to patcher view.

### crashrecovery `(symbol, get/set)`

*Recover Edits After Crash*

Recover Edits After Crash

Sets how patch edits are restored after a crash. When set to "Always", previous patch edits will be restored when Max is restarted. When set to "Never", no edits will be restored. If set to "Ask", the user will be prompted whether to restore patch edits.

Values:
- `Ask` — TEXT_HERE
- `Always` — TEXT_HERE
- `Never` — TEXT_HERE

### dbupdatecomplete `(int, get/set)`

*Database Update Complete*

Database Update Complete

TEXT_HERE

### debugqueuesize `(int, get/set)`

*Illustration Mode Event Queue Size*

Illustration Mode Event Queue Size

TEXT_HERE

### default_template `(symbol, get/set)`

*Default Patcher Template*

Default Patcher Template

Sets the default patcher template used for new patches.

Values:
- `<none>` — TEXT_HERE
- `Abl.EffectModules` — TEXT_HERE
- `Cardinal` — TEXT_HERE
- `Chesterfield` — TEXT_HERE
- `Default Max 7` — TEXT_HERE
- `Generalissimo` — TEXT_HERE
- `GreenScreen` — TEXT_HERE
- `IceCubeTray` — TEXT_HERE
- `MP-Rnbo` — TEXT_HERE
- `MaxScore Combo` — TEXT_HERE
- `SynthBuildingBlocks` — TEXT_HERE
- `TheSands` — TEXT_HERE
- `audiostart` — TEXT_HERE
- `bigfont` — TEXT_HERE
- `bigpatcher` — TEXT_HERE
- `kiwi` — TEXT_HERE
- `oopsy_bluemchen` — TEXT_HERE
- `oopsy_field` — TEXT_HERE
- `oopsy_nehcmeulb` — TEXT_HERE
- `oopsy_patch` — TEXT_HERE
- `oopsy_patch_sm` — TEXT_HERE
- `oopsy_petal` — TEXT_HERE
- `oopsy_pod` — TEXT_HERE
- `oopsy_versio` — TEXT_HERE
- `opengl_starter` — TEXT_HERE
- `spat5-template` — TEXT_HERE

### defaultcachesize `(float, get/set)`

*Default Cache Size*

Default Cache Size

Sets the default cache size (in gigabytes) for jit.movie and jit.playlist objects when instantiated using viddll the engine.

### defaultglcontext `(symbol, get/set)`

*Default GL Context*

Default GL Context

Sets the name of the default GL context, e.g. "myContext". When set, any GL or animation object that doesn’t have a user provided context will be added to this context. A jit.world, jit.window, jit.pwindow or jit.matrix of the same name must also be instantiated.

### defaultm4ldevicesfolder `(symbol, get/set)`

*Default Folder for Max for Live Device Projects*

Default Folder for Max for Live Device Projects

Sets the default folder for Max for Live projects.

### defaultpatchersize `(int, get/set)`

*Default Patcher Size*

Default Patcher Size

TEXT_HERE

Values:
- `Small` — TEXT_HERE
- `Medium` — TEXT_HERE
- `Large` — TEXT_HERE

### defaultprojectsfolder `(symbol, get/set)`

*Default Folder for Projects*

Default Folder for Projects

Sets the default folder for Max projects.

### disablevirtualmididestinations `(int, get/set)`

TEXT_HERE

### disablevirtualmidisources `(int, get/set)`

TEXT_HERE

### dsp_cpulimit `(symbol, get/set)`

*CPU Limit*

CPU Limit

TEXT_HERE

### dsp_driver `(int, get/set)`

*Audio Driver*

Audio Driver

TEXT_HERE

Values:
- `None` — TEXT_HERE
- `Core Audio` — TEXT_HERE
- `NonRealTime` — TEXT_HERE
- `ad_portaudio Core Audio` — TEXT_HERE

### dsp_inputdevice `(symbol, get/set)`

*Input Device*

Input Device

TEXT_HERE

Values:
- `None` — TEXT_HERE
- `System Device: MacBook Pro Microphone` — TEXT_HERE
- `benphone Microphone` — TEXT_HERE
- `MacBook Pro Microphone` — TEXT_HERE

### dsp_iovectorsize `(symbol, get/set)`

*I/O Vector Size*

I/O Vector Size

TEXT_HERE

Values:
- `32` — TEXT_HERE
- `64` — TEXT_HERE
- `128` — TEXT_HERE
- `256` — TEXT_HERE
- `512` — TEXT_HERE
- `1024` — TEXT_HERE
- `2048` — TEXT_HERE

### dsp_option1 `(symbol, get/set)`

*Option 1*

Option 1

TEXT_HERE

### dsp_option2 `(symbol, get/set)`

*Option 2*

Option 2

TEXT_HERE

### dsp_outputdevice `(symbol, get/set)`

*Output Device*

Output Device

TEXT_HERE

Values:
- `None` — TEXT_HERE
- `System Device: MacBook Pro Speakers` — TEXT_HERE
- `MacBook Pro Speakers` — TEXT_HERE

### dsp_overdrive `(symbol, get/set)`

*Overdrive*

Overdrive

TEXT_HERE

### dsp_samplerate `(symbol, get/set)`

*Sampling Rate*

Sampling Rate

TEXT_HERE

Values:
- `44100` — TEXT_HERE
- `48000` — TEXT_HERE
- `88200` — TEXT_HERE
- `96000` — TEXT_HERE

### dsp_siai `(symbol, get/set)`

*Scheduler in Audio Interrupt*

Scheduler in Audio Interrupt

TEXT_HERE

### dsp_signalvectorsize `(symbol, get/set)`

*Signal Vector Size*

Signal Vector Size

TEXT_HERE

Values:
- `1` — TEXT_HERE
- `2` — TEXT_HERE
- `4` — TEXT_HERE
- `8` — TEXT_HERE
- `16` — TEXT_HERE
- `32` — TEXT_HERE
- `64` — TEXT_HERE
- `128` — TEXT_HERE
- `256` — TEXT_HERE
- `512` — TEXT_HERE
- `1024` — TEXT_HERE
- `2048` — TEXT_HERE
- `4096` — TEXT_HERE

### enableglobalcontext `(int, get/set)`

*Enable Global Context*

Enable Global Context

Enables a hidden global context to manage all jit.world context GPU resources. When enabled window rebuilding operations will not destroy those resources.

### export_dpi `(int, get/set)`

*Export Image Resolution (DPI)*

Export Image Resolution (DPI)

Sets the DPI resolution for all images exported from Max. Options are: 72 DPI 96 DPI 150 DPI 300 DPI

Values:
- `72` — TEXT_HERE
- `96` — TEXT_HERE
- `150` — TEXT_HERE
- `300` — TEXT_HERE

### externaleditor `(symbol, get/set)`

*External Text Editor*

External Text Editor

Sets the text editor used for editing text file content - such as saved coll files, text files and Javascript code.

### followlivetheme `(atom, get/set)`

*Follow Live Theme*

Follow Live Theme

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Persist` — TEXT_HERE

### forcejwebrendermode `(int, get/set)`

*Force jweb Render Mode*

Force jweb Render Mode

TEXT_HERE

Values:
- `Don't Force` — TEXT_HERE
- `Offscreen` — TEXT_HERE
- `Onscreen` — TEXT_HERE

### gfxengine `(symbol, get/set)`

*Graphics Engine*

Graphics Engine

Sets the graphics engine that manages the interface between Max and the real time graphics API that interacts with your computer's GPU. Requires a restart for changes to take effect.

Values:
- `gl2` — TEXT_HERE
- `glcore` — TEXT_HERE

### globalzoomfactor `(int, get/set)`

*Global Zoom Factor (%)*

Global Zoom Factor (%)

TEXT_HERE

### illustrationspeed `(int, get/set)`

*Illustration Mode Animation Speed*

Illustration Mode Animation Speed

TEXT_HERE

### inspectreadonly `(int, get/set)`

*Inspector Displays Read-Only Attributes*

Inspector Displays Read-Only Attributes

TEXT_HERE

### jwebremotedebuggingport `(int, get/set)`

*Remote Debugging Port*

Remote Debugging Port

Sets the remote debugging port for jweb / CEF. After a port is set, restart Max and open a patcher with a jweb object that has web content loaded. Then open a web browser, navigate to http://localhost:[port number], and a link to each jweb instance in max will apear for debugging.

### layoutbubbles `(int, get/set)`

*Layout Bubbles*

Layout Bubble display

When enabled, a layout bubble will appear when you select and move an object that displays its horizontal and vertical coordinates in the patcher window.

### loadbangonpaste `(int, get/set)`

*Edit Operations Trigger Loadbang*

Edit Operations Trigger Loadbang

When enabled, any `loadbang` or `loadmess` objects present in what is pasted or restored when performing an Undo or Redo operation will produce output.

### loglevel `(int, get/set)`

*Logging Level*

Logging Level

TEXT_HERE

Values:
- `Default` — TEXT_HERE
- `Trace` — TEXT_HERE
- `Debug` — TEXT_HERE
- `Info` — TEXT_HERE
- `Warn` — TEXT_HERE
- `Error` — TEXT_HERE
- `Critical` — TEXT_HERE
- `Disable Runtime Logging` — TEXT_HERE

### logtosystemconsole `(int, get/set)`

*Log to System Console*

Log to System Console

TEXT_HERE

### maxurlproxyname `(symbol, get/set)`

*URL Proxy*

URL Proxy

Sets a proxy server for maxurl and related web based features. This is useful for firewalls and networking support.

### maxwindow_dequeuesize `(int, get/set)`

*Max Console Dequeue Chunk Size*

Max Console Dequeue Chunk Size

The maximum number of lines posted in the Max console per update.

### maxwindow_fontname `(symbol, get/set)`

*Max Console Font Name*

Max Console Font Name

The font name used for Max Console display.

### maxwindow_fontsize `(int, get/set)`

*Max Console Font Size*

Max Console Font Size

The font size used for Max Console display.

### maxwindow_queuesize `(int, get/set)`

*Max Console Queue Size*

Max Console Queue Size

The maximum number of lines that can be queued for display by the Max Console.

### n4m_debug_log_enabled `(int, get/set)`

*Enable Node for Max Logging*

Enable Node for Max Logging

When enabled, the Node for Max process manager will write debug output to a log file.

### n4m_debug_log_folder `(symbol, get/set)`

*Debug Log Folder*

Debug Log Folder

Folder in which Node for Max will write its log file, if Node for Max logging is enabled.

### n4m_debug_log_name `(symbol, get/set)`

*Debug Log Filename*

Debug Log Filename

File name of the log file that Node for Max will write, if Node for Max logging is enabled.

### n4m_external_node_binary `(symbol, get/set)`

*External Node Binary*

External Node Binary

TEXT_HERE

### n4m_process_manager_path `(symbol, get/set)`

*Process Manager Script*

Process Manager Script

TEXT_HERE

### oscdefer `(int, get/set)`

*Defer OSC*

Defer OSC

Turn this on to output received OSC in the low-priority queue.

### oscparamenableddefault `(int, get/set)`

*OSC Enabled Default*

OSC Enabled Default

Enable / disable OSC for parameters by default.

### oscprefix `(symbol, get/set)`

*OSC Address Prefix*

OSC Address Prefix

Prefix to prepend to all OSC addresses generated by Max. Can be overridden by changing the value in the patcher inspector.

### oscprefixmode `(int, get/set)`

*OSC Address Prefix Type*

OSC Address Prefix Type

The type of prefix to prepend to OSC addresses generated by Max.

Values:
- `None` — TEXT_HERE
- `Patcher Name` — TEXT_HERE
- `Custom` — TEXT_HERE

### oscqueryenable `(int, get/set)`

*Enable OSCQuery Server*

Enable OSCQuery Server

Enable/Disable the OSCQuery http server.

### oscqueryport `(int, get/set)`

*OSCQuery Port*

OSCQuery Port

Set the OSCQuery port.

### oscreceivemode `(int, get/set)`

*Receive OSC Default*

Receive OSC Default

Select whether and how Max should respond to incoming OSC packets.

Values:
- `Off` — TEXT_HERE
- `UDP` — TEXT_HERE

### oscreceivequantize `(Time Value, get/set)`

*Default Quantization For Receiving OSC*

Default Quantization For Receiving OSC

Output OSC only on the specified time-boundary. The quantization can be specified in bars.beats.units, ticks, or note values.

Units: ticks bars.beats.units notevalues

### oscreceivethreshold `(Time Value, get/set)`

*Default Time Threshold For Receiving OSC*

Default Time Threshold For Receiving OSC

Time threshold under which only one message may be received. Time can be specified in any of the time formats used in Max.

Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### oscreceiveudpport `(int, get/set)`

*Default Local UDP Port*

Default Local UDP Port

The default UDP port Max will listen to for incoming OSC packets. May be overridden by individual patchers by changing this value in the patcher inspector.

### oscsendmode `(int, get/set)`

*Send OSC Default*

Send OSC Default

Select whether and how Max should send OSC data.

Values:
- `Off` — TEXT_HERE
- `UDP` — TEXT_HERE

### oscsendthreshold `(Time Value, get/set)`

*Default Time Threshold For Sending OSC*

Default Time Threshold For Sending OSC

Time threshold under which only one message may be sent. Time can be specified in any of the time formats used in Max.

Units: ms hh:mm:ss ticks bars.beats.units notevalues hz samples

### oscsendudpaddr `(symbol, get/set)`

*Default Remote UDP Address*

Default Remote UDP Address

The default UDP address that Max will send outgoing OSC packets to. May be overridden by individual patchers by changing this value in the patcher inspector.

### oscsendudpport `(int, get/set)`

*Default Remote UDP Port*

Default Remote UDP Port

The default UDP port that Max will send outgoing OSC packets to. May be overridden by individual patchers by changing this value in the patcher inspector.

### oscuseparamprefix `(int, get/set)`

*Use /param Prefix For Parameters*

Use /param Prefix For Parameters

Prepend /param to OSC addresses that describe parameters.

### oscvaluemode `(int, get/set)`

*OSC Value To Send*

OSC Value To Send

Select the type of value(s) Max should send.

Values:
- `Raw Only` — TEXT_HERE
- `Raw With Suffix` — TEXT_HERE
- `Normalized Only` — TEXT_HERE
- `Normalized With Suffix` — TEXT_HERE
- `Raw & Normalized` — TEXT_HERE

### overdrive `(int, get/set)`

*Overdrive*

Overdrive

When enabled, time-critical tasks in the Max scheduler run at a higher priority, increasing timing accuracy.

### patcher_boxsnapmargin `(atom, get/set)`

*Box Snap Margin*

Box Snap Margin

Sets the horizontal snap margin in pixels. This causes horizontally adjacent objects to snap slightly apart to provide clearer object visibility.

### patcherinspector `(int, get/set)`

*Show Patcher Inspector By Default*

Show Patcher Inspector By Default

TEXT_HERE

### patchingmargin `(int, get/set)`

*Patching Margin*

Patching Margin

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Last Used` — TEXT_HERE

### patchingmarginpercent `(float, get/set)`

*Patching Margin Percentage*

Patching Margin Percentage

TEXT_HERE

### patchingmechanics `(int, get/set)`

*Enable Patching Mechanics*

Enable Patching Mechanics

If enabled, advanced patching mechanics are provided. This includes keyboard shortcuts as defined in the [Patching Mechanics](patching_mechanics) guide.

### patchline_curved `(int, get/set)`

*Curved Patch Cords*

Curved Patch Cords

Sets the use of curved patchcords.

### popupbrowserbar `(int, get/set)`

*Allow Popup Left Sidebar Browsers*

Allow Popup Left Sidebar Browsers

TEXT_HERE

### prioritizeexterns `(int, get/set)`

*Prioritize Externals When Resolving Objects*

Prioritize Externals When Resolving Objects

When Max attempts to resolve a name typed into a box into an object, search first for external objects before looking for patchers.

### prioritizepatchlines `(int, get/set)`

*Prioritize Patch Cords*

Prioritize Patch Cords

When set, patchcords are prioritized for selected over object boxes.

### refreshrate `(float, get/set)`

*Refresh Rate (fps)*

Refresh Rate

The rate limit (in fps) at which Max will update the UI for user interface objects.

### restorewindows `(int, get/set)`

*Restore Windows on Launch*

Restore Windows on Launch

If enabled, Max will attempt to restore all patcher windows when restarted.

### rnbo_log_file `(symbol, get/set)`

*RNBO Log Filename*

RNBO Log Filename

TEXT_HERE

### rnbo_log_folder `(symbol, get/set)`

*RNBO Log Folder*

RNBO Log Folder

TEXT_HERE

### rnbo_log_level `(int, get/set)`

*RNBO Log Level*

RNBO Log Level

TEXT_HERE

Values:
- `Debug` — TEXT_HERE
- `Info` — TEXT_HERE
- `Warn` — TEXT_HERE
- `Error` — TEXT_HERE

### rnbo_server_autostart `(int, get/set)`

*Start RNBO Server on Launch*

Start RNBO Server on Launch

TEXT_HERE

### savedependencies `(int, get/set)`

*Save Dependency Paths*

Save Dependency Paths

If enabled, dependency paths will be saved with patches that contain dependencies.

### savesingletons `(int, get/set)`

*Add Patchers to Search Path on Save*

Add Patchers to Search Path on Save

If enabled, the path of a saved patch will be added to the Max search path.

### segpatchcords `(int, get/set)`

*Segmented Patch Cords*

Segmented Patch Cords

When enabled, clicking on outlet starts a segmented patch cord. When disabled, you need to shift-click in order to make a segmented cord.

### selecttextonclick_patching `(int, get/set)`

*Edit Box Text on Click*

Select Text on Click (patching)

When enabled, you can begin editing the text in an object box as soon as you click on an object when in patching mode.

### setarrowkeysscrollpatcher `(int, get/set)`

*Arrow Keys Scroll Patcher*

Arrow Keys Scroll Patcher

When enabled, if content in patcher window can be scrolled, you can scroll using the keyboard arrow keys.

### seteventinterval `(int, get/set)`

*Event Interval (ms)*

Event Interval (ms)

The approximate interval (in milliseconds) between handling of low-priority events. For advanced use.

### setmixergbitmode `(int, get/set)`

*Enable Mixer Crossfade (Adds Latency)*

Enable Mixer Crossfade (Adds Latency)

When enabled, edits to a patcher crossfade between the old and new version.

Values:
- `Off` — No crossfading occurs and no audio latency is added
- `On` — Crossfading adds a constant audio latency
- `Auto` — Crossfading has a minimal but variable effect on latency

### setmixerlatency `(float, get/set)`

*Mixer Crossfade Latency*

Mixer Latency

Sets the latency of the mixer (to enable crossfades) in milliseconds.

### setmixerparallel `(int, get/set)`

*Enable Mixer Parallel Processing*

Enable Mixer Parallel Processing

Sets whether audio in top-level patchers is processed in parallel.

### setmixerramptime `(float, get/set)`

*Mixer Crossfade Ramp Time*

Mixer Ramp Time

Sets the cross-fade time (in milliseconds) used during editing operations.

### setnativefontpanel `(int, get/set)`

*Native Font Panel*

Native Font Panel

When enabled, uses the OS font panel instead of the one provided by Max.

### setpollthrottle `(int, get/set)`

*Poll Throttle*

Poll Throttle

The number of events that are handled together in one tick of the scheduler. For advanced use.

### setqueuethrottle `(int, get/set)`

*Queue Throttle*

Queue Throttle

The number of events that are handled together at low priority. For advanced use.

### setscrollbarmode `(int, get/set)`

*Show Scroll Bars*

Show Scroll Bars

Sets the window scroll bar style.

Values:
- `Dynamically` — Scroll bars appear when using a mouse wheel or mousing over the edge of a window
- `Always` — Scroll bars appear if content in a window can be scrolled
- `System Default` — The system-wide user preference determines the scroll bar style

### setslop `(float, get/set)`

*Scheduler Slop (ms)*

Scheduler Slop (ms)

Scheduler performance parameter that, roughly, balances accuracy with CPU efficiency. For advanced use.

### setsysqelemthrottle `(int, get/set)`

*Redraw Queue Throttle*

Redraw Queue Throttle

Scheduler performance parameter that sets the maximum number of patcher UI update events to process at a time. Lower values can lead to more processing power available to other low-priority Max processes, and higher values make the user interface more responsive (especially when using many bpatchers). For advanced use.

### showcluebar `(int, get/set)`

*Clue Bar Shown by Default*

Clue Bar Shown by Default

TEXT_HERE

### snaptopixelbydefault `(int, get/set)`

*Snap to Pixel by Default*

Snap to Pixel by Default

TEXT_HERE

### syntaxcoloring `(int, get/set)`

*Syntax Coloring*

Syntax Coloring

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `On` — TEXT_HERE
- `Default Text Color Only` — TEXT_HERE

### syntaxcolorset `(atom, get/set)`

*Syntax Color Theme*

Syntax Color Theme

TEXT_HERE

Values:
- `Theme Default` — TEXT_HERE
- `apropos` — TEXT_HERE
- `bouquet` — TEXT_HERE
- `bridesmaid` — TEXT_HERE
- `churu` — TEXT_HERE
- `dark-syntax` — TEXT_HERE
- `default-syntax` — TEXT_HERE
- `fall-foliage` — TEXT_HERE
- `forest` — TEXT_HERE
- `hiliter` — TEXT_HERE
- `lemony` — TEXT_HERE
- `light-default` — TEXT_HERE
- `light-syntax` — TEXT_HERE
- `mint-monochrome` — TEXT_HERE
- `olivia` — TEXT_HERE
- `otter-841` — TEXT_HERE
- `periwinkle` — TEXT_HERE
- `raspberry-light` — TEXT_HERE
- `steel` — TEXT_HERE

### systimerearlywake `(int, get/set)`

*Prioritize Scheduler Accuracy Over CPU Usage*

Prioritize Scheduler Accuracy Over CPU Usage

When enabled, improves the accuracy of the scheduler potentially at the cost of increased CPU usage. Only relevant when Overdrive is on and Scheduler in Audio Interrupt is off.

### toolbarcluemode `(int, get/set)`

*Clues in Toolbar*

Clues in Toolbar

TEXT_HERE

Values:
- `Off` — TEXT_HERE
- `Enabled` — TEXT_HERE
- `Enabled (Hide on Mouse Over)` — TEXT_HERE

### toolbarquickrecord_format `(int, get/set)`

*Global Record Format (WAV)*

Global Record Format (WAV)

TEXT_HERE

Values:
- `16 bit int` — TEXT_HERE
- `24 bit int` — TEXT_HERE
- `32 bit int` — TEXT_HERE
- `32 bit float` — TEXT_HERE

### toolbarquickrecord_redbutton `(int, get/set)`

*Global Record Red Button*

Global Record Red Button

TEXT_HERE

### translation `(symbol, get/set)`

*Language*

Language

Select the language used in the interface. English is the only option currently available.

Values:
- `English (en)` — TEXT_HERE

### useexternaleditor `(int, get/set)`

*Always Use External Text Editor*

Always use External Text Editor

If enabled, any situation where an external editor can be used will launch the editor. If disabled, an external editor will only be used when selected from the menu.

### usespacesforjed `(int, get/set)`

*Use Spaces for Internal Text Editor*

Use Spaces for Internal Text Editor

TEXT_HERE

### usewebeditor `(int, get/set)`

*Use Monaco Text Editor (Experimental)*

Use Monaco Text Editor (Experimental)

TEXT_HERE

### videoengine `(symbol, get/set)`

*Video Engine*

Video Engine

Sets the default video engine used by jit.movie, jit.record and jit.playlist objects.

Values:
- `qt` — TEXT_HERE
- `viddll` — TEXT_HERE
- `avf` — TEXT_HERE

### vstscan `(symbol, get/set)`

*Full Scan*

Full Scan

Click on the "scan" button to active a full scan of your computer for audio plug-ins.

### vstscanmode `(int, get/set)`

*Audio Plug-In Scanning*

Audio Plug-In Scanning

If set to "Minimal/Fast", audio plug-in scanning will looks for audio plug-ins files, but will not test or verify them. If set to "Complete/Slow", audio plug-in scanning will load and verify each plug-in before making it available to the application.

Values:
- `Minimal/Fast` — TEXT_HERE
- `Complete/Slow` — TEXT_HERE

### wheelzoomdirection `(int, get/set)`

*Mouse Wheel Zoom Direction*

Mouse Wheel Zoom Direction

TEXT_HERE

Values:
- `Standard` — TEXT_HERE
- `Reversed` — TEXT_HERE

### wheelzoomfactor `(float, get/set)`

*Mouse Wheel Zoom Sensitivity*

Mouse Wheel Zoom Sensitivity

Sets the mouse scrollwheel sensitivity when used for patcher zooming.

### wiggletime `(int, get/set)`

*Patch Cord Wiggle Time (ms)*

Patch Cord Wiggle Time (ms)

Sets the time, in milliseconds, of the patch cord "wiggle" animation during patching.
