# count~

**Module:** msp · **Category:** MSP Analysis, MSP Functions

> Count samples elapsed

Use the `count~` object count samples elapsed and thus drive processes tightly synchronized to the sample rate. It outputs a signal increasing by 1 for each sample elapsed. It can be set to loop, and can be used to drive objects such as `index~` with sample accuracy.

**Tags:** MSP, MSP Analysis, MSP Functions

## Inlets

- **0**: int, bang Start Count, stop Stops It
- **1**: int sets Count Limit

## Outlets

- **0** (signal): Count Output

## Arguments

### initial-value `int` *(optional)*

Counter initial value

### count-limit `int` *(optional)*

Counter limit

Set a count limit for a looping counter, or 0 for no count limit. Note that the limit value is never reached.

### enable `int` *(optional)*

Count enabled flag

Specify whether the `count~` object is off (0) or on (1) initially.

### autoreset-state `int` *(optional)*

Autoreset flag

When enabled, the internal counter is reset to the initial value whenever audio is turned on (see the `autoreset` message).

## Messages

### `bang`

Reset to initial and begin counting

### `int initial-value`

Set initial value, reset, and begin counting

### `float initial-value/count-limit`

Function depends on inlet

Left inlet: Set initial value without reset Right inlet: Set limit value without reset

### `list initial-value count-limit enable autoreset-state`

Set initial, limit, enable and autoreset state

### `in1 count-limit`

Set counter limit

Set limit value. A value of 0 eliminates the counter limit.

### `min initial-count`

Set initial value without reset

### `set initial-count`

Set initial value without reset

### `signal`

Enable counting with non-zero signal

### `stop`

Reset to initial value

## Attributes

### autoreset `(int, get/set)`

Autoreset enable

Reset the counter to the initial value when audio turns on

## See Also

- [index~](index~.md)
- [mstosamps~](mstosamps~.md)
- [sampstoms~](sampstoms~.md)
- [+=~](+=~.md)
- [counter](counter.md)
