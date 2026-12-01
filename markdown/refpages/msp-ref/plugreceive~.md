# plugreceive~

**Module:** msp · **Category:** MSP Plug-ins

> Receive audio from another plug-in

**The use of the `plugsend~` and `plugreceive~` objects to pass audio between Max for Live devices is not supported.** The `plugreceive~` and `plugsend~` objects were used to send audio signals from one pluggo plug-in to another. They were used in the implementation of the PluggoBus feature of many of the plug-ins included with pluggo.

**Tags:** MSP, MSP Plug-ins

## Inlets

- **0**: A Functionless Inlet

## Outlets

- **0** (signal): Receive From plugsend~

## Arguments

### object-name `symbol`

Name the object

Gives the `plugreceive~` object a name used for connecting with one or more `plugsend~` objects.

## Messages

### `set object-name`

Connect the `plugreceive~` object to named `plugsend~` object(s)

The word `set`, followed by a symbol naming a `plugsend~` object, connects the `plugreceive~` object to the specified `plugsend~` object(s), and the `plugreceive~` object's audio output becomes the input to the `plugsend~`. If the symbol doesn't name a `plugsend~` object, the audio output becomes zero.

### `signal`

Receive information from a `plugsend~` object

The input to the `plugreceive~` object comes from a `plugsend~` object to which it is currently connected. Initially, this will be a `plugsend~` having the same name as the `plugreceive~` object's argument.

## See Also

- [plugsend~](plugsend~.md)
