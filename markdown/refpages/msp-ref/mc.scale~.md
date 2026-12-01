# mc.scale~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Map an input range of signal values to an output range (multichannel)

Use the `scale~` object to map an input range of signal values to an output range. The ranges can be specified with hi and lo reversed for inverted mapping. If specified, the mapping can also be exponential.

**Tags:** MSP, math

## Inlets

- **0** (signal): (signal) value to be scaled
- **1** (signal/float): (signal/float) low input value
- **2** (signal/float): (signal/float) high input value
- **3** (signal/float): (signal/float) low output value
- **4** (signal/float): (signal/float) high output value
- **5** (signal/float): (signal/float) exponential base value

## Outlets

- **0** (signal): (signal) scaled output value

## Arguments

### minimum-in-value `number`

Minimum input value

The first argument is the minimum input value used in the scaling operation.

### maximum-in-value `number`

Maximum input value

The second argument is the maximum input value used in the scaling operation.

### minimum-out-value `number`

Minimum output value

The third argument is the minimum output value used in the scaling operation.

### maximum-out-value `number`

Maximum output value

The fourth argument is the maximum output value used in the scaling operation.

### scaling-curve `float` *(optional)*

Scaling curve

This optional fifth argument specifies the nature of the scaling curve. This argument must be a floating-point number greater than 1., with larger values leading to steeper exponential curves. In classic mode a typical value for this argument is 1.06 and the number is converted according to the following expression: (out_high-out_low >= 0) ? (out_low + (out_high-out_low) * ( (out_high - out_low) * exp(-1*(in_high-in_low)*log(power)) * exp(x*log(power)))): (-1) * ( out_low + (out_high-out_low) * ( (out_high - out_low) * exp(-1*(in_high-in_low)*log(power)) * exp(x*log(power)))) In non- classic (modern) mode the value for the scaling curve must be higher than 0. and is converted according to the following expression: ((x-in_low)/(in_high-in_low) == 0) ? out_low: (((x-in_low)/(in_high-in_low)) > 0) ? (out_low + (out_high-out_low) * ((x-in_low)/(in_high-in_low))^exp): ( out_low + (out_high-out_low) * -((((-x+in_low)/(in_high-in_low)))^(exp))) Note that prior to Max 6.0.4 the exponent was inverted. Thus, if you gave it an exponent of 2 the object behaved like it had an exponent of 0.5, and if you gave it an exponent of 0.5 it behaved like it had an exponent of 2. Patches from versions prior to 6.0.4 may require updating to work properly.

## Messages

### `int input`

Function depends on inlet

In second inlet: Sets the low input value. In third inlet: Sets the high input value. In fourth inlet: Sets the low output value. In fifth inlet: Sets the high output value. In sixth inlet: Sets the scaling curve value as described in the object arguments section.

### `float input`

Function depends on inlet

In second inlet: Sets the low input value. In third inlet: Sets the high input value. In fourth inlet: Sets the low output value. In fifth inlet: Sets the high output value. In sixth inlet: Sets the scaling curve value as described in the object arguments section.

### `signal`

Scale incoming signal values

In left inlet: The incoming signal values are scaled according to the mapping provided by the arguments or values received in the other inlets.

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

### classic `(int, get/set)`

*Classic Exponential Compatibility Mode*

Backward compatibility mode

Classic mode uses exponential function that is backward compatible with old IRCAM patchers.

Values:
- `Off`
- `On`
- `Off + Inverse`

## See Also

- [scale](scale.md)
- [clip](clip.md)
- [clip~](clip~.md)
