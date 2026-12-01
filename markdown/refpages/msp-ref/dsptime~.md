# dsptime~

**Module:** msp · **Category:** MSP System

> Report milliseconds of audio processed

`dsptime~` reports the time in milliseconds since the audio was last turned on when triggered by a `bang`.

**Tags:** MSP, MSP System

## Inlets

- **0**: bang Reports Time

## Outlets

- **0**: Milliseconds of Samples Processed

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Report the time in milliseconds since the audio was last turned on

When `dsptime~` receives a `bang`, it reports the number of milliseconds corresponding to the number of audio samples that have currently been processed.

### `signal`

Report the time in milliseconds since the audio was last turned on

If a signal is connected to the `dsptime~` object's inlet, `dsptime~` reports the number of milliseconds corresponding to the number of audio samples that have currently been processed within the connected signal.

## See Also

- [adstatus](adstatus.md)
