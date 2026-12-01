# mc.snowfall~

**Category:** Multichannel

> Phasor-Driven Particle (multichannel)

The `snowfall~` object controls a multi-dimensional particle as one or more audio ramps whose lifetime is triggered and controlled by an input phasor ramp from 0 to 1. The object will typically be used within a larger system of quasi-independent particles using the MC Wrapper as `mc.snowfall~`.

**Tags:** MSP

## Inlets

- **0** (signal): Phasor Input
  The start of a phasor ramp causes the particle to start its output signal ramps. Typically the particle output will end when the input ramp resets to zero.

## Outlets

- **0** (signal): Particle Output
  The particle's output ramp signals (up to 4, as determined by the value of the `dimensions` attribute) begin when an input phasor starts; their evolution is controlled by the various attributes of `snowfall~`.

## Arguments

### dimenions `int` *(optional)*

Dimensions

Sets the number of dimensions (1 - 4) which determines the number of signal outputs. The default value is 1.

## Messages

### `signal`

Phasor Input

The start of a phasor ramp causes the particle to start its output signal ramps. Typically the particle output will end when the input ramp resets to zero.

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

### boundarymode `(int, get/set)`

*Boundary Mode*

Boundary Mode

The `boundarymode` attribute controls what happens when the particle output value reaches the current `minimum` or `maximum`. It is global for all dimensions.

Values:
- `bounce` — Bounce Mode
- `end` — End Mode
- `wrap` — Wrap Mode
- `clip` — Clip Mode

### dimensions `(int, get/set)`

Dimensions

Sets the number of dimensions (1 - 4) which determines the number of signal outputs. The default value is 1. The `dimensions` attribute cannot be changed after the object is created. It can be set via an argument or typed-in attribute.

### direction `(float, size 4, get/set)`

*Initial Direction / Velocity*

Direction / Velocity

`direction` contains up to four values, one for each dimension. When a particle starts, the `direction` attribute determines the velocity of movement. The value is expressed in units per second. For example, when `direction` is set to 5 means, the output value will increase by 5 over one second. If the `direction` attribute is negative, the output value is likely to decrease over time. If the `direction` attribute is positive, the output value is likely to increase over time.

### directiondev `(float, size 4, get/set)`

*Direction Deviation*

Direction Deviation

`directiondev` contains up to four values, one for each dimension. Sets a random deviation around the value of `direction` used in setting the particle velocity and direction.

### endmode `(int, get/set)`

*End Mode*

End Mode

Sets the behavior when the particle ends, either as a result of hitting a max or min boundary or when the input signal resets or goes to zero.

Values:
- `End Value` — Set to end value
- `Current Value` — Remain at current value

### endvalue `(float, size 4, get/set)`

*End Value*

End Output Value

`endvalue` contains up to four values, one for each dimension. Sets the value to output when a particle's life ends.

### energyramp `(float, size 4, get/set)`

*Input Energy Factor*

Energy Ramp Factor

`energyramp` contains up to four values, one for each dimension. The `energyramp` multiplies the incoming 0 - 1 ramp signal value as part of the particle calculation. If you do not want the particle to move faster as the input ramp value increases, set the `energyramp` to zero.

### initial `(float, size 4, get/set)`

*Initial Value*

Initial Value

`initial` contains up to four values, one for each dimension. Sets a starting output value for the particle.

### initialdev `(float, size 4, get/set)`

*Initial Value Deviation*

Initial Value Deviation

`initialdev` contains up to four values, one for each dimension. Sets a random deviation around the initial value used in choosing the starting output value.

### interval `(float, get/set)`

*Update Interval*

Update Interval

Set the time interval (in milliseconds) between new particle trajectory calculations.

### intervaldev `(float, get/set)`

*Interval Deviation*

Interval Deviation

Sets a random deviation around the value of `interval` used in choosing the update interval.

### max `(float, size 4, get/set)`

*Maximum*

Maximum

`max` contains up to four values, one for each dimension. Set's the particle's maximum boundary value. Once the particle reaches this value, its behavior is determined by the current setting of the `boundarymode` attribute.

### min `(float, size 4, get/set)`

*Minimum*

Minimum

`min` contains up to four values, one for each dimension. Set's the particle's minimum boundary value. Once the particle reaches this value, its behavior is determined by the current setting of the `boundarymode` attribute.

### scalemax `(float, size 4, get/set)`

*Scaling Maximum*

Scaling Maximum

`scalemin` contains up to four values, one for each dimension. Sets a scale factor for the particle's output value. The particle's value will always range between the scaling minimum and the scaling maximum.

### scalemin `(float, size 4, get/set)`

*Scaling Minimum*

Scaling Minimum

`scalemax` contains up to four values, one for each dimension. Sets a scale factor for the particle's output value. The particle's value will always be bettern the scaling minimum and the scaling maximum.

### squish `(float, size 4, get/set)`

*Boundary Damping Factor*

Boundary Damping Factor

`squish` contains up to four values, one for each dimension. When the `boundarymode` attribute is set to Bounce, the `squish` attribute multiplies the force of the particle's direction reversal.

### startmode `(int, get/set)`

*Start Mode*

Start Mode

TEXT_HERE

Values:
- `Initial Value` — TEXT_HERE
- `Current Value` — TEXT_HERE

### wanderprob `(float, size 4, get/set)`

*Reverse Direction Probability*

Reverse Direction Probability

`wanderprob` contains up to four values, one for each dimension. Sets the probability that at any particular update, the direction will reverse. Note that as the `interval` becomes smaller, the effect of the `wanderprob` increases.
