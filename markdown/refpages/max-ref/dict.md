# dict

**Module:** max · **Category:** Dictionary

> Create and access dictionaries

Use the `dict` object to create named dictionaries, clone existing dictionaries, and query existing dictionaries to access their data.

**Tags:** Dictionary

## Inlets

- **0**: dictionary input clones and sends, bang sends
- **1**: dictionary input clones but does not send

## Outlets

- **0**: dictionary
- **1**: value for an invidual key in response to the 'get' message
- **2**: list of keys in response to 'getkeys' message
  List of keys in response to 'getkeys' message, or a boolean in response to the 'contains' message.
- **3**: list of dictionaries in response to 'getnames' message
- **4**: file operation success/failure notifications

## Arguments

### name `symbol` *(optional)*

Name to be associated with this dictionary

Name to be associated with this dictionary. If no argument is given, then a unique name will be generated.

### filename `symbol` *(optional)*

Name of a JSON or YAML file to be imported

Name of a JSON or YAML file to be imported into this dictionary on load.

## Messages

### `bang`

Send a reference to the dictionary from the first outlet.

TEXT_HERE

### `append key value`

Add values to an array.

Add values to the end of an array associated with the specified key.

### `clear`

Erase the contents of the dictionary, restoring to a clean state.

TEXT_HERE

### `clone name`

Make a clone of the incoming dictionary.

Make a clone of the incoming dictionary. If received at the first inlet, send a reference to this new clone from the first outlet. Otherwise just clone the dictionary and don't send it out.

### `contains key`

Return a 0 or 1 to the third outlet indicating the specified key exists (or doesn't) in the dictionary.

TEXT_HERE

### `(mouse)`

Open a dictionary editor window by double-clicking

Double-click a `dict` object to open a dictionary editor window.

### `dictionary name`

Make a clone of the incoming named-dictionary.

Make a clone of the incoming dictionary. If received at the first inlet, send a reference to this new clone from the first outlet. Otherwise just clone the dictionary and don't send it out.

### `edit`

Open a dictionary editor window.

Open the dictionary editor window.

### `export filename?`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `export [filename] 0/1`.

### `get key`

Return the value associated with a key to the second outlet.

TEXT_HERE

### `getkeys alphabetize?`

Return a list of all the keys in a dictionary to the third outlet.

Return a list of all the keys in a dictionary to the third outlet. By default the keys are sorted according to the order in which keys were added to the dictionary. Use the optional argument to specify alphabetical sorting.

### `getnames`

Return a list of all the dictionaries that currently exist to the fourth outlet.

TEXT_HERE

### `getsize key`

Return the number of values associated with a key to the second outlet.

TEXT_HERE

### `gettype key`

Return the type of the values associated with a key to the second outlet.

TEXT_HERE

### `import filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `import [filename] 0/1`.

### `parse key value`

Replace the content of a dictionary.

Replace the content of a dictionary by providing the new content as JSON.

### `pull_from_coll coll-name`

Pull the content of a named coll object into the dictionary

Pull the content of a named coll object into the dictionary. The indices in the coll will become the keys, and the values for those indices the values for the dictionary's keys.

### `push_to_coll coll-name`

Push the dictionary's content into a named coll object

Push the dictionary's content into a named coll object. The keys in the dictionary will become the indices in the coll, and the values for those indices the values of the dictionary's keys.

### `read filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `readagain`

Reload last used file from disk

re-reads an JSON or YAML file previously specified by the `read` or `write` messages. If no file has been previously specified, a standard File Dialog will be presented for the user to manually choose the file to be read. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `readany filename?`

Read the dictionary contents from a file

Read the dictionary contents from a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format and extension are not checked. The contents of the file are assumed to be in JSON format. A success/failure notification will be sent to the rightmost outlet in the form `read [filename] 0/1`.

### `remove key`

Remove a key and its associated value from the dictionary.

TEXT_HERE

### `replace key value`

Set the value for a key to a specified value, creating heirarchy.

Set the value for a key to a specified value. If a heirarchy is specified for the key, and the heirarchy does not exist, then it will be created in the dictionary.

### `set key value`

Set the value for a key to a specified value.

TEXT_HERE

### `setparse key value`

Set the value for a key to a dictionary.

Set the value for a key to dictionary content defined using JSON.

### `wclose`

Close the dictionary editor window.

Close the dictionary editor window if it is open.

### `write filename?`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. If no path/filename is provided, a dialog will be presented. The file format is determined from the file name extension, either '.json' or '.yaml'. A success/failure notification will be sent to the rightmost outlet in the form `write [filename] 0/1`.

### `writeagain`

Write the dictionary contents to a file

Write the dictionary contents to a JSON or YAML file. The file provided as an argument for the previous 'write' or 'export' message will be used. A success/failure notification will be sent to the rightmost outlet in the form `write [filename] 0/1`.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### embed `(int, get/set)`

*Save Data With Patcher*

Save the content of the dictionary with the patcher

Toggles the ability to embed the contents of the `dict` as part of the main paitch. If the embed attribute is set to 1, this overrides this attribute on any other dicts with the same name.

Default: `0`

### legacy `(int, get/set)`

*Legacy Output Mode for Arrays*

Legacy output mode for arrays

When enabled (default = off), arrays returned by the `get` method will be output as lists, as they were previous to the introduction of the `array` object. New `dict` objects will have this attribute disabled, and will output named array objects.

Default: `0`

### name `(symbol, get/set)`

*Name*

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

*Quiet*

Reduce error checking and reporting

Reduce error checking and reporting when operations are performed on the dict. When an error occurs the result will typically be a silent failure when this option is turned-on.

Default: `0`

## See Also

- [dictionaries](dictionaries.md)
- [external_text_editor](external_text_editor.md)
- [dict.view](dict.view.md)
- [dict.pack](dict.pack.md)
- [dict.unpack](dict.unpack.md)
- [dict.group](dict.group.md)
- [dict.iter](dict.iter.md)
- [dict.join](dict.join.md)
- [dict.slice](dict.slice.md)
- [dict.print](dict.print.md)
- [dict.route](dict.route.md)
- [dict.strip](dict.strip.md)
- [dict.serialize](dict.serialize.md)
- [dict.deserialize](dict.deserialize.md)
