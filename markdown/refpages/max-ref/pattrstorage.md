# pattrstorage

**Module:** max · **Category:** Data

> Save and recall pattr presets

View and modify client object data, and store or recall presets.

Through the `pattrstorage` object, you can get/set any `pattrstorage` or `autopattr` data (a la `pattrhub`, although you can talk to any object exposed to `pattr` or `autopattr`, not just those in the same patch). Data may be recalled as an interpolated value between 2 stored values.

**Tags:** Max, Data

## Inlets

- **0**: int, float, messages

## Outlets

- **0**: dumpout

## Arguments

### name `symbol` *(optional)*

Scripting name

A symbol argument may be optionally used to set the `pattrstorage` object's scripting name. In the absence of an argument, the `pattrstorage` object is given an arbitrary, semi-random name, such as u197000004.

## Messages

### `int index`

Recall a preset

Recalls the data from the preset specified by `int`.

### `float index`

Interpolate between presets

Recalls the data from the preset specified by `float`. If the number falls between two whole numbers (e.g. `1.5`), the `pattrstorage` object will interpolate between the data stored in the preset corresponding to the integer portion of the float and the data stored at the preset numbered one higher (e.g. `1.5` will cause `pattrstorage` to interpolate 50% between presets 1 and 2). See the `interp` message for more information about interpolation modes.

### `anything arguments`

Direct pattr access

Incoming messages to the `pattrstorage` object are analyzed. If the first element of the message matches the path name or alias of an object maintained by the `pattrstorage` object (visible in the object's client list), the subsequent arguments in the message set that object's value. Otherwise, the message is ignored.

### `active client`

Set client active status

The word `active`, followed by a symbol that specifies the path name or alias of a client object and a 1 or 0, sets that object's active status. When a client object is active (default), its data will be recalled when presets are recalled--otherwise, the object is ignored during recall. Setting the `active` state of a parent object (such as a patcher-any client object containing other client objects), automatically sets the `active` state of the child objects of the parent to the same value.

### `alias client? alias?`

Create an alias for a client

The word `alias`, followed by two symbols, generates an alias for the client object whose path name is given in the first argument. The alias permits the object to be referred to by a name given in the second argument. For example, `alias a_patcher::a_pattr the_pattr` would alias the object at the location a_patcher::a_pattr to the name the_pattr. Aliases can be used interchangeably with path names within the `pattrstorage` object, and are useful for referring to long paths by simpler, shorter names. get `alias` The word get `alias`, followed by a symbol that specifies the path name of a client object, returns that object's alias (if any) from the `pattrstorage` object's outlet, preceded by the symbol `alias`.

### `clear`

Delete all presets

The word `clear` removes all presets from the `pattrstorage` object's internal list.

### `client_close`

Close the client list window

Closes the client list window.

### `clientwindow name`

Open a pattrstorage client window

Opens the `pattrstorage` object's client list window (the title bar reads clientwindow (name), where (name) is the patcher name of the pattrstorage object which created the window).

### `copy pattrstorage? from-index t0-index`

Copy a preset

The word `copy`, followed by 2 or 3 arguments, copies the stored values from one numbered preset to another. Followed by 2 numbers, the stored values from the preset slot specified by the first number will be copied to the preset slot specified by the second number. If that slot doesn't yet exist, it will be automatically created. Followed by a symbol and 2 numbers, the stored values from a preset slot, as specified by the first number, of the `pattrstorage` object referred to by the symbol will be copied to a preset slot, as specified by the second number, of the object receiving the `copy` message. For example, the message `copy parent::psto_parent 3 1` would cause preset 3 of the `pattrstorage` object called psto_parent, located in the parent patch of the `pattrstorage` object receiving the `copy` message, to be copied to preset 1 of the `pattrstorage` object receiving the message. In order for this to function reliably, client path names must match exactly. If they do not, the data for that client is ignored.

### `(mouse)`

Open the client window

Double-clicking on a `pattrstorage` object opens the object's client list window, as if the object had received the `clientwindow` message.

### `delete index?`

Delete one or all presets

The word `delete`, followed by a number, clears any data in the preset whose index is specified by that number and removes the preset from the `pattrstorage` object's internal list. If `delete` is not followed by an argument, all presets are cleared and removed. See the `getslotlist` message for further information on viewing the object's list of presets.

### `dump`

Output all current values

The word `dump` reports the current value of all client objects from the `pattrstorage` object's outlet as a series of messages, each in the form `[object pathname] [data...]`. The output of `dump` is finished when the message `dump done` is output.

### `fade list`

Recall preset data

Identical to the `recall` message. Deprecated.

### `fillempty`

Fill all empty presets

The word `fillempty` sets the value of any empty preset slots for all client objects to the current value of the respective object. For client `pattr` objects with an `initial` value, the initial value will be used instead. No data is sent to the client objects themselves.

### `getactive client`

Report client active state

The word `getactive`, followed by a symbol that specifies the path name or alias of a client object, reports the active status of the client object from the `pattrstorage` object's outlet, preceded by the symbol `active`.

### `getalias client`

Report a client's alias

The word `getalias`, followed by a symbol that specifies the path name or alias of a client object, will cause `pattrstorage` to return that client-object's alias from its outlet.

### `getclientlist`

Output a list of pattr clients

The word `getclientlist` reports the path names of any client objects from the `pattrstorage` object's outlet as a series of messages, each preceded by the symbol `clientlist`. The output of `getclientlist` is finished when the message `clientlist done` is output.

### `getcurrent`

Report the current preset

The word `getcurrent` reports the currently active preset from the `pattrstorage` object's outlet, preceded by the symbol `current`.

### `getedited`

Report the preset edit state

The word `getedited` reports the edit state of the currently active preset from the `pattrstorage` object's outlet, preceded by the symbol `edited`. If the data in the currently active preset has been edited, the state is reported as `1`. Otherwise, the edit state is reported as `0`.

### `getinterp client`

Report client interpolation mode

The word `getinterp`, followed by a symbol that specifies the path name or alias of a client object, reports that object's interpolation mode from the `pattrstorage` object's outlet, preceded by the symbol `interp`.

### `getlockedslots`

Output a list of locked presets

The word `getlockedslots` reports the indices of any locked slots from the `pattrstorage` object's outlet as a list, preceded by the symbol `lockedslots`.

### `getpriority client`

Report client priority

The word `getpriority`, followed by a symbol that specifies the path name or alias of a client object, reports that object's priority from the `pattrstorage` object's outlet, preceded by the symbol `priority`.

### `getslotlist`

Output a list of available presets

The word `getslotlist` reports the numbers of any valid presets from the `pattrstorage` object's outlet, preceded by the symbol `slotlist`.

### `getslotname index`

Retrieve a preset name

The word `getslotname`, followed by a number, causes the name of the preset slot specified by the number to be output from the pattrstorage object's outlet, preceded by the symbol `slotname`.

### `getslotnamelist range?`

Output a list of preset names

The word `getslotnamelist`, followed by an optional number, reports the slot names of all used slots to be sent from the `pattrstorage` object's outlet as a series of messages, each preceded by the symbol `slotname`. The output of `getslotnamelist` is finished when the message `slotname done` is output. Without an argument, or with an argument of 0, the `getslotnamelist` message will cause all slots from 0 to the largest stored slot number to be output, regardless of whether the slot has been defined or not. This facilitates the use of the `getslotnamelist` message with objects such as `umenu`. To filter undefined slots (even if they have names), send the `getslotnamelist` message with a non-0 argument. For more information, see the `pattrstorage` object's help file.

### `getstate`

Get state as a dictionary

The word `getstate` will cause the `pattrstorage` object's current state, as a dictionary, to be output from the object, preceded by `state`.

### `getstoredvalue client`

Retrieve a client value

The word `getstoredvalue`, followed by a symbol that specifies the path name or alias of a client object and a number which specifies a preset, reports that object's value, as stored in that preset slot, from the `pattrstorage` object's outlet, in the form `[object pathname or alias] [data...]`.

### `getsubscriptionlist`

Output a list of subscribed items

The word `getsubscriptionlist` causes the names of all subscribed objects to be sent from the `pattrstorage` object's outlet as a series of messages, each preceded by the symbol `subscriptionlist`. The output of `getsubscriptionlist` is finished when the message `subscriptionlist done` is output. See the `subscribemode` attribute for more information.

### `grab`

Access current pattr values

The word `grab` causes the current value of all client objects to be reacquired by the `pattrstorage` object. This is particularly useful when the `pattrstorage` object is managing client objects whose data changes internally, without sending notifications to the `pattr` system.

### `insert index`

Insert a new preset

The word `insert`, followed by a number, stores the data for every object maintained by `pattrstorage` in a numbered preset. The number argument specifies the index of the preset to be stored. Any presets numbers at the specified index or higher are automatically incremented to make room for the inserted preset.

### `interp arguments`

Set client interpolation mode

The word `interp`, followed by at least 1 and up to 3 arguments (`symbol`, `symbol`, `float/symbol`), sets the interpolation status and mode for a specific client object. The first symbol specifies the path name or alias of a client object. The second symbol argument determines the mode, and can be one of the following values: `off`- No interpolation. Same as no additional argument. `linear`- Linear interpolation. Presets recalled using `float` or `fade` messages will be interpolated using a standard linear algorithm. `thresh`- Threshold. Takes optional 3rd argument, which sets the threshold. Presets recalled using `float` or `fade` messages will recall data from the first preset specified when the fade amount is below the threshold, and will recall data from the second preset specified when the fade amount is greater than or equal to the threshold. `ithresh`- Inverse threshold. Takes optional 3rd argument (`float`), which sets the threshold. Presets recalled using `float` or `fade` messages will recall data from the first preset specified when the fade amount is greater than or equal to the threshold, and will recall data from the second preset specified when the fade amount is less than the threshold. `pow`- Power curve. Takes optional 3rd argument (`float`), which sets the exponent to which the fade amount will be raised. Presets recalled using `float` or `fade` messages will recall data between the two specified presets, along the curve described. Power curves can be used to create faster or slower "attacks" and "decays" for the fade envelope. `table`- Table-specified curve. Takes optional 3rd argument (`symbol`), which specifies the name of a table to use for curve lookup. Presets recalled using `float` or `fade` messages will recall data between the two specified presets, along the curve described in the table. Tables are assumed to contain values between 0 and 100, representing the new fade amount * 100 (this is clipped internal to the `pattrstorage` object, but is not normalized). The length of the table is stretched to match the expected fade values (between 0 and 1), so any number of table entries can be used. If the lookup fade amount does not fall exactly onto a table-specified value, linear interpolation is used to determine the new fade amount. Please see the `pattrstorage` help file for examples of table-specified interpolation.

### `locate client`

Open the patcher containing an object

The word `locate`, followed by a symbol corresponding to the path name or alias of an object, will cause the containing patcher of that object to be opened.

### `lock index status`

Set the lock status of a preset

The word `lock`, followed by 2 numbers, sets the lock status for a particular preset number. The first argument specifies the preset number to be locked or unlocked. The second argument specifies the lock state, and should be either 0 (unlocked) or 1 (locked). Locked presets cannot be deleted (using the `delete` or `remove` messages) or overwritten (using the `store` message). Locked presets can be moved (as a result of `insert`, `remove` or `renumber` messages, if performed on other presets). Locks are saved in the preset data file.

### `lockall status`

Lock all presets

The word `lockall`, followed by a number, sets the lock status for all presets at once. The argument specifies the lock state, and should be either 0 (unlocked) or 1 (locked). Locked presets cannot be deleted (using the `delete` or `remove` messages) or overwritten (using the `store` message). Locked presets can be moved (as a result of `insert`, `remove` or `renumber` messages, if performed on other, unlocked presets). Locks are saved in the preset data file.

### `priority client`

Set client priority

The word `priority`, followed by a symbol that specifies the path name or alias of a client object and a number, sets the recall and display priority for that object. When presets are recalled, the data for client objects will be restored in the order established by `priority`. Lower priorities are executed first. Negative priorities are permitted. Priority is only respected within a single level of the patcher hierarchy. Data in parent patchers will always be restored before data in nested patchers.

### `purge`

Rebuild the internal client list

The word `purge` rebuilds the internal client list of the `pattrstorage` object, removing entries for client objects which have been deleted or moved. Typically, the `pattrstorage` object retains a reference to such objects, so that their settings (`priority`, `active`, `interp`, etc.) can be restored if the objects reappear.

### `read filename?`

Read preset data from disk

The word `read`, followed by an optional symbol that specifies a filename, reads an JSON or XML file representing preset data from disk into the `pattrstorage` object. If the argument is given, and represents a valid file path, the file will be read from that location--otherwise, a standard File Dialog will be presented for the user to manually choose the file to be read.

### `readagain filename?`

Reload preset data from disk

The word `readagain` re-reads an JSON or XML file previously specified by the `read` or `write` messages. If no file has been previously specified, a standard File Dialog will be presented for the user to manually choose the file to be read.

### `recall client-name, preset-indices, and interpolation-value`

Recall preset data

The word `recall`, followed by 1 to 4 arguments, recalls data from a preset. If `recall` is followed by a number or a floating-point number, the data for every object whose value is stored in the specified preset (or in the interpolated preset represented by a floating-point number - see the `float` message) will be recalled. If `recall` is followed by 2 arguments--a symbol and a number--and the `symbol` argument matches the path name or alias of a client object, only the data for the specified object will be recalled. The number argument always specifies the index (or interpolated index) of the preset to recall. Followed by 3 or 4 arguments, the `recall` message recalls interpolated data from 2 presets at a specified weight between the two. If the word `recall` is followed by two numbers that specify the indices of two presets and a a floating point number between 0 and 1.0 that specifies an interpolation value, the data for every object whose value is stored in the specified presets will be recalled. If `recall` is followed by a symbol that specifies the path name or alias of a client object followed by two numbers that specify the indices of two presets and a floating point interpolation value, only the data for the specified object will be recalled. In these latter cases, the floating point argument specifies the weight of the interpolation, and should be between 0. and 1. A floating point argument of `0` would simply recall the data for the preset matching the first index, and `1` would recall the data for the preset matching the second index. See the `interp` message for more information about interpolation modes.

### `recallmulti weighted-pairs`

The word `recallmulti`, followed by at least 2 numeric arguments, permits weighted recall of multiple presets.

The word `recallmulti`, followed by at least 2 numeric arguments, permits weighted recall of multiple presets. Each argument determines the (normalized) weight of a particular preset in the final output. If the argument is an integer, the weight is 100%. If the argument is a floating point number, the integer part of the number determines the preset number, and the floating point part of the number determines the weight. For instance, `recallmulti 1.3 2.3 5.4` would weight preset 1 at 30%, preset 2 at 30% and preset 5 at 40%. Since weights are normalized, the total weight can be higher than 100%; for instance, `recallmulti 1.5 3.5 6.8` would calculate correct weights (27.77%, 27.77% and 44.44% respectively), and `recallmulti 1 2 3`, `recallmulti 1.5 2.5 3.5` and `recallmulti 1.99 2.99 3.99` all result in the same output (33.33% for each member).

### `remove index`

Delete a preset and renumber

The word `remove`, followed by a number, deletes the data for every object maintained by `pattrstorage` in a numbered preset. The number argument specifies the index of the preset to be removed. Any presets numbers higher than the specified index are automatically decremented.

### `renumber`

Renumber presets consecutively

The word `renumber` renumbers stored presets into consecutive preset slots, beginning with slot 1.

### `resolvealias client`

Resolve a client alias

The word `resolvealias`, followed by a symbol that specifies the alias of a client object, returns that object's full path name (if any) from the `pattrstorage` object's outlet, preceded by the symbol `resolvealias`.

### `setall client`

Set a value for all presets

The word `setall`, followed by a symbol that specifies the path name or alias of a client object and a variable number of additional arguments corresponding to the value of the client object, sets the value of the specified client object *for all preset slots* to that value. No data is sent to the client object itself.

### `setstate dictionary-name?`

Set state using a dictionary

The word `setstate`, followed by a dictionary name (either in the form `dictionary [dictname]` or in the single-symbol form `obj:dictionary:[name]`), will set the internal state of the pattrstorage object. Typically, a state dictionary as provided by the `getstate` message should be used to ensure that the dictionary is valid.

### `setstoredvalue client`

Directly set client values

The word `setstoredvalue`, followed by a symbol that specifies the path name or alias of a client object, a number which specifies a preset and a variable number of additional arguments corresponding to the data expected by the client object, sets the value of the specified client object within the specified preset slot to the specified data.

### `slotname index slotname?`

Provide a name for a preset

The word `slotname`, followed by a number and an optional symbol, sets the name of the preset slot specified by the number. If the symbol argument is not present, the name of the slot is removed. Undefined slots can be given names for labeling purposes. If a `preset` object is linked to the `pattrstorage` object, it will display the slot name of the corresponding `pattrstorage` slot.

### `storage_close`

Close the stored data window.

Closes the stored data window.

### `storagewindow name`

Open a pattrstorage data window

Opens the `pattrstorage` object's stored data window (the title bar reads storagewindow (name), where (name) is the patcher name of the pattrstorage object which created the window).

### `store client-and-index`

Store a preset

The word `store`, followed by 1 or 2 arguments, stores data in a numbered preset. If the word `store` is followed by a number, the data for every object maintained by `pattrstorage` will be stored. If `store` is followed by 2 arguments--a symbol and a number--and the symbol argument matches the path name or alias of a client object, only the data for the specified object will be stored. The number argument always specifies the index of the preset to be stored. If the preset index specified by the number argument is already in use, the existing data will be overwritten without a warning. A storage slot of '0' is allowed, but *IS NOT SAVED* in a file. It can be used as a temporary slot for interpolation activities or other non-permanent experiments.

### `storeagain client`

Store a preset in the last-used slot

The word `storeagain` simply executes a `store` operation, using the most recently-use preset slot. If there is no previously-used preset slot (if the `store` message has never been sent to the object), the message is ignored.

### `storenext client`

Store a present in an empty slot

The word `storenext` executes a `store` operation, using the next empty preset slot, counting up from preset 1. For instance, if preset slots 1, 2 and 4 have data stored in them, and the `pattrstorage` object receives the `storenext` message, the current state of the client objects would be stored to preset slot 3. A second `storenext` message would cause the data to be stored to preset slot 5.

### `subscribe target`

Add clients to the subscription list

The word `subscribe`, followed by one or more symbols, each corresponding to the path name or alias of an object, will add the specified object to the `pattrstorage` object's subscription list. See the `subscribemode` attribute for more information.

### `unsubscribe target`

Remove clients from the subscription list

The word `unsubscribe`, followed by one or more symbols, each corresponding to the path name or alias of an object, will remove the specified object from the `pattrstorage` object's subscription list. See the `subscribemode` attribute for more information.

### `write filename?`

Write preset data to disk

The word `write`, followed by an optional symbol that specifies a filename, writes any preset data to a JSON file on disk. If the argument is given, and represents a valid file path, the file will be saved at that location - otherwise, a standard File Dialog will be presented for the user to manually choose a name and location for the file to be saved.

### `writeagain filename?`

Rewrite preset data to disk

The word `writeagain` writes any preset data to a JSON file on disk previously specified by the `read` or `write` messages. If no file has been previously specified, a standard File Dialog will be presented for the user to manually choose a name and location for the file to be saved.

### `writejson filename?`

Write presets as a JSON file

The word `writejson`, followed by an optional symbol that specifies a filename, writes any preset data to a file on disk, in JSON format. If the argument is given, and represents a valid file path, the file will be saved at that location--otherwise, a standard File Dialog will be presented for the user to manually choose a name and location for the file to be saved.

### `writexml filename?`

Write presets as an XML file

The word `writexml`, followed by an optional symbol that specifies a filename, writes any preset data to a file on disk, in XML format. If the argument is given, and represents a valid file path, the file will be saved at that location--otherwise, a standard File Dialog will be presented for the user to manually choose a name and location for the file to be saved.

## Attributes

### activewritemode `(int, get/set)`

*Write mode of active property*

Write mode of active property

Sets the write mode for the `active` property of client objects. The default is 0 (disabled). When enabled, the active state of client objects will be saved with the XML preset data file and restored when this file is re-read.

Default: `0`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autopattr_vis `(int, get/set)`

*Autopattr visibility*

Autopattr visibility

Sets the visibility of `autopattr` objects in the clientwindow and storagewindow displays. The default is 0 (disabled). Since `autopattr` objects are not used for forming path names, one can generally ignore them for the purposes of display. When performing `pattrstorage` object functions, such as setting the `active` state or `priority` for an entire set of objects being exposed by a single `autopattr` object, the user needs to know the name of the objects' actual container object. Enabling `autopattr_vis` may make this process somewhat clearer visually and conceptually.

Default: `0`

### autorestore `(int, get/set)`

*Autorestore state*

Autorestore state

Enables or disables the `pattrstorage` object's autorestore state. The default is 1 (on). When enabled, the `pattrstorage` object will automatically try to locate and read an XML file representing preset data when the patcher loads. The `pattrstorage` object will attempt to load the last-saved file. If the `pattrstorage` object in question has never saved a file, the object will attempt to load a file with the name (name).xml, where (name) is the patcher name of the `pattrstorage` object (usually, its argument).

Default: `1`

### autowatch `(int, get/set)`

*File watching state*

File-watch state

Sets the `pattrstorage` object's file watching behavior. The default is 0 (disabled). When file watching is enabled, the most recently read or written XML data file will be reloaded automatically if it is modified. This allows you to use an external editor for your XML data file. When you save the file, the `pattrstorage` object will notice. Note that when the file is re-read, any currently unsaved data will be lost.

Default: `0`

### backupmode `(int, get/set)`

*Number of backup preset files*

Number of backup XML files

Sets the number of backup XML files to be maintained and rotated by the `pattrstorage` object when writing files. The default is 0 (disabled). The argument specifies the number of backups the `pattrstorage` object should make before the files start rotating (being automatically deleted to make room for new backups). The most recent backup is called pstoname.bak.xml. The next, pstoname_1.bak.xml, followed by pstoname_2.bak.xml, etc.

Default: `0`

### changemode `(int, get/set)`

*Output change behavior*

Change mode behavior

Sets the `pattrstorage` object's data-filtration behavior. The default is 0 (disabled). When enabled, only changed values are sent from the `pattrstorage` object to client objects, and repeated data is filtered.

Default: `0`

### client_rect `(float, size 4, get/set)`

*Client Window Rectangle*

Client list window location and size

Sets a new size and position for the client list window. The window position is specified in global coordinates by 4 numbers (left, top, right, bottom).

Default: `100. 100. 500. 600.`

### dirty `(int, get/set)`

*Patcher dirty flag*

Patcher dirty flag

Enables or disables the patcher-dirty flag. The default is 0 (disabled). When enabled, the `pattrstorage` object will dirty the patch whenever its state changes.

Default: `0`

### fileusagemode `(int, get/set)`

*File storage in collectives and standalones*

File storage in collectives and standalones

Enables or disables the inclusion of JSON/XML storage files in collectives and standalones. The default is 0 (include storage file).

Default: `0`

### flat `(int, get/set)`

*Client list display format*

Client list display format

Enables or disables the `pattrstorage` object's client list display flag. The default is 0 (disabled). When enabled, the `pattrstorage` object's 2 windows will not display a hierarchical view of clients, instead display only data-containing objects (no patchers), and their full path name or alias.

Default: `0`

### greedy `(int, get/set)`

*Child patcher access mode*

Child patcher access flag

Sets the `pattrstorage` object's client search behavior flag. The `greedy` attribute provides a way to limit the amount of data a single `pattrstorage` object will manage. The following values are possible: 0 = disabled (the default). The `pattrstorage` object can see all `pattr` objects or objects bound to `autopattr` objects in any child patches of the `pattrstorage` object (or child patches of those child patches, tunneling down through the patcher hierarchy), until another `pattrstorage` object is found. Although the `pattrstorage` object found in a child patch will be a client of the parent `pattrstorage` object, no other objects at that level or below in the patcher hierarchy will be. 1 = see everything. When the `greedy` attribute is set to 1, the `pattrstorage` object can see everything, all the way down to the bottom of the patcher hierarchy (including any `pattrstorage` objects it finds along the way). 2 = clients only. When the `greedy` attribute is set to 2, the `pattrstorage` object can only see potential client objects in its patch. No other patches are searched.

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Everything` — TEXT_HERE
- `Clients Only` — TEXT_HERE

### notifymode `(int, get/set)`

*Notification behavior*

Notification behavior

Sets the `pattrstorage` object's add/remove-notification behavior. The default is 0 (disabled). When enabled, the `pattrstorage` object will send a message from it's outlet every time an object is added or removed from its client list, in the form `[add/remove] [object pathname]`. Note that the `pattrstorage` object must occasionally purge and fully rebuild its client list in response to certain events, resulting in significant output when `notifymode` is enabled and objects are being added and removed regularly.

Default: `0`

### outputmode `(int, get/set)`

*Auto-output behavior*

Auto-output behavior

Sets the `pattrstorage` object's auto-output behavior. The default is 0 (disabled). When enabled, the `pattrstorage` object will send a message from its outlet every time a value is sent to one of its client objects, in the form `[object pathname] [data...]`. The following modes are available: 0 = disabled 1 = output all values sent to client objects 2 = output only changed values sent to client objects (see `changemode`) 3 = output all values sent to client objects not initiated by a message to the `pattrstorage` object 4 = output only changed values sent to client objects not initiated by a message to the `pattrstorage` object (see `changemode`) 5 = output all values sent to client objects not initiated by a message to any `pattr`-system object (`pattr`, `pattrhub`, `pattrforward`, `pattrstorage`). 6 = output only changed values sent to client objects not initiated by a message to any `pattr`-system object (see `changemode`)

Default: `0`

Values:
- `Off` — TEXT_HERE
- `Output all values` — TEXT_HERE
- `Output changed values` — TEXT_HERE
- `Output all values (external)` — TEXT_HERE
- `Output changed values (external)` — TEXT_HERE
- `Output all values (non-pattr)` — TEXT_HERE
- `Output changed values (non-pattr)` — TEXT_HERE

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max..

### savemode `(int, get/set)`

*Save behavior*

Sets the `pattrstorage` object's save behavior.

Sets the `pattrstorage` object's save behavior. The default is 1 (prompt on object free). In this mode, if the `pattrstorage` object's preset data has changed (presets have been stored, deleted or modified since the last file `read` or `write` operation) at the time the object is freed, the object will prompt the user to write a preset file. In mode 2, `pattrstorage` will attempt to autosave a preset file (without user interaction), whenever the patcher is saved. In mode 0, pattrstorage will neither prompt nor autosave. In mode 3, `pattrstorage` will attempt to autosave a preset file (without user interaction), whenever the patcher is freed. The following values are possible: 0 = Neither prompt nor autosave 1 = Prompt the user to save a preset file when the object is freed (default) 2 = Attempt to autosave whenever the patcher is saved, or if unsuccessful, prompt the user to save a preset file 3 = Attempt to autosave (without user interaction) when the patcher is freed. Failing that, prompt the user

Default: `1`

Values:
- `None` — TEXT_HERE
- `Prompt (free)` — TEXT_HERE
- `Autosave (save), or prompt` — TEXT_HERE
- `Autosave (free), or prompt` — TEXT_HERE

### storage_rect `(float, size 4, get/set)`

*Storage Window Rectangle*

Stored data window size and location

Sets a new size and position for the stored data window. The window position is specified in global coordinates by 4 numbers (left, top, right, bottom).

Default: `200. 200. 800. 500.`

### subscribemode `(int, get/set)`

*Subscription mode*

Subscription mode

Sets the subscription mode. The default is 0 (disabled). When enabled, the `pattrstorage` object uses a user-specified subscription list to determine which objects are clients, rather than discovering and maintaining all objects within the patcher/patcher hierarchy (as determined by the `greedy` attribute. The `subscribe` and `unsubscribe` messages can be used to add and remove objects to and from this list, and the `getsubscriptionlist` message can be used to output a list of currently subscribed objects.

Default: `0`

### writefilter `(int, get/set)`

*Filter Missing Objects' Data on Write*

Filter Missing Objects' Data on Write

When enabled (default), missing objects' data will be excluded from preset files saved by the `pattrstorage` object. When disabled, the data will be retained.

Default: `1`

## See Also

- [autopattr](autopattr.md)
- [pattrforward](pattrforward.md)
- [pattrhub](pattrhub.md)
- [pattrmarker](pattrmarker.md)
