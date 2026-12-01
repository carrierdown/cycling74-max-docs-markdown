# jit.proxy

**Module:** jit · **Category:** Jitter Utilities

> Proxy a Jitter object.

`jit.proxy` proxies named Jitter objects. When an object is proxied, `jit.proxy` will forward any messages it receives to that object and output messages that return values such as the attribute 'get' messages.

**Tags:** TEXT_HERE

## Inlets

- **0**:

## Outlets

- **0**:
- **1**:

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Sends bang on to the proxied object

TEXT_HERE

### `int`

Sends int on to the proxied object

TEXT_HERE

### `float`

Sends float on to the proxied object

TEXT_HERE

### `list`

Sends a list on to the proxied object

TEXT_HERE

### `anything`

Sends any message on to the proxied object

Sends any message on to the proxied object. Attribute 'get' messages (e.g. getcolor, etc.) will return values out the left-most outlet.

### `send`

Send any message or attribute to the proxied object

When using `jit.proxy` from javascript the `send` message allows for sending any message or attribute to the proxied object, and retrieving the returned value.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### class `(symbol, get/set)`

*Class Name*

Class name of proxied object

The `class` attribute is not settable. However, you can retrieve the class name of the proxied object be sending the `getclass` message to the left inlet of `jit.proxy`. The class name will then be sent out the right outlet of `jit.proxy`.

### name `(symbol, get/set)`

*Name*

Name of the object to be proxied

The name of the object to be proxied.
