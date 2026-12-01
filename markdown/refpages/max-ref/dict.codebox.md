# dict.codebox

**Module:** max · **Category:** Dictionary

> Create and access dictionaries

The `dict.codebox` object is a UI object for display and editing of dictionaries. Use the `dict.codebox` object to create named dictionaries, clone existing dictionaries, and query existing dictionaries to access their data.

**Tags:** Max

## Inlets

- **0**: dictionary input clones and sends, bang sends
- **1**: dictionary input clones but does not send

## Outlets

- **0**: dictionary
- **1**: value for an invidual key in response to the 'get' message
- **2**: list of keys in response to 'getkeys' message
- **3**: list of dictionaries in response to 'getnames' message
- **4**: file operation success/failure notifications

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send a reference to the dictionary from the first outlet.

### `clear`

Erase the contents of the dictionary, restoring to a clean state.

### `remove key`

Remove a key and its associated value from the dictionary.

### `getkeys alphabetize?`

Return a list of all the keys in a dictionary to the third outlet.

Return a list of all the keys in a dictionary to the third outlet. By default the keys are sorted according to the order in which keys were added to the dictionary. Use the optional argument to specify alphabetical sorting.

### `contains key`

Return a 0 or 1 to the third outlet indicating the specified key exists (or doesn't) in the dictionary.

### `getnames`

Return a list of all the dictionaries that currently exist to the fourth outlet.

### `getsize key`

Return the number of values associated with a key to the second outlet.

### `gettype key`

Return the type of the values associated with a key to the second outlet.

### `get key`

Return the value associated with a key to the second outlet.

### `set key value`

Set the value for a key to a specified value.

### `append key value`

Add values to an array.

Add values to the end of an array associated with the specified key.

### `replace key value`

Set the value for a key to a specified value, creating heirarchy.

Set the value for a key to a specified value. If a heirarchy is specified for the key, and the heirarchy does not exist, then it will be created in the dictionary.

### `setparse key value`

Set the value for a key to a dictionary.

Set the value for a key to dictionary content defined using JSON.

### `parse key value`

Replace the content of a dictionary.

Replace the content of a dictionary by providing the new content as JSON.

### `clone name`

Make a clone of the incoming dictionary.

Make a clone of the incoming dictionary. If received at the first inlet, send a reference to this new clone from the first outlet. Otherwise just clone the dictionary and don't send it out.

### `dictionary name`

Make a clone of the incoming named-dictionary.

Make a clone of the incoming dictionary. If received at the first inlet, send a reference to this new clone from the first outlet. Otherwise just clone the dictionary and don't send it out.

### `read filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `readagain`

Reload last used file from disk

re-reads an JSON or YAML file previously specified by the `read` or `write` messages. If no file has been previously specified, a standard File Dialog will be presented for the user to manually choose the file to be read. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `import filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `import [filename] 0/1`.

### `readany filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format and extension are not checked. The contents of the file are assumed to be in JSON format. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `write filename?`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `write [filename] 0/1`.

### `export filename?`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `export [filename] 0/1`.

### `writeagain`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. The file provided as an argument for the previous 'write' or 'export' message will be used. A success/failure notification will be sent to the rightmost outlet in the form `write [filename] 0/1`.

### `(mouse)`

Open a dictionary editor window by double-clicking

Double-click a `dict` object to open a dictionary editor window.

### `edit`

Open a dictionary editor window.

Open the dictionary editor window.

### `wclose`

Close the dictionary editor window.

Close the dictionary editor window if it is open.

### `pull_from_coll coll-name`

Pull the content of a named coll object into the dictionary

Pull the content of a named coll object into the dictionary. The indices in the coll will become the keys, and the values for those indices the values for the dictionary's keys.

### `push_to_coll coll-name`

Push the dictionary's content into a named coll object

Push the dictionary's content into a named coll object. The keys in the dictionary will become the indices in the coll, and the values for those indices the values of the dictionary's keys.

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the color for the object's background frame.

### editlocked `(int, get/set)`

*Edit in Locked Patcher*

Edit in Locked Patcher

Allow editing of the codebox text while the patcher is locked.

Default: `0`

### embed `(int, get/set)`

Save Contents with Patcher

Toggles the ability to embed the contents of the text editor with the patcher. Disable to allow for display of changing text contents that will not dirty the patcher, and prompting to save.

### linenumbers `(int, get/set)`

*Show Line Numbers*

Show Line Numbers

Show lefthand column containing line numbers for non empty lines.

Default: `1`

### linenumberwidth `(int32, get/set)`

*Line Number Width*

Line Number Width

Set the width of lefthand line number column in pixels.

Default: `20`

### margin `(int32, get/set)`

*Side Margin*

Side Margin

Set the width of the left and righthand margin in pixels

Default: `4`

### style `(symbol, get/set)`

*Style*

Style

TEXT_HERE

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

The default textcolor (typically overridden by syntax coloring)

### legacy `(int, get/set)`

*Legacy output mode for arrays*

Legacy output mode for arrays

When enabled (default = off), arrays returned by the `get` method will be output as lists, as they were previous to the introduction of the `array` object. New `dict` objects will have this attribute disabled, and will output named array objects.

### name `(symbol, get/set)`

Name associated with the dictionary

Name associated with the dictionary. All dictionaries are passed by reference using a symbolic name. If you do not provide a name, a unique name will be generated internally.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode handling

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### quiet `(int, get/set)`

Reduce error checking and reporting

Reduce error checking and reporting when operations are performed on the dict. When an error occurs the result will typically be a silent failure when this option is turned-on.

## See Also

- [dict](dict.md)
- [coll](coll.md)
- [coll.codebox](coll.codebox.md)
- [osc.codebox](osc.codebox.md)
