# abl.dsp.pitchestimator~

> Frequency detector

Estimates the pitch/frequency of a given input signal.

**Tags:** analysis

## Inlets

- **0** (signal): Input
  Input signal for pitch estimation

## Outlets

- **0**: Frequency
  Frequency estimation
- **1**: Probability
  Probability of the estimate being correct

## Messages

### `reset ARG_NAME_0`

Reset

Resets processing

### `signal`

Input

Signal for pitch estimation

## See Also

- [fzero~](fzero~.md)
- [retune~](retune~.md)
