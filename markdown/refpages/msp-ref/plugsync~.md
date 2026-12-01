# plugsync~

**Module:** msp · **Category:** MSP Plug-ins

> Report host synchronization information

The `plugsync~` object provides information about the current state of Ableton Live host applicaiton.

Sample count information is available in any host; even Max. The validity of the other information output by the object is dependent upon what synchronization capabilities the host implements; the value from the flags (9th) outlet tells you what information is valid. Output from `plugsync~` is continuous when the scheduler is running.

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0**: bang Polls Timing Info

## Outlets

- **0** (int): (int) Transport State (1 = Play, 0 = Off)
- **1** (int): (int) Current Bar Count
- **2** (int): (int) Current Beat Count
- **3** (double): (float) Current Ticks Within a Beat (1 PPQ)
- **4** (list): (list) Time Signature
- **5** (double): (float) Tempo
- **6** (double): (float) Ticks (1 PPQ)
- **7** (int): (int) Sample Count
- **8** (long): (long) Flags Indicating Which Data Are Valid

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Poll the object and output timing information

`bang` message may be used to manually poll the `plugsync~` object that cause it to output timing information.

## See Also

- [plugphasor~](plugphasor~.md)
