# umenu

**Module:** max · **Category:** U/I

> Pop-up menu

Displays text as a pop-up menu. Selections can be made manually, or set incoming numbers. Outputs both selection number and selection text.

**Tags:** Max, U/I

## Inlets

- **0**: Messages in

## Outlets

- **0**: Item Number Chosen
- **1**: Menu Item Text Evaluated as a Message
- **2**: Dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output current selection

Sends out the currently displayed menu item.

### `int index`

Select a menu item programmatically

The number specifies a menu item to be sent out, and causes `umenu` to display that item. The items are numbered starting at 0. A menu item can also be chosen from a umenu with the mouse, as with any pop-up menu.

### `float index`

Select a menu item programmatically

Converted to `int`.

### `(drag)`

Load the menu from a folder

When a file folder is dragged from the Max File Browser to a `umenu` object, the folder's contents will be loaded into as menu choices. When a file folder is dragged from the Max File Browser to a blank space in an unlocked patcher window, a `umenu` object containing the folder's contents loaded will be created.

### `append message`

Add a menu item

The word `append`, followed by any message, appends that message as the new last item in the menu.

### `checkitem index checked`

Set a menu item check mark

The word `checkitem`, followed by an item number and 1 or 0, places (1) or removes (0) a check mark next to the item number.

### `clear`

Remove menu items

Removes all items from the `umenu`.

### `clearchecks`

Remove all menu check marks

The word `clearchecks` removes check marks for all items.

### `count`

Report the number of menu items

Sends the number of items in the `umenu` out the right outlet, preceded by the word `count`.

### `delete indices`

Remove select menu items

The word `delete`, followed by one or more numbers that correspond to items in the list, deletes the item or items from the `umenu`.

### `dictionary dict-name`

Set the items for `umenu` with a dictionary

The word `dictionary`, followed by a dictionary name, will set the menu items for `umenu`. You can also attach the first outlet of a `dict` object to the first inlet of `umenu`. In order for this to work, the dictionary needs to include an "items" entry. For example, the following dictionary entry will populate `umenu` with the items "hank, carol, andreas, roland": "items": [ "hank", "carol", "andreas", "roland" ]

### `dump`

Dump contents of umenu out rightmost outlet.

Output is the word 'dump', the item's entry number, and the contents. ex: 'dump 1 one'.

### `enableitem index enable`

Enable or disable menu items

The word `enableitem`, followed by a number that specifies a menu item and a 1 or 0, enables or disables the specified item number. Disabled menu items cannot be selected, but their text and item number are sent from the rightmost outlet if the mouse is released while above them, prefixed by the symbols `disabled_eval` and `disabled_item`, respectively.

### `gettoggle`

Report toggle state

Reports the current value of the `umenu` object's toggle state (1 or 0, for on or off), from the right outlet, preceded by the word `toggle`.

### `insert index message`

Insert a menu item

The word `insert`, followed by a number and a message, inserts the message at the address specified by the number, incrementing all equal or greater addresses by 1 if necessary.

### `mode display`

Set menu appearance and behavior

Legacy message. Please use the `menumode` attribute. The word `mode`, followed by a number in the range 1-4, sets the appearance and behavior of the `umenu` object. The normal pop-up menu style is 1 (the default). Scrolling mode (2) lets you scroll through the individual menu items by dragging the mouse up or down, displaying one item at a time. Label mode (3) shows the text of the selected menu item with no border around it, and does not respond to the mouse. Toggle mode (4) sets a button style. Clicking on the object in mode 3 causes it to alternate between an active and inactive state. When changing from inactive to active, the object sends the message `toggle 1` from its rightmost outlet. When changing from active to inactive, the object sends the message `toggle 0` from its rightmost outlet, and changes to the color set using the `bgcolor` attribute. Whether activating or deactivating, the object also sends its current message from the middle outlet and its current item number from the left outlet.

### `(mouse)`

Select a menu item

Clicking with the mouse lets you select a menu item to be sent out, and causes `umenu` to display that item.

### `next`

Select the next menu item

Selects the next menu item and causes the `umenu` object to display that item. This message will ignore disabled or separator menu items.

### `populate`

Populate the menu with file names

If the `umenu` object has a valid folder path as its `prefix`, the `populate` message will cause the menu to re-populate its `items` list, based on the current contents of the specified path (and filtered by the `types` list). After population is complete, the number of items added to the `umenu` object will be output from the right outlet, preceded by the word `populate`.

### `prev`

Select the previous menu item

Selects the previous menu item and causes the `umenu` object to display that item. This message will ignore disabled or separator menu items.

### `set item`

Select a menu item with no output

The word `set`, followed by a number or symbol, specifies a menu item to be displayed by `umenu`, but does not send it out the outlet. If the set argument is a symbol, `set` searches for a menu item which begins with the symbol.

### `setcheck character`

Set check mark character

(Macintosh only) The word `setcheck`, followed by a number that specifies the decimal representation of a UTF-8 character (e.g. 8226 for a bullet or 62 for a greater than symbol), sets the character used to be the check mark. The word `setcheck` with no argument specifies the default square root checkbox.

### `setitem index message`

Set menu item text

The word `setitem`, followed by an item number and any message, sets the specified menu item to that message.

### `setrgb fore-red fore-green fore-blue back-red back-green back-blue`

Set menu colors

The word `setrgb`, followed by six numbers between 0 and 255 that specify RGB values, uses the first three numbers to set the foreground (text) color and the second three numbers to set the background (fill) color.

### `setsymbol menu item`

Select menu item with no output

The word `setsymbol`, followed by a message, specifies a menu item to be displayed by name without triggering any output.

### `settoggle state`

Set toggle state, cause output

The word `settoggle`, followed by a one or zero, sets the `umenu` object to the specified state if it is in toggle mode and performs output as if the object were clicked on (the symbol `toggle`, followed by a zero or one, indicating the toggle state). Without an argument, the message simply toggles the object's state and triggers output.

### `showchecked`

Show checked menu item

This message operates as follows. If the currently displayed item is checked, do nothing. Otherwise, starting at the first item in the menu, find one that is checked and set the menu to display that item. If there isn't one, do nothing.

### `symbol item`

Select a menu item by name

Identical to the `set` message with a symbol argument, except that the found item number is sent out (and the text of the item is sent out the right outlet, if the Evaluate Item Text feature is enabled).

### `toggle state`

Set toggle state, cause output

The word `toggle`, followed by a one or zero, sets the `umenu` object to the specified state if it is in toggle mode and performs output as if the object were clicked on (the symbol `toggle`, followed by a zero or one, indicating the toggle state). Without an argument, the message simply toggles the object's state and triggers output.

## Attributes

### align `(atom, get/set)`

Text alignment mode

Sets the text alignment mode. Alignment modes are: 0 left (the default) 1 center (1) 2 right alignment (2)

### allowdrag `(int, get/set)`

*Allow Drag & Drop*

Allow Drag & Drop

Toggles the ability of using drag & drop from a folder to populate the `umenu` object (default = 1).

Default: `1`

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### applycolors `(int, get/set)`

*Apply Box Colors to Menu*

Apply Box Colors to Menu

When `applycolors` is on, and `menumode` is set to "Normal", the background of the drop-down menu will use the `bgfillcolor`.

Default: `0`

### arrow `(int, get/set)`

*Draw Arrow*

Display down arrow

Toggles the drawing of the down arrow on the `umenu` object (default = 1).

### arrowbgcolor `(atom, get/set)`

TEXT_HERE

### arrowcolor `(atom, get/set)`

TEXT_HERE

### arrowframe `(atom, get/set)`

TEXT_HERE

### arrowlink `(atom, get/set)`

TEXT_HERE

### autopopulate `(int, get/set)`

*Auto-Populate*

Populate from folder contents

Toggles the automatic population of an `umenu` object with folder contents (default = 0). The automatic population will occur when it receives a valid folder path as the argument to a prefix message, or at patcher load, if a valid prefix is stored with the object. See the prefix, populate, and types message descriptions for more information.

Default: `0`

### bgcolor `(atom, get/set)`

TEXT_HERE

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bgfillcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `umenu` object in RGBA format.

### blanksym `(symbol, get/set)`

*Symbol To Output For Empty Text*

Symbol To Output For Empty Text

TEXT_HERE

Default: `<none>`

### collection `(symbol, get/set)`

*Collection Name*

Collection Name

Toggles the automatic population of an `umenu` object with the contents of a Collections folder (default = 1). The automatic population will occur when the `autopopulate` attribute is enabled.

### color `(float, size 4, get/set)`

*Toggle Hilite Color*

Toggle On Color

Sets the toggle ON color in RGBA format. When the `menumode` is set to "Toggle", the `color` attribute sets the active font color.

### depth `(int, get/set)`

*Folder Depth*

Folder recursion depth

Sets the folder recursion depth used by the `umenu` object when populating from a valid file path.

Default: `0`

### discolor `(atom, get/set)`

TEXT_HERE

### elementcolor `(float, size 4, get/set)`

*Toggle Off Color*

Toggle Off Color

Sets the toggle OFF color in RGBA format. When the `menumode` is set to "Toggle", the `elementcolor` attribute sets the inactive font color.

### framecolor `(atom, get/set)`

TEXT_HERE

### hltcolor `(atom, get/set)`

TEXT_HERE

### items `(atom, get/set)`

*Menu Items*

Edit menu items

The `items` attribute, which is only accessible using the `umenu` object's Inspector, lets you enter the items which you want to appear on the menu by typing into a dialog box. Menu items are separated by by commas (e.g., red, orange, yellow, green).

### labelclick `(int, get/set)`

*Click on Label*

Label click mode

Toggles Label Click mode on or off. In this mode, when the object is in Label mode, you can click in the object's rectangle and the current value of the menu is sent out the left outlet. In addition, the text of the current item is shown underlined.

Default: `0`

### menumode `(int, get/set)`

*Menu Mode*

Appearance/behavior mode

Sets the appearance and behavior of the `umenu` object. The modes are: 0: Normal mode - the normal pop-up menu (default). 1: Scrolling mode - lets you scroll through the individual menu items by dragging the mouse up or down, displaying one item at a time. 2: Label mode - shows the text of the selected menu item with no border around it, and does not respond to the mouse. 3: Toggle mode - Clicking on the object in mode 3 causes it to alternate between an active and inactive state. When changing from inactive to active, the object sends the message `toggle 1` from its rightmost outlet, and changes to the color set using the `color` attribute. When changing from active to inactive, the object sends the message `toggle 0` from its rightmost outlet, and changes to the color set using the `elementcolor` attribute. Whether activating or deactivating, the object also sends its current message from the middle outlet and its current item number from the left outlet. Control-clicking allows you to change the current state of a `umenu` object in toggle mode.

Default: `0`

Values:
- `Normal` — TEXT_HERE
- `Scrolling` — TEXT_HERE
- `Label` — TEXT_HERE
- `Toggle` — TEXT_HERE

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### pattrmode `(int, get/set)`

*Pattr Stores Symbol*

Pattr state mode

Sets the method used by the `umenu` object object to report its internal state to the pattr object. When the argument is 0 (default), the `umenu` object reports its internal state by number (e.g. item 3 of the list of items). When the argument is 1, the `umenu` object reports its internal state by symbol (e.g. item 'carrots' of the list of items).

Default: `0`

### prefix `(symbol, get/set)`

*Prefix or Folder*

Output prefix

Sets a menu-wide prefix, which can be concatenated or prepended to all menu item text before output. If the prefix is a valid folder path, the populate and types messages can be used to automatically fill the `umenu` object with a list of files in the folder. See the entries for those messages for more information. Sending a prefix message without any argument clears the currently stored prefix.

### prefix_mode `(int, get/set)`

*Prefix Mode*

Prefix mode

Sets the output behavior of the prefix mode. The modes are: 0: concatenate mode; the prefix is added to the front of the outgoing message without a space. 1: prepend mode; the prefix is added to the front of the outgoing message list as a discrete symbol. 2: ignore mode; the prefix is not used for output.

Default: `0`

Values:
- `Concatenate` — TEXT_HERE
- `Prepend` — TEXT_HERE
- `Ignore` — TEXT_HERE

### rounded `(atom, get/set)`

TEXT_HERE

### showdotfiles `(int, get/set)`

*Show Dot Files*

Show files beginning with a dot (.)

Toggles the display of files whose names begin with a dot (.). The default is off.

Default: `0`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the text color of the `umenu` object in RGBA format. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

### textcolor2 `(atom, get/set)`

TEXT_HERE

### togcolor `(atom, get/set)`

TEXT_HERE

### truncate `(int, get/set)`

*Text Truncation*

Text truncation mode

Toggles the location of the truncation of text in the `umenu` object when the text is too long. The default is 1 (truncate the end of the text on the right-hand side). A value of 2 will cause the text to truncate in the middle in the same manner as the textbutton object.

Default: `1`

Values:
- `Truncation full words` — TEXT_HERE
- `Truncate from the right` — TEXT_HERE
- `Truncate from the middle` — TEXT_HERE

### types `(symbol, get/set)`

*File Types*

File types list

Sets a file type filter for use by the `populate` message. Up to 64 file types or file extensions (beginning with '.') may be entered as a list. By default, no file types are filtered. For a list of valid four-letter filetype codes, see the [file types](filetypes) Guide.

### underline `(int, get/set)`

*Underline*

Text underline flag

Toggles the underlining of text in the `umenu` object. The default is 0 (no underlining).

Default: `0`

## See Also

- [coll](coll.md)
- [fontlist](fontlist.md)
