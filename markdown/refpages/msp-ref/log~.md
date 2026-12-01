# log~

**Module:** msp · **Category:** MSP Operators

> Logarithm of a signal

Use the `log~` object to output a signal composed of the logarithms of its input values. You can specify the logarithmic base.

**Tags:** MSP, MSP Operators

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): Base

## Outlets

- **0** (signal): (signal) log of Input to Base

## Arguments

### logarithmic-base `number` *(optional)*

Logarithmic base

Sets the base of the logarithm. The default value is 0.

## Messages

### `float logarithmic-base`

Set the base of the logarithm

In right inlet: Sets the base of the logarithm. The default is 0, which is equivalent to the natural logarithm (log to the base e, or 2.71828182). log to the base of 1 is always 0.

### `signal`

Signal input to be evaluated

In left inlet: `log~` sends out a signal that is the logarithm of the input signal, to the base specified by the typed-in argument or the value most recently received in the right inlet. If a value in the signal is less than or equal to 0, `log~` sends out a value of 0.00000001.

## See Also

- [pow~](pow~.md)
- [curve~](curve~.md)
- [sqrt~](sqrt~.md)
