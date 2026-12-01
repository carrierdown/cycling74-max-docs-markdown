# dspstate~

**Module:** msp · **Category:** MSP System

> Report current DSP settings

`dspstate~` can be used for calculations that require the sampling rate of current DSP processing block size. You can also use the leftmost outlet to trigger some event when the audio is turned on or off.

`dspstate~` outputs state information automatically whenever the audio is turned on or off. You can also get the information by sending a `bang`. Connecting a signal to the `dspstate~` object's inlet reports information about that signal, although currently, all signals have the same sampling rate and vector size. Note that `dspstate~` will not output anything if the audio is not turned on in its window.

**Tags:** MSP, MSP System

## Inlets

- **0**: Connect signal, bang reports Info

## Outlets

- **0**: 1 When Audio Turns On, 0 When It Turns Off
- **1**: Current Sampling Rate
- **2**: Current DSP Signal Vector Size
- **3**: Current I/O Vector Size

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Report audio status, sampling rate, and signal vector size

Triggers a report out the `dspstate~` object's outlets, telling whether the audio is on or off, the current sampling rate, and the signal vector size.

### `signal`

Report the sampling rate and vector size of the input signal

If a signal is connected to the `dspstate~` object's inlet, `dspstate~` reports that signal's sampling rate and vector size, rather than the global sampling rate and signal vector size.

## See Also

- [adstatus](adstatus.md)
- [sampstoms~](sampstoms~.md)
- [mstosamps~](mstosamps~.md)
