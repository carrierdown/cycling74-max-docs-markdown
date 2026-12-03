# chooser

**Module:** Max · **Category:** U/I

> Display a scrolling list of selectable items

The chooser object is similar to the `umenu` object, but it displays a scrolling list of selectable items rather than a pop-up menu.

**Tags:** TEXT_HERE

## Inlets

- **0**: Messages

## Outlets

- **0**: Index (Message or Single-Click)
  The index of the list item received as a message or the item chosen by a single mouse click.
- **1**: Item (Message or Single-Click)
  The text of the item received as a message or the item chosen by a single mouse click.
- **2**: Index (Double-Click)
  The index of the item chosen by a double mouse click.
- **3**: Item (Double-Click)
  The text of the item chosen by a double mouse click.
- **4**: Preview Control
  Connect this inlet to the left inlet of an `sfplay~`, `imovie`, `movie`, `jit.movie`, or `jit.movie~` object to control these objects to play files when `preview` is enabled.
- **5**: Dump Outlet

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

None

## Messages

### `bang`

Report current item

Sends the contents of the currently selected item out the second outlet and the index of the currently selected out the left outlet.

### `int index`

Sets current item by index

Sets the currently selected item to the specified index, then sends that item's contents out the second outlet and its index out the left outlet.

### `float index`

Sets current item by index

Sets the currently selected item to the specified index, then sends that item's contents out the second outlet and its index out the left outlet.

### `anything contents`

Sets current item by contents

If the `chooser` object contains an item whose contents matches the message, that item will be selected. Then the item's contents will be sent out the second outlet and its index will be sent out the left outlet. If there is no match, the currently selected item is not changed and no output occurs.

### `append message`

Adds a chooser item

The word `append`, followed by any message, appends that message to the end of the `chooser` object's item list.

### `clear`

Removes all items

TEXT_HERE

### `count`

Reports the number of items

Sends the number of items currently in the item list out the right outlet, preceded by the word `count`.

### `delete indices`

Removes one or more items

The word `delete`, followed by one or more item numbers, removes the numbered items from the item list.

### `deselect`

Deselect currently selected item

The word `deselect` removes the visual reprepesentation of the selected item from the chooser object. It does not change the chooser object's current value, so a bang will still output the last selected item.

### `dictionary dict-name`

Set the items for `chooser` with a dictionary

The word `dictionary`, followed by a dictionary name, will set the items for `chooser`. You can also attach the first outlet of a `dict` object to the first inlet of `chooser`. In order for this to work, the dictionary needs to include an "items" entry. For example, the following dictionary entry will populate `chooser` with the items "hank, carol, andreas, roland": "items": [ "hank", "carol", "andreas", "roland" ]

### `insert index message`

Inserts an item

The word `insert`, followed by an index number and a message, inserts a new item to the list at the position specified by the index.

### `(mouse)`

Selects an item

A single-click on an item selects the item, causing its contents to be sent out the second outlet and its index to be sent out the left outlet. A double-click on an item sends its contents out the fourth outlet and its item index out the third outlet.

### `next`

Selects the next item

The `next` message selects the next item in the list, then sends the selected item's contents out the second outlet and its index out the left outlet.

### `play index`

Previews a media file

The word `play`, followed by an index number, sends a command to an object (such as `sfplay~` or `jit.movie`) connected to the fifth outlet to open and play the specified media file. The index argument selects the file to play.

### `prev`

Selects the previous item

The `prev` message selects the previous item in the list, then sends the selected item's contents out the second outlet and its index out the left outlet.

### `progress position`

Sets the relative preview location

When the `preview` attribute is on, the word `progress`, followed by a float between 0.0 and 1.0, will update the display of the current preview progress circle.

### `set index`

Selects an item without output

The word `set`, followed by a number, sets the currently selected item to the specified index, but does not produce any output.

### `setnext`

Selects the next item without output

Selects the item below the currently selected item in the list, but does not produce any output.

### `setprev`

Selects the previous item without output

Selects the item above the currently selected item in the list, but does not produce any output.

### `sort direction`

Sorts items by contents

The word `sort` followed by a positive number, sorts the `chooser` object's items alphetically in ascending order (A-Z). `sort` followed by a negative number sorts the list of items alphabetically in descending order (Z - A).

### `stop`

Stops preview playback

The word `stop` causes the current preview playback of any item to stop.

## Attributes

### autopopulate `(int, get/set)`

* Auto-Populate*

Set automatically from file queries

When the `autopopulate` attribute is enabled, the `chooser` object updates its item list whenever the `prefix` attribute is set with a path or the `collection` or `filekind` attributes are set with a database query. When `autopopulate` is disabled, changing the object's current folder or file query has no effect on the item list. However, if you enable `autopopulate` after changing the `prefix`, `collection`, or `filekind` attributes, the item list will immediately update.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of one of the `chooser` object's rows in RGBA format. The other row background color is set by the `stripecolor` attribute.

### collection `(symbol, get/set)`

*Collection Name*

Collection Name

When the `collection` attribute is set to a collection name, the item list will be populated with the names of files contained in the named collection. You can define a collection of files using the [File Browser](file_browser).

Values:
- `` — TEXT_HERE
- `Lessons` — TEXT_HERE
- `Plug-ins` — TEXT_HERE
- `Sample Collection` — TEXT_HERE
- `Vizzie Control` — TEXT_HERE
- `Vizzie Effect` — TEXT_HERE
- `Vizzie Generate` — TEXT_HERE
- `Vizzie Input` — TEXT_HERE
- `Vizzie Mix-Composite` — TEXT_HERE
- `Vizzie Output` — TEXT_HERE
- `Vizzie Transform` — TEXT_HERE
- `Vizzie Utility` — TEXT_HERE

### depth `(int, get/set)`

*Folder Depth*

Folder recursion depth

If the value of `depth` is 0, only the files contained in the folder specified by `prefix` will be added to the item list. If `depth` is greater than zero, then items in subfolders of the `prefix` folder will be added to the list, with the folder names(s) prepended to them. Items in subfolders up to the level specified by the `depth` attribute are included.

Default: `0`

### enabledrag `(int, get/set)`

*Enable Drag*

Enable Drag and Drop

When the `enabledrag` attribute is enabled, you can drag a named file item in the list to any Max object that accepts it (such as a `playlist~`).

Default: `1`

### factorycontent `(int, get/set)`

*Include Factory Content*

Include Factory Content

When the `factorycontent` attribute is enabled, files added to the chooser via the use of the `collection` or `filekind` query will include example files that ship with the Max application.

Default: `0`

### filekind `(symbol, get/set)`

*File Kind*

File Kind

The `filekind` attribute permits you to build a list of `chooser` items containing all files of a specified type currently present in Max's search path. In order for the filenames to appear, the `autopopulate` attribute must be enabled.

Values:
- `` — TEXT_HERE
- `application` — TEXT_HERE
- `audiofile` — TEXT_HERE
- `audioplugin` — TEXT_HERE
- `bitmapandvectorfile` — TEXT_HERE
- `clipping` — TEXT_HERE
- `collective` — TEXT_HERE
- `dict` — TEXT_HERE
- `dictfile` — TEXT_HERE
- `file` — TEXT_HERE
- `gendsp` — TEXT_HERE
- `genexpr` — TEXT_HERE
- `genjit` — TEXT_HERE
- `helpfile` — TEXT_HERE
- `imagefile` — TEXT_HERE
- `java` — TEXT_HERE
- `javascript` — TEXT_HERE
- `jitterdatafile` — TEXT_HERE
- `json` — TEXT_HERE
- `lesson` — TEXT_HERE
- `livedevice` — TEXT_HERE
- `llllfile` — TEXT_HERE
- `lua` — TEXT_HERE
- `material` — TEXT_HERE
- `maxdatafile` — TEXT_HERE
- `maxforlive` — TEXT_HERE
- `maxpresets` — TEXT_HERE
- `maxsnapshot` — TEXT_HERE
- `midifile` — TEXT_HERE
- `model` — TEXT_HERE
- `moviefile` — TEXT_HERE
- `object` — TEXT_HERE
- `openexrfile` — TEXT_HERE
- `pass` — TEXT_HERE
- `patcher` — TEXT_HERE
- `preset` — TEXT_HERE
- `project` — TEXT_HERE
- `prototype` — TEXT_HERE
- `queryfile` — TEXT_HERE
- `reffile` — TEXT_HERE
- `rnbopat` — TEXT_HERE
- `sdiffile` — TEXT_HERE
- `shader` — TEXT_HERE
- `snippetfile` — TEXT_HERE
- `stringsfile` — TEXT_HERE
- `stylesheet` — TEXT_HERE
- `template` — TEXT_HERE
- `textfile` — TEXT_HERE
- `tutorial` — TEXT_HERE
- `vectorimagefile` — TEXT_HERE
- `video` — TEXT_HERE
- `vignette` — TEXT_HERE
- `webpage` — TEXT_HERE
- `xmlfile` — TEXT_HERE

### filtertext `(symbol, get/set)`

*Filter Text*

Filter Text

The `filtertext` attribute defines a text filter that modifies the list populated by the `prefix`, `collection`, or `filekind` attributes. Only files that contain the text in `filtertext` will be included in the `chooser` object's list. When `filtertext` is empty, no filtering occurs.

### headerheight `(int, get/set)`

*Header Height*

Header Height

The `headerheight` attribute sets the height of the `chooser` object's header in pixels. By default the height is zero and the header is not shown.

Default: `0`

### headerlabel `(symbol, get/set)`

*Header Label*

Header Label

TEXT_HERE

### items `(atom, get/set)`

*Items*

List Items

The `items` attribute is used by the inspector to set the text of all the items in the list after you edit them. However, when changing this attribute with a message, you can only set the first item, so we recommend using a `clear` message followed by a series of `append` messages to set a list of multiple items.

### keynavigate `(int, get/set)`

*Keys Select Matching Items*

Keys Select Matching Items

The `keynavigate` attribute enables/disables letter key search navigation for `chooser`. When enabled (1) and the `chooser` object is selected, pressing a letter on your keyboard will cause `chooser` to select the item that begins with that letter. When disabled, key search navigation does not work. Disabling this attribute can be useful if you are using other key commands in your patch, such as with the `key` object.

Default: `1`

### margin `(int, get/set)`

*Text Margin*

Text Margin

The `margin` attribute sets the left and right text margins used when drawing the item text. When the `margin` attribute is 0, the object draws the text using a default margin equal to 80% of the currently used font's height.

Default: `0`

### multiselect `(int, get/set)`

*Multiple Selection*

Multiple Selection

When `multiselect` is enabled, the `chooser` object permits a user to select more than one item at a time by shift-clicking or command / control clicking. In addition, the `multiselect` attribute modifies how the `chooser` object sends selected items out its outlets. The first and third item index outlets will send the message `selectedindices` followed by a list of one or more indices for each of the selected items. The second and fourth item contents outlets send the message `selecteditems` followed by a list of one or more symbols with the contents of each of the selected items.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Parameter Mode Enable

Enables use of this object with [Max for Live Parameters](live_parameters) and allows for [setting initial parameter values](parameter_enable) in the Max environment.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mappings).

Default: `1`

### prefix `(symbol, get/set)`

*Prefix or Folder*

Prefix or Folder

The `prefix` attribute specifies a file path that will be used to populate the list of items. A file will be included in the list if its name contains the text of the current value of the `filtertext` attribute and its type is included in the types specified by the `types` attribute. In addition the `depth` attribute controls whether files contained within any subfolders of the `prefix` folder are listed. In order for the contents of the folder designated by `prefix` set the item list, the `autopopulate` attribute must be enabled.

### prefix_mode `(int, get/set)`

*Prefix Mode*

Prefix Mode

The `prefix_mode` attribute controls how the `chooser` object outputs the path location of a chosen filename when using `prefix` to list the contents of a folder.

Default: `0`

Values:
- `Concatenate` — TEXT_HERE
- `Prepend` — TEXT_HERE
- `Ignore` — TEXT_HERE

### preview `(int, get/set)`

*Show Preview*

Show Preview

When the `preview` attribute is enabled, the `chooser` object shows a play button the to left of each item. If you connect the fifth outlet of `chooser` to an object that can play the type of file displayed in the list (`sfplay~`, `jit.movie`, or `jit.playlist`, clicking the play button next to an item will send commands to the connected object to begin playing the file specified by the item.

Default: `0`

### selectedclick `(int, get/set)`

*Report Clicks on Selected Items*

Report Clicks on Selected Items

When selectedclick is enabled, clicking on an already selected item reports that item. Otherwise items are only reported when the selection changes.

Default: `0`

### selectioncolor `(float, size 4, get/set)`

*Selection Color*

Selection Color

Sets the background color of the `chooser` object's currently selected item in RGBA format. A custom background color for the selected item is only displayed if the `useselectioncolor` attribute is enabled.

### showdotfiles `(int, get/set)`

*Show Dot Files*

Show Dot Files

Toggles the display of a any files whose names begin with a dot (period). The display of these files is normally supressed.

Default: `0`

### stripecolor `(float, size 4, get/set)`

*Background Color 2*

Background Color 2

Sets the second (alternating) background row color in RGBA format. The other row background color is set by the `bgcolor` attribute.

### style `(symbol, get/set)`

*Style*

Style

Sets the style to be used for the `chooser` object's visual display.

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the text color of the `chooser` object in RGBA format.

### types `(atom, get/set)`

*File Types*

File Types

The `types` attribute is used in conjunciton with the `prefix` attribute. It permits filtering files contained in the `prefix` folder according to one or more types. The types are four-character type codes as those used by the `folder` object such as AIFF, WAVE, TEXT, and JSON.

### useselectioncolor `(int, get/set)`

*Use Custom Selection Color*

Use Custom Selection Color

Toggles the use of the `selectcolor` attribute to define a custom selection color.

Default: `0`

## See Also

- [umenu](umenu.md)
- [sfplay~](sfplay~.md)
- [folder](folder.md)
- [jit.playlist](jit.playlist.md)
- [messageview](messageview.md)
- [playlist~](playlist~.md)
