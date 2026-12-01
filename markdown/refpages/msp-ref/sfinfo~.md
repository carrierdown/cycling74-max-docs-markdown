# sfinfo~

**Module:** msp · **Category:** MSP I/O

> Report audio file information

`sfinfo~` gives you the number of channels, sample size, sampling rate, sampletype, filename, and duration of a soundfile.

**Tags:** MSP, MSP I/O

## Inlets

- **0**: open Opens File, bang Reports Info

## Outlets

- **0**: Number of Channels
- **1**: Sample Size in Bits
- **2**: Sampling Rate
- **3**: File Length in Milliseconds
- **4**: Sample Type
- **5**: File Name

## Arguments

### filename `symbol` *(optional)*

Filename to reference

Names a file that `sfinfo~` will report about when it receives a subsequent `bang` message. The file must exist in the Max search path.

## Messages

### `bang`

Get and output information about a named `sfplay~` object

If a file has already been opened, either with the `open` message or specified by an argument to `sfinfo~`, `bang` reports the number of channels, sample size, sample rate, and length in milliseconds out the `sfinfo~` object's outlets.

### `(drag)`

Drag audio file onto object.

Drag supported audio files directly onto `sfinfo~` to report info.

### `getnamed object-name`

Get and output information about a named `sfplay~` object

In left inlet: The word `getnamed`, followed by a symbol which specifies the name of an `sfplay~` object, interrogates the named `sfplay~` object and reports the number of channels, sample size, sample rate, file length in milliseconds, sample type, and filename out its outlets.

### `open filename`

Open an audio file

The word `open`, followed by a name of an audio file, opens the file if it exists in Max's search path. Without a filename, `open` brings up a standard open file dialog allowing you to choose a file. After the file is opened, `sfinfo~` interrogates the file and reports the number of channels, sample size, sample rate, file length in milliseconds, sample type, and filename out its outlets.

## See Also

- [info~](info~.md)
- [sflist~](sflist~.md)
- [sfplay~](sfplay~.md)
