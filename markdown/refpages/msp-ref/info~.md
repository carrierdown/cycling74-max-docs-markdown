# info~

**Module:** msp · **Category:** MSP Sampling

> Report information about a sample

Use the `info~` object to report the information in a file read into a `buffer~` object in response to a `bang`. If the information is not present, it will be 0. `info~` does not require that the audio be turned on in order to work. Looping and tuning information is found in AIFF files.

**Tags:** MSP, MSP Sampling

## Inlets

- **0**: bang Outputs the Information

## Outlets

- **0**: Sampling Rate
- **1**: Sample Instrument Info (list)
- **2**: Sustain Loop Start (msec)
- **3**: Sustain Loop End (msec)
- **4**: Release Loop Start (msec)
- **5**: Release Loop End (msec)
- **6**: Total Time (msec)
- **7**: Most Recent Filename
- **8**: Number of Channel(s)
- **9**: Most Recent File Full Pathname

## Arguments

### buffer-name `symbol` *(optional)*

Buffer name

Names the `buffer~` object for which `info~` will report information.

## Messages

### `bang`

Report of information about a sample in a `buffer~` object

In left inlet: Causes a report of information about a sample contained in the associated `buffer~` object.

### `(mouse)`

Double-click to open a file buffer display window

Double-clicking on `info~` opens an editing window where you can view the contents of its associated `buffer~` object.

### `set buffer-name`

Define the `buffer~` name to which `info~` will refer

The word `set` followed by the name of a `buffer~` object, sets which `buffer~` to which `info~` will refer.

## See Also

- [buffer~](buffer~.md)
- [mstosamps~](mstosamps~.md)
- [sfinfo~](sfinfo~.md)
