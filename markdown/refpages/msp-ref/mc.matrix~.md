# mc.matrix~

**Module:** msp · **Category:** MSP Routing, Multichannel

> Signal routing and mixing matrix (multichannel)

`matrix~` is an array of signal connectors and mixers (adders). It can have any number of inlets and outlets. Signals entering at each inlet can be routed to one or more of the outlets, with a variable amount of gain. If an outlet is connected to more than one inlet, its output signal is the sum of the signals from the inlets. When the `matrix~` object is created as `mcs.matrix~` all of its signal inlets are combined into a single multichannel inlet and all of its signal outlets are combined into a single multichannel outlet. The behavior of `mcs.matrix~` is otherwise identical to `matrix~`.

Connections between inputs and outputs can have their own gains, and each connection can include a ramp time to avoid clicks.

**Tags:** MSP, MSP Routing

## Inlets

- **0** (signal): Input 0, connect (list), disconnect (list)
- **1** (signal): Input 1

## Outlets

- **0** (signal): Output 0
- **1** (signal): Output 1
- **2** (list): Inlets Outlets Gains

## Arguments

### inlets `int`

Number of inlets

The first argument specifies the number of inlets.

### outlets `int`

Number of outlets

The second argument specifies the number of outlets.

### default-connect-gain `float` *(optional)*

Default gain for connections

If a float value is provided as a third argument, it sets a default gain to be used for the `connect` message when a gain argument to `connect` is not supplied.

## Messages

### `list inlet-to-outlet indices`

Connect inlets and outlets

In left inlet: A list of three numbers connects inlets and outlets. The first number specifies the inlet, the second number specifies the outlet. If the third number is 0, the inlet is disconnected from the outlet. If the third number is non-zero it is interprted as a gain for the connection between the input and output. Note: To specify the gain of individual connections, you must use three-element list messages rather than the `connect` message. Connections formed with the `connect` message always have a gain specified by the third argument initially given to the `matrix~` object. However, subsequent list messages can alter the gain of connections formed with the `connect` message. The addition of an optional fourth element to the list message can be used to specify a ramp time, in milliseconds, for the individual connection. Example: `1 2.8 500` would connect the first inlet to the second outlet and specify a gain of.8 and a ramp time of.5 seconds).

### `clear`

Remove all connections

In left inlet: The word `clear` removes all connections.

### `connect inlet-to-outlet indices`

Connect an inlet to an outlet

In left inlet: The word `connect`, followed by one or more ints, will connect any inlet specified by the first int to the outlet or outlets specified by the remaining ints in the list. Inlets and outlets are numbered from left to right, starting at zero. For example, the message `connect 0 0 1` would connect the first inlet from the left to the leftmost outlet and the second outlet from the left. If the last item in the list is a float, it will set the gain for all specified connections.

### `dictionary dict-name`

Configure the state of `matrix~` with a dictionary

The `matrix~` object can receive dictionaries to configure its state. When receiving a dictionary, all previous connections are cleared and replaced by the connections in the dictionary. You can also set some attributes with a dictionary, including the default gain and ramp time.

### `disconnect inlet-to-outlet indices`

Disconnect an inlet from outlets

In left inlet: The word `disconnect`, followed by one or more ints, will disconnect any inlet specified by the first int to the outlet or outlets specified by the remaining ints in the list.

### `dump`

Send connection information out the right outlet

In left inlet: The word `dump` causes the current state of all `matrix~` object connections to be sent out the rightmost outlet of the object in the form of a list for each connection. The list consists of two numbers which specify the inlet and outlet, followed by a float which specifies the gain for the connection. Note that the current gains are not necessarily the same as the target gains of all `matrix~` object connections, since a connection's gain can ramp to its new target over time.

### `dumpconnections`

Send connections out the right outlet as a dictionary

In left inlet: The word `dumpconnections` causes the current contents of the `matrix~` object to be sent out the rightmost outlet of the object as a dictionary.

### `dumptarget`

Send target state information out the right outlet

In left inlet: The word `dumptarget` causes the target state of all `matrix~` object connections to be sent out the rightmost outlet of the object in the form of a list for each connection. The list consists of two numbers which specify the inlet and outlet, followed by a float which specifies the target gain for the connection. Note that the target gains are not necessarily the same as the current gains, which can be accessed with the `dump` message.

### `print`

Print a connection list to the Max Console

In left inlet: The word `print` causes the current state of all `matrix~` object connections to be printed in the Max Console in the form of a list for each connection. The list consists of two numbers which specify the inlet and outlet, followed by a float which specifies the gain for the connection.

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

### exclusive `(int, get/set)`

*Exclusive Connections*

Exclusive Connections

The `exclusive` attribute controls whether multiple connections from a single input or to a single output are permitted.

Values:
- `Off` — No connection restrictions
- `Inputs` — Multiple connections from the same input are prevented
- `Outputs` — Multiple connections to the same output are prevented
- `Inputs + Outputs` — Multiple connections from the same input *and* multiple connections to the same outlet are prevented.

### ramp `(float, get/set)`

*Ramp Time (ms)*

Ramp Time (ms)

Sets the ramp time in milliseconds, switching signals without creating audible clicks.

## See Also

- [crosspatch](crosspatch.md)
- [gate~](gate~.md)
- [mcs.matrix~](mcs.matrix~.md)
- [matrix](matrix.md)
- [matrixctrl](matrixctrl.md)
- [receive~](receive~.md)
- [router](router.md)
- [selector~](selector~.md)
- [send~](send~.md)
