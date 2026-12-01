# capture~

**Module:** msp · **Category:** MSP Analysis

> Store a signal to view as text

Use the `capture` object to collect signal values for signal debugging or investigation. To record signal values, use the `record~` or `sfrecord~` object.

**Tags:** MSP, MSP Analysis

## Inlets

- **0**: (signal) Data to be Captured, write Saves File
  When set to mc mode (`mc.capture~`), the maximum-samples for each channel are displayed in sequence by channel number.

## Arguments

### behavioral-flag (f) `symbol` *(optional)*

Buffer fill mode setting

If the first argument is the letter `f`, `capture~` stores the first signal samples it receives, and then ignores subsequent samples once its storage buffer is full. If the letter `f` is not present, `capture~` stores the most recent signal samples it has received, discarding earlier samples if necessary.

### maximum-samples `int` *(optional)*

Maximum number of samples that `capture~` holds

Limits the number of samples (and thus the length of the excerpt) that can be held by `capture~`. If no number is typed in, `capture~` stores 4096 samples. The maximum possible number of samples is limited only by the amount of memory available to the Max application. A second number argument may be typed in to set the precision (the number of digits to the right of the decimal point) with which samples will be shown in the editing window. When set to mc mode (`mc.capture~`), the maximum-samples value applies to each channel. Captured values are displayed in sequence by channel number.

### signal-vector-indices (up to 10 ints) `list` *(optional)*

List of indices within a signal vector

A list of up to 10 indices within a signal vector. If no indices present, `capture~` records the entire vector.

## Messages

### `clear`

Erase the contents of `capture~`

Erases the contents of `capture~`.

### `(mouse)`

Open an edit window

Double-clicking on `capture~` opens a window for viewing and editing its contents. The numbers in the editing window can be copied and pasted into a graphic `buffer~` editing window.

### `open`

Open an edit window

Causes an editing and viewing window for the `capture~` object to become visible. The window is also brought to the front.

### `signal`

Store a signal portion as text for viewing, editing, or saving

An excerpt of the signal is stored as text for viewing, editing, or saving to a file. (The length of the excerpt can be specified as a typed-in argument to the object.)

### `wclose`

Open the edit window

Closes the window associated with the `capture~` object.

### `write filename`

Saves the contents of `capture~` to a text file

Saves the contents of `capture~` into a text file. A standard file dialog is opened for naming the file. The word `write`, followed by a symbol, saves the file, using the symbol as the filename, in the same folder as the patch containing the `capture~`. If the patch has not yet been saved, the `capture~` file is saved in the same folder as the Max application.

## See Also

- [scope~](scope~.md)
