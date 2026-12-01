# mc.generate~

> Generate Values for a Range of Channels

The `mc.generate~` object allows signal-rate updating of MC Wrapper features such as `deviate`, `spread`, and `harmonic` as a trigger signal or parameter inputs change. One wrapper message is assigned as an operator.

**Tags:** MSP, MC

## Inlets

- **0** (multi-channel signal): Trigger Input
  A connected input signal triggers a new calculation of the current operator when the value goes from zero to non-zero.
- **1** (multi-channel signal, float): Parameter 1 Value
  A signal or float supplies the first parameter of the current operator.
- **2** (multi-channel signal, float): Parameter 2 Value
  A signal or float supplies the second parameter of the current operator.
- **3** (multi-channel signal, float): Parameter 3 Value
  A signal or float supplies the third (optional) parameter of the current operator.

## Outlets

- **0** (multi-channel signal): Output
  The signals containing the values of the current operator's calculation.

## Arguments

### initial-parameter-1 `float` *(optional)*

Initial value for parameter 1

### initial-parameter-2 `float` *(optional)*

Initial value for parameter 2

### initial-parameter-3 `float` *(optional)*

Initial value for parameter 3

## Messages

### `int ARG_NAME_0`

Set parameter values

Converted to float

### `float ARG_NAME_0`

Set parameter values

A number in the second inlet sets value of the first parameter. A number in the third inlet sets the value of the second parameter. A number in the right inlet sets the third parameter.

### `signal`

Inputs

A signal in the left inlet triggers a calculation of the current operator. Signals in the other three inlets set parameter values.

## Attributes

### chans `(int, get/set)`

*Output Channels*

Output Channels

The `chans` attribute sets the number of channels in the output multi-channel signal. If the `chans` attribute is changed while the audio is on, the number of channels will change when the audio is restarted.

### op `(symbol, get/set)`

*Generator Operator*

Generator Operator

Use `op` to select the operator used to generate values. Possible values are `deviate`, `increment`, `spread`, `spreadinclusive`, `spreadexclusive`, `spreadincludesecond`, `spreadincludefirst`, `harmonic`, `subharmonic`, `exponential`, `scaledexponential`, and `decide`. For information on these operators, see the [MC Wrapper Messages](mc_messages_to_wrapper) guide.

Values:
- `decide` — TEXT_HERE
- `deviate` — TEXT_HERE
- `ease.in_back` — TEXT_HERE
- `ease.in_bounce` — TEXT_HERE
- `ease.in_circular` — TEXT_HERE
- `ease.in_cubic` — TEXT_HERE
- `ease.in_elastic` — TEXT_HERE
- `ease.in_exponential` — TEXT_HERE
- `ease.in_out_back` — TEXT_HERE
- `ease.in_out_bounce` — TEXT_HERE
- `ease.in_out_circular` — TEXT_HERE
- `ease.in_out_cubic` — TEXT_HERE
- `ease.in_out_elastic` — TEXT_HERE
- `ease.in_out_exponential` — TEXT_HERE
- `ease.in_out_quadratic` — TEXT_HERE
- `ease.in_out_quartic` — TEXT_HERE
- `ease.in_out_quintic` — TEXT_HERE
- `ease.in_out_sine` — TEXT_HERE
- `ease.in_quadratic` — TEXT_HERE
- `ease.in_quartic` — TEXT_HERE
- `ease.in_quintic` — TEXT_HERE
- `ease.in_sine` — TEXT_HERE
- `ease.linear` — TEXT_HERE
- `ease.out_back` — TEXT_HERE
- `ease.out_bounce` — TEXT_HERE
- `ease.out_circular` — TEXT_HERE
- `ease.out_cubic` — TEXT_HERE
- `ease.out_elastic` — TEXT_HERE
- `ease.out_quadratic` — TEXT_HERE
- `ease.out_quartic` — TEXT_HERE
- `ease.out_quintic` — TEXT_HERE
- `ease.out_sine` — TEXT_HERE
- `exponential` — TEXT_HERE
- `harmonic` — TEXT_HERE
- `increment` — TEXT_HERE
- `randomrange` — TEXT_HERE
- `scaledexponential` — TEXT_HERE
- `smoothstep` — TEXT_HERE
- `spread` — TEXT_HERE
- `spreadexclusive` — TEXT_HERE
- `spreadincludefirst` — TEXT_HERE
- `spreadincludesecond` — TEXT_HERE
- `spreadinclusive` — TEXT_HERE
- `subharmonic` — TEXT_HERE

### p1 `(float, get/set)`

*Parameter 1 Value*

Parameter 1 Value

Sets the value of the first operator parameter

### p2 `(float, get/set)`

*Parameter 2 Value*

Parameter 2 Value

Sets the value of the second operator parameter

### p3 `(float, get/set)`

*Parameter 3 Value*

Parameter 3 Value

Sets the value of the third operator parameter

### ramptime `(float, get/set)`

*Ramp Time in Milliseconds*

Ramp Time in Milliseconds

If the `ramptime` attribute is zero, the values of new operator calculations are output immediately and will be discontinuous with previous values. A non-zero `ramptime` specifies the number of milliseconds for the output signals to ramp to the newly calculated values.	The new values are effectively delayed	by the ramp time.
