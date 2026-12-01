# repl

> Send, receive and output Max Console commands

The `repl` object creates a named destination ("target") for commands you type into the Max Console window, creating a way to control patchers with a command line interface. (REPL is an acronym for Read Evaluate Print Loop.) Targets are either global -- receiving commands from any Max Console window -- or local to the patcher for which a Max Console is in the right sidebar. You can send a response to a command back to the user by sending any message to the inlet of `repl`. You can also use `repl` as a way to evalate commands as if they were typed into the Max Console window as well as print to the console.

**Tags:** TEXT_HERE

## Inlets

- **0**: Evaluate and/or Print Messages to the Max Console
  If the `print` attribute is enabled, any message received is echoed to the Max Console window labeled with the target name as the source. If the `exec` attribute is enabled, any message is evaluated as if it were typed into the Max Console.
- **1**:

## Outlets

- **0**: Message to Target
  The left outlet reports the command the user typed into the Max Console destined for the named target.
- **1**: Target Name + Message
  The right outlet precedes the command the user typed into the Max console with the target name the user typed to begin the command. The `repl` object will report any command whose target name either matches exactly or starts with the same name followed by a period and any additional text. For example, a `repl` object with a target name `bob` will match commands beginning with `bob` as well as `bob.vxq` or `bob.e930`.
- **2**: Command Result
  Any result of evaluating a command when the `mirror` attribute is enabled. For more information see the `mirror` attribute.

## Arguments

### OBJARG_NAME `OBJARG_TYPE` *(optional)*

Target Name

If an argument is supplied it is assigned to the target name. A unique generated name will be used by default.

## Messages

### `anything any message`

Evaluate and/or Print Messages to the Max Console

If the `print` attribute is enabled, any message received is echoed to the Max Console window labeled with the target name as the source. If the `exec` attribute is enabled, any message received is evalulated as if it were typed into the Max Console.

### `array name`

Evaluate and/or Print Contents to the Max Console

When an array is sent to the inlet of `repl`, its contents will be printed and/or evaluated according to the current state of the `print` and `exec` attributes. Elements of the array that are strings, symbols, or numbers will be evaluated or printed. Array elements are handled in ascending order by index.

### `string name`

Evaluate and/or Print Text to the Max Console

When a string is sent to the inlet of `repl`, its text will be printed and/or evaluated according to the current state of the `print` and `exec` attributes

## Attributes

### defer `(int, get/set)`

*Defer Commands*

Defer Commands

TEXT_HERE

Default: `0`

### exec `(int, get/set)`

*Execute Commands*

Execute Commands

TEXT_HERE

Default: `0`

### global `(int, get/set)`

*Target is Global*

Target is Global

When the `global` attribute is 1, the `repl` object is available as a target in any Max Console window. When `global` is 0, the object is only available as a target in the patcher whose Max Console is open in the right sidebar.

Default: `0`

### mirror `(int, get/set)`

*Output Command Result*

Output Command Result

When `mirror` is enabled, any result generated from evaluating a message sent to the `repl` inlet will be echoed to the right outlet. Sending an expression to the `js` target or a `.js` sub-target of a `v8` object will typically cause a result although that result may be equal to `undefined`. For example, if both `mirror` and `exec` are enabled, sending `js 3 + 4` to `repl` will cause `7` to be sent out the right outlet. If `js let x = 3 + 4` is sent to `repl`, `undefined` will be sent out the right outlet, because assigning a value to a variable has an undefined result in JavaScript.

Default: `0`

### name `(symbol, get/set)`

*Target Name*

Target Name

The name of the target; users must precede a message with this name or the name followed by a period and additional text.

### print `(int, get/set)`

*Print Commands*

Print Commands

When `print` is enabled, any message received by `repl` will be posted to the Max Console preceded by the value of the `name` attribute. You can use this to simulate "responses" to user commands received by `repl`.

Default: `1`

## See Also

- [repl](repl.md)
- [console](console.md)
