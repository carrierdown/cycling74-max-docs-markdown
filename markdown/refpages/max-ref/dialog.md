# dialog

**Module:** max · **Category:** Interaction

> Open a dialog box

Displays a dialog box with a selection of appearance modes. In Default mode, the `dialog` object permits entry of a symbol (as text) and sends it out the outlet when you click on the "OK" button in the dialog box. In the other modes, the `dialog` object displays text, but doesn't permit data entry.

Note that the output of a dialog object is not directly "caused" by sending the object a message, so you can't count on it happening by a certain time.

**Tags:** Max, Interaction

## Inlets

- **0**: Show Dialog
- **1**: 0 Sets Output as Symbol, 1 as List/Message

## Outlets

- **0**: Text Entered in Dialog / bang
- **1**: bang When User Cancels
- **2**: bang When User Clicks No in Extended mode

## Arguments

### label `symbol` *(optional)*

The dialog window label

Sets the prompt which will appear above the text entry box in the dialog window. In Alert, Confirmation and Extended modes (`mode`= 1, 2, 3 or 4), the prompt is displayed as a title above the default text. See `label`.

## Messages

### `bang`

Open dialog box with default text

In left inlet: Opens the dialog box with the previous text displayed as the default.

### `int text`

Open dialog box, using the value as default text

See the `symbol` entry.

### `float text`

Open dialog box, using the value as default text

In left inlet: Same as `symbol`.

### `clearsymbol`

Clear the default text

In left inlet: Clears any previously set default text.

### `in1 output-mode`

Set output mode

*Only applicable to Default display mode* ( `mode`= 0): In right inlet: The number `0` configures the `dialog` object to send out the text typed by the user into the dialog box as a symbol preceded by the word `symbol`. A non-zero number configures the `dialog` object to send out the typed-in text exactly as-is if it begins with a word, or preceded by the word `list` if it begins with a number. If no number is received, it is considered `0` by default.

### `symbol text`

Open dialog box, using the value as default text

In Default mode (`mode`= 0): In left inlet: The word `symbol`, followed by any word, opens a dialog box prompting the user to enter text. The word following `symbol` is shown as the default text. In other modes: In left inlet: the word `symbol`, followed by any word, opens a dialog box displaying that word. If you want more than one word to appear as the default text, you must enclose the words in double quotes.

## Attributes

### label `(atom, get/set)`

*Prompt/Title Text*

Prompt/Title Text

Sets the prompt which will appear above the text entry box in the dialog window. In Alert, Confirmation and Extended modes (`mode`= 1, 2, 3 or 4), the prompt is displayed as a title above the default text.

### mask `(int, get/set)`

*Show Input Text As Bullets*

Show input text as bullets (default: 1)

Mask input text with bullet characters. The text output from the `dialog` object's outlet remains human-readable.

Default: `0`

### mode `(int, get/set)`

*Display Mode*

Display mode (default: 0 ["Default" mode])

The dialog box has five different display modes, Default, Alert, Confirmation and two Extended modes. Text input is permitted in Default mode, while the other two modes are used for text display with limited user interaction.

Default: `0`

Values:
- `Default (OK/Cancel)` — "Default" mode has a text entry field, and the buttons "OK" and "Cancel".
- `Alert (OK)` — "Alert" mode has no text entry field, and the button "OK" only.
- `Confirmation (OK/Cancel)` — "Confirmation" mode has no text entry field, and the buttons "OK" and "Cancel".
- `Extended (Yes/No/Cancel)` — "Extended" mode has no text entry field, and the buttons "Yes", "No" and "Cancel".
- `Extended (Yes/No)` — A second "Extended" mode without a text entry field, and the buttons "Yes" and "No" (but no "Cancel" option).

## See Also

- [message](message.md)
- [opendialog](opendialog.md)
- [savedialog](savedialog.md)
- [sprintf](sprintf.md)
