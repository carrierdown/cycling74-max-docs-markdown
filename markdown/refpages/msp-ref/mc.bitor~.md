# mc.bitor~

**Module:** msp · **Category:** MSP Operators, Multichannel

> Bitwise or-operation of floating point signals (multichannel)

Use the `bitor~` object to perform a bitwise "or" on two incoming floating-point signals as either raw 32-bit data or as integer values. The bits of both incoming signals are compared, and a `1` is output if either of the two bit values is `1`. The output is a floating-point signal composed of the resulting bit pattern.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/int): (signal/int) Bitwise mask

## Outlets

- **0** (signal): (signal) Output

## Arguments

### bitmask `int` *(optional)*

Bitmask to be used by the `bitor~` object

Sets the bitmask to be used by the `bitor~` object. The default is `0`. An integer value can be used as a bitmask regardless of the mode; the binary representation of this integer is the bitmask.

### operational-mode `int` *(optional)*

Processing mode for floating signal/floating-point values

Specifies whether the floating-point signal or floating-point values will be processed as raw 32-bit floating-point values or converted to integer values for the bitwise operation. The modes of operation are: 0: Treat both floating-point signal inputs as raw 32-bit values (default). 1: Convert both floating-point signal inputs to integer values. 2: Treat the floating-point signal in the left inlet as a raw 32-bit value and treat the value in the right inlet as an integer. 3: Convert the floating-point signal in the left inlet to an integer and treat the right input as a raw 32-bit value. Note: If you convert the floating-point signal input to an integer and then convert it back, the resulting floating-point value will retain only 24 bits of integer resolution.

## Messages

### `int bitmask`

Use an integer value as a bitmask

In right inlet: An integer value can be used as a bitmask when supplied to the right inlet of the `bitor~` object, provided that the proper mode is set.

### `float bitmask`

Use a floating-point value as a bitmask

In right inlet: A floating-point value can be used as a bitmask when supplied to the right inlet of the `bitor~` object, provided that the proper mode is set.

### `bits bitmask (32 ones or zeros)`

In left inlet: The word `bits`, followed by a list containing 32 ones or zeros, specifies a bitmask to be used by `bitor~`

In left inlet: The word `bits`, followed by a list containing 32 ones or zeros, specifies a bitmask to be used by `bitor~`. Alternately, a bitmask value can be set by using an int value in the right inlet.

### `signal`

Function depends on inlet

In left inlet: The floating-point signal is compared, in binary form, with the floating-point signal in the right inlet. The signal can be treated as either a floating-point signal or as an integer. In right inlet: The floating-point signal to be compared with the signal in the left inlet. The signal can be treated as either a floating-point signal or as an integer. The raw floating-point signal bit values are expressed in the following form: <1 sign bit> <8 exponent bits> <23 mantissa bits>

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

## Attributes

### mode `(int, get/set)`

*Mode*

Processing mode for floating signal/floating-point values

Specifies whether the floating-point signal or floating-point value will be processed as a raw 32-bit floating-point value or converted to an integer value for bit inversion. The modes of operation are listed below. 0 - Treat both floating-point signal inputs as raw 32-bit values (default). 1 - Convert both floating-point signal inputs to integer values. 2 - Treat the floating-point signal in the left inlet as a raw 32-bit value and treat the value in the right inlet as an integer. 3 - Convert the floating-point signal in the left inlet to an integer and treat the right input as a raw 32-bit value. Note: If you convert the floating-point signal input to an integer and then convert it back, the resulting floating-point value will retain only 24 bits of integer resolution.

## See Also

- [bitshift~](bitshift~.md)
- [bitand~](bitand~.md)
- [bitxor~](bitxor~.md)
- [bitnot~](bitnot~.md)
