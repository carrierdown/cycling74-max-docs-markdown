# text

**Module:** max · **Category:** Data

> Format messages as a text file

Collects and formats incoming messages as text to be output as lines of text.

**Tags:** Max, Data

## Inlets

- **0**: Incoming Numbers or Symbols to be Collected

## Outlets

- **0**: Text Output By line Message
- **1**: bang When Read Completed
- **2**: query result (number of lines)

## Arguments

### filename `symbol`

Text file name

Names a text file to be read in when the object is loaded.

## Messages

### `int input`

Store integer as text

Stores the integer within `text`.

### `float input`

Store float as text

Stores the float within `text`.

### `list input`

Store list elements as text

Stores the list within `text`.

### `anything input`

Store message elements as text

The message is stored in the `text` object, placed after any previously stored messages, and is followed by a space.

### `clear`

Clear all text

Erases the contents of `text`.

### `cr`

Start a new line

Puts a carriage return at the end of the contents of `text`, to start a new line. If the last character in `text` is a space, the carriage return replaces that space.

### `(mouse)`

Open text editing window

Double-clicking with the mouse on the `text` object (when the patcher window is locked) opens an editing window in which the contents of text can be viewed and edited. The `text` object ignores messages to change its text while the editing window is open. Unlike the `capture` object, changes made in the editing window of `text` actually alter the contents of the object.

### `dump`

Output all text

The word `dump` causes `text` to send its contents out of the object's left outlet.

### `filetype filetype-code (four letters)`

Set available file types

The word `filetype`, followed by a symbol, sets the file types which can be read and written into the `text` object. File types are specified using the standard [four-letter filetype codes](filetypes) (e.g. filetype ffoo). The message `filetype` with no arguments restores the default file behavior -- either Max binary or text file formats. File types are mapped to filename extensions on Windows based on the messages to max contained in the file max-fileformats.txt in the init folder, which is loaded on startup. If you are defining your own filetype, you may want to include your own text file in the init folder in order to specify a mapping between an extension and your four-letter type code.

### `line index`

Output a text line

The word `line`, followed by a number, causes `text` to send out the contents of that line number (up to 256 characters) with the word `set` prepended (for setting the contents of a `message` box). Lines are numbered beginning with 1; any line number message less than 1 is converted to `line 1`. If a nonexistent line number is requested, nothing is sent out.

### `open`

Open text editing window

Opens the object's text window for editing. Double-clicking on the `text` object in a locked patcher has the same effect. The `text` object ignores messages to change its text while the editing window is open. Unlike the `capture` object, changes made in the editing window of `text` actually alter the contents of the object. However, these changes will not be saved or communicated to the `text` object until the editing window is closed.

### `query`

Report number of lines

The word `query` sends a number that specifies the number of lines stored in the `text` object out the object's right outlet.

### `read filename`

Read in a text file

The word `read`, followed by a symbol that specifies a filename, will read the contents of a text file. If no filename or pathname is specified, the `read` message will call up the standard Open Document dialog box, so that a text file can be specified. Use the filetype message to use a custom filetype with this object.

### `settitle window-name`

Set text editing window title

The word `settitle`, followed by any word, sets the title of the text window. If you want more than one word to appear as the default text, you must enclose the words in double quotes or precede the spaces with a backslash (`\`).

### `symbol any symbol`

Store symbol as text

The word `symbol`, followed by any word, stores that word at the end of the contents of `text`. This is useful if you want to store a word that would otherwise be understood as a specific message by `text`. For example, `symbol clear` stores the word `clear`, followed by a space, at the end of the contents of `text`, rather than erasing the contents.

### `t_symbol input`

Store symbol as text

Stores the symbol within `text`.

### `tab`

Place a tab character in the text

Puts a tab stop at the end of the contents of `text`. If the last character in `text` is a space, the tab stop replaces that space.

### `wclose`

Close text editing window

Closes the window associated with the `text` object.

### `write filename`

Write out a text file

The word `write`, followed by a symbol that specifies a filename, will save the contents of `text` as a text file in the current default folder unless the file is specified with an absolute pathname. If no filename or pathname is specified, the `write` message will open up a standard Save As dialog box, so that the contents of `text` can be saved in a separate text file. Use the filetype message to use a custom filetype with this object. Please note that changes to the `text` object will not be saved until the editing window is closed.

## Attributes

### precision `(int, get/set)`

*Float Precision*

Float Precision

The number of decimal places for converted floating point values.

### stringout `(int, get/set)`

*Output Lines As String Object*

Output Lines As String Object

TEXT_HERE

## See Also

- [external_text_editor](external_text_editor.md)
- [capture](capture.md)
- [filein](filein.md)
- [itable](itable.md)
- [spell](spell.md)
- [sprintf](sprintf.md)
- [table](table.md)
- [textedit](textedit.md)
