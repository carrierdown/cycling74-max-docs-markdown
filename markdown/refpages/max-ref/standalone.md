# standalone

**Module:** max · **Category:** Patching

> Configure parameters for standalone applications

The `standalone` object lets you set options for creating a standalone application from a Max patch, and is used in conjunction with the `Build Application/Collective...` item found in the `File` menu. You should only have one `standalone` object in your top-level patch.

**Tags:** Max

## Inlets

- **0**: Messages to Configure Standalone Application

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Attributes

### allwindowsactive `(int, get/set)`

*Enable All Windows Active*

Initial All Windows Active setting (Windows systems only)

Controls the initial setting of All Windows Active when the standalone is launched.

### appicon_mac `(symbol, get/set)`

*MacOS Application Icon (.icns)*

MacOS Application Icon (.icns)

Specify an.icns file as the standalone's application icon on MacOS.

### appicon_win `(symbol, get/set)`

*Windows Application Icon (.ico)*

Windows Application Icon (.ico)

Specify an.ico file as the standalone's application icon on Windows.

### bundleidentifier `(symbol, get/set)`

*Bundle Identifier*

Bundle Identifier

The unique identifier string provided to the OS for your application bundle, e.g. "com.mycompany.myappname".

### cantclosetoplevelpatchers `(int, get/set)`

*Can't Close Toplevel Patchers*

Prevent closing top-level patcher

When selected, this option renders it impossible to close the top-level patcher in the standalone you build.

### cefsupport `(int, get/set)`

*CEF Support*

CEF Support

Enables Max's CEF support for the `jweb` object in the standalone. Disable to reduce standalone size.

### copysupport `(int, get/set)`

*Include C74 Resources*

Include C74 Resources

When enabled, Max will copy additional resources to the standalone's support folder, including a full set of externals, shaders, Javascript support files, etc. Disable to reduce standalone size. Note that extensions and MIDI/audio externals are always included, even if this option is disabled.

### database `(int, get/set)`

*Database*

Database Support

Enables Max's file database support in the standalone.

### gensupport `(int, get/set)`

*Gen Support*

Gen Support

Enables Max's support for `gen~`, `jit.gen`, `jit.pix` and `jit.gl.pix` objects. Disable to reduce standalone size.

### noloadbangdefeating `(int, get/set)`

*Disable Loadbang Defeating*

Allow loadbang override

When a patch is opened, the action of the `loadbang` object can be disabled if you hold down the Command and Shift keys (Macintosh) or Control and Shift keys (Windows). When checked, this option will make your standalone always perform loadbang actions regardless of the state of the keyboard.

### overdrive `(int, get/set)`

*Enable Overdrive*

Initial overdrive setting

Controls the initial setting of [Overdrive](scheduler) when the standalone is launched.

### preffilename `(symbol, get/set)`

*Preferences Folder Name*

Preference file name

Save default settings for a standalone application to a custom Preference folder who's name is specified by a symbol. When the standalone is opened, it will save the standalone's preferences to a folder located at ~/Library/Application Support/[preffilename] (Mac) or C:\Users\[Your username]\AppData\Roaming\[preffilename] (Windows). If this is not set, standalone preferences will default to creating a folder within ~/Library/Application Support/Cycling '74 or C:\Users\[Your username]\AppData\Roaming\Cycling '74 named for the application.

### searchformissingfiles `(int, get/set)`

*Search for Missing Files*

Find files on search path

When checked, Max will use the search path to look for files that are not included in the collective inside your standalone. This includes objects that may not be present in a patch but are called on by Max to support the proper functioning of included objects. For example, the JSUI object requires various jitter objects to work, but does not require you to instantiate them in the patch. The primary reason to disable searching for missing files is to test your standalone to see if it includes all the necessary files to work if you move it to another machine. Please be aware that this option must be enabled (as it is by default) in order for users of your standalone application to be able to drag and drop files or otherwise use files not inluded in your application.

### statusvisible `(int, get/set)`

*Status Window Visible at Startup*

Toggles displaying a Status window (similar to the Max Console)

Status window flag

### usesearchpath `(int, get/set)`

*Make Application Subfolder Search Path*

Add search path subfolders

When checked, the standalone will create a search path consisting of all subfolders of the folder containing the application. Leaving this option unchecked is primarily of interest to Mac users, who might wish to put their standalone into the Applications folder, but avoid the startup cost of adding all the subfolders of the Applications folder to the search path. On Windows, the application is inside its own folder, so there usually are an insignificant number of subfolders to worry about.
