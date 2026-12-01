# frame~

**Module:** msp · **Category:** FFT

> Output a list as an FFT frame or a signal vector

The `frame~` object is similar to the MSP `sig~` object, but it provides a way to output lists inside a patcher loaded by the `pfft~` object or to provide signal vector information outside of the `pfft~` domain.

**Tags:** TEXT_HERE

## Inlets

- **0** (list): a list of floating point values

## Outlets

- **0** (signal): output frame
  The list input to the `frame~` object is output as a signal vector. You can use the `framesnap~` object to convert the signal vector to a list of number values.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int signal-vector-value`

Integer input

An integer sent to the `frame~` object will cause a signal vector containing that value to be sent out the object's outlet.

### `float signal-vector-value`

Floating point input

A floating point number sent to the `frame~` object will cause a signal vector containing that value to be sent out the object's outlet.

### `list signal-vector-value`

Input list

A list of integers or floating point numbers sent to the `frame~` object will cause a signal vector containing those values to be sent out the object's outlet.

### `anything signal-vector-value`

Anything

Any integer, floating point number, or list sent to the `frame~` object will cause a signal vector containing the value(s) to be sent out the object's outlet.

### `fill frame-value`

Specify a value for unset list values

By default, the `frame~` object sets all unspecified frame values to 0. The word `fill`, followed by an integer or floating point value, will set all unspecified frame values to that amount.

### `mirror mirroring`

Mirror all frame values around the Nyquist frequency

By default, the `frame~` object sets all frame values above the Nyquist frequency to 0. When used in conjunction with a `pfft~` object set to full spectrum mode, the message `mirror 1` will enable mirroring all frame values.

## See Also

- [cartopol](cartopol.md)
- [cartopol~](cartopol~.md)
- [fft~](fft~.md)
- [fftin~](fftin~.md)
- [fftinfo~](fftinfo~.md)
- [fftout~](fftout~.md)
- [frameaccum~](frameaccum~.md)
- [framedelta~](framedelta~.md)
- [framesnap~](framesnap~.md)
- [ifft~](ifft~.md)
- [in](in.md)
- [out](out.md)
- [poltocar](poltocar.md)
- [poltocar~](poltocar~.md)
- [vectral~](vectral~.md)
