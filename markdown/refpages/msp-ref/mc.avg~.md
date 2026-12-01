# mc.avg~

**Module:** msp · **Category:** MSP Operators, MSP Analysis, Multichannel

> Signal average (multichannel)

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

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## See Also

- [average~](average~.md)
- [meter~](meter~.md)
