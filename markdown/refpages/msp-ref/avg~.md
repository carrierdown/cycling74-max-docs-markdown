# avg~

**Module:** msp · **Category:** MSP Operators, MSP Analysis

> Signal average

Use the `avg~` object to keep track of the average (absolute) amplitude of the input signal received over a specified time interval.

**Tags:** MSP, MSP Analysis, MSP Operators

## Inlets

- **0** (signal): (signal) Input, bang Outputs Average

## Outlets

- **0** (float): (float) Average Value of Input Signal

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Trigger a report of the average (absolute) amplitude

Triggers a report of the average (absolute) amplitude of the signal received since the previous `bang`, and clears the `avg~` object's memory in preparation for the next report.

### `signal`

The signal to be averaged

The signal to be averaged.

## See Also

- [average~](average~.md)
- [meter~](meter~.md)
