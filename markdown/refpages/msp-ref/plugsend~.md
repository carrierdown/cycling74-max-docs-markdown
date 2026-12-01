# plugsend~

**Module:** msp · **Category:** MSP Plug-ins

> Send audio to another plug-in

**The use of the `plugsend~` and `plugreceive~` objects to pass audio between Max for Live devices is not supported.** The `plugsend~` and `plugreceive~` objects are used to send audio signals from one pluggo plug-in to another. They are used in the implementation of the PluggoBus feature of many of the plug-ins included with pluggo.

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0** (signal): Send To `plugreceive~`

## Arguments

### object-name `symbol`

Name the object

Gives the `plugsend~` object a name used for connecting with other `plugsend~` and `plugreceive~` objects.

## Messages

### `signal`

Receive information to `plugreceive~` objects

The input to the `plugsend~` object is mixed with other `plugsend~` objects, which can be in the same plug-in or a different plug-in, and is then sent out the signal outlets of any connected `plugreceive~` objects.

## See Also

- [plugreceive~](plugreceive~.md)
