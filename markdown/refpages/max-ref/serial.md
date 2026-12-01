# serial

**Module:** max · **Category:** Devices

> Send and receive from a serial port

The `serial` object works only with ports and devices supported by the standard serial driver. It does not work with USB ports and devices, unless a USB to Serial adaptor is connected.

**Tags:** Max, Devices

## Inlets

- **0**: int, list Send Chars, bang Polls Output

## Outlets

- **0**: Output As Integer Characters
- **1**: Status Signals

## Arguments

### port `symbol` *(optional)*

Serial port

Specifies the serial port to be used by the `serial` object. If alphabetic shortcuts (a-z) are used, `a` specifies the first logical serial port in the computer, and `b`- `z` are used to specify additional ports.

### portname `symbol`

Serial port name

If actual portnames are used, the symbol is the name given by the Operating System to your port. The `print` to the `serial` object can be used to create a list of available portnames and alphabetic shortcuts. If the port chosen is currently in use or unavailable when the `serial` object is instantiated, an error message will be displayed and the object will not function. If no port is specified, the default port is `a`.

### rate `int` *(optional)*

Baud rate

An optional argument may be used after the port name or alphabetic shortcut to specify the baud rate of the serial port (the default rate is 4800 baud). Any value is allowable (although not all ports can be set to all baud rates). Some common rates are 300, 600, 1200, 1800, 2400, 3600, 7200, 9600, 19200, 38400, 57600 and 115200.

### data `int` *(optional)*

Data bits

After the baud rate, the next arguments specifies the number of data bits for the serial port (the default is 8 data bits). Other possible values are 5, 6 and 7.

### stop `int` *(optional)*

Stop bits

The next argument specifies the number of stop bits for the serial port. The default is 1. Other possible values are 1.5 (Windows only) and 2.

### parity `int or symbol` *(optional)*

Parity mode

The next argument specifies the parity for the serial port (the default is no parity, specified by `0` or `no`). Other possible values are `1` (odd), and `2` (even).

## Messages

### `bang`

Output received characters

Sends each character received on the serial port since the last `bang` message out the `serial` object's left outlet as an integer in the order that the characters were received. Before output data is sent, the message `read`, followed by a number specifying the number of bytes received is sent out the right outlet of the `serial` object.

### `int input`

Send a number

Sends the number out the serial port accessed by the `serial` object. Numbers outside the range 0-255 are wrapped to that range using a modulo operator. After the data is sent, the message `write`, followed by a number specifying the number of bytes sent is sent out the right outlet of the `serial` object.

### `float input`

Send a number

Converted to `int`.

### `list input`

Send numbers

Sends each number in the list out the serial port, in order. Numbers outside the range 0-255 are wrapped to that range using a modulo operator. After the data is sent, the message `write`, followed by a number specifying the number of bytes sent is sent out the right outlet of the `serial` object.

### `break`

Send a break command

Sends a break command to the serial port used by the `serial` object. After the break has completed, the message `break` is sent out the object's right outlet.

### `close`

Close the serial connection

Closes an open serial connection, permitting use of the serial port by other applications.

### `getport`

Report the current serial port

Sends the name or shortcut of the currently open serial port out the `serial` object's right outlet, prepended by the word `port`.

### `open`

Open a serial connection

Opens a new serial connection.

### `port port`

Set the serial port

The word port, followed by a symbol, specifies the serial port to be used by the object. If alphabetic shortcuts are used, a specifies the first logical serial port in the computer. b - z specify additional ports. If actual portnames are used, the symbol is the name given by the operating system to your port. See the `print` message for a way to list available portnames and alphabetic shortcuts. If the port chosen is currently in use or unavailable when the port message is sent, an error message will be displayed and the object will revert to its previously chosen port, or won't function if there was none.

### `print`

Print a list of serial ports

Sends a list of available serial ports to the Max Console, along with their alphabetic shortcuts. The message `port [portname] [portname]`... is also sent from the object's right outlet, with a list of available ports.

### `refresh`

Refresh the port list

Refreshes the list of known/available serial ports. See the `print` message for additional information.

### `reset`

Reset the serial port for Basic Stamp

(Mac only) Resets the currently open serial port using the Basic Stamp initialization sequence.

## Attributes

### asyncread `(int, get/set)`

*Read Continuously in Background*

Read Continuously in Background

By default (`0`= Off), the object only reads from the serial port when a `bang` arrives, or if `poll` is enabled. When enabled (`1`= On), reading is performed regularly in the background, and a `bang` message (or polling) will cause the asynchronously read bytes to be output.

Default: `0`

### autoopen `(int, get/set)`

*Automatically Open Port?*

Auto-open flag

Toggles automatically opening the serial port.

### baud `(int, get/set)`

*Baud Rate*

Baud rate

Specifies the baud rate of the serial port (the default rate is 4800 baud). Any value is allowable (although not all ports can be set to all baud rates). Some common rates are 300, 600, 1200, 1800, 2400, 3600, 7200, 9600, 19200, 38400, 57600 and 115200.

### break_duration `(int, get/set)`

*Break Duration (microseconds)*

Break Duration (microseconds)

Specifies the duration of a break signal in microseconds (the default duration is 1ms, or 1000us). Some applications, such as DMX, require break durations in a particular range when marking frames.

Default: `1000`

### bufsize `(int, get/set)`

*Serial Buffer Size*

Input buffer size

Sets the input buffer size used by the `serial` object. The default buffer size is 2048.

### chunk `(int, get/set)`

*Data Chunk Size*

Data list length

Sets the data chunk size (data list length) for output.

### databits `(int, get/set)`

*Data Bits*

Data bits

Sets the number of data bits (acceptable values are `5`, `6`, `7`, or `8`).

### defer `(int, get/set)`

*Defer Output*

Defer output

Defer output of messages to the lower priority main thread. Most applicable when using Overdrive.

Default: `1`

### drain `(int, get/set)`

*Drain Enable*

Drain enable flag

(Mac only) Toggles drain enable. When enabled, communication waits until all data has been transmitted to the terminal when writing. The default value is 0 (disabled).

### dtr `(int, get/set)`

*DTR Enable*

DTR (data terminal ready) enable

Enables or disables the DTR (data terminal ready) function of the serial port used by the `serial` object.

Default: `2`

Values:
- `off` — Disable DTR
- `on` — Enable DTR
- `default` — Use the connection default (do not change)

### parity `(int, get/set)`

*Parity*

Sets the parity for the port

Sets the parity for the port. Possible values are `0` (none), `1` (odd) and `2` (even).

### poll `(float, get/set)`

*Poll Enable/Interval*

Poll Enable/Interval

If non-zero, the value of this attribute determines the rate in milliseconds at which to poll for data. You may use this instead of connecting a `metro` to bang the `serial` object at a regular interval. When zero, the polling is disabled.

Default: `0.`

### postbreak_duration `(int, get/set)`

*Post-Break Duration (microseconds)*

Post-Break Duration (microseconds)

Specify the duration of the post-break 'mark' (also known as Mark After Break, or MAB) in microseconds. The default MAB is 0us (that is, there is no MAB). Some applications, such as DMX, require the MAB when marking the beginning of frames.

Default: `0`

### rts `(int, get/set)`

*RTS Enable*

RTS Enable

Enables or disables the RTS (Request To Send) line of the serial port used by the `serial` object. Note that this does not implement flow control.

Default: `2`

Values:
- `off` — Disable RTS
- `on` — Enable RTS
- `default` — Use the connection default (do not change)

### serport `(int, get/set)`

*Serial Port*

Serial Port

Used by the object Inspector only. Users should use the `port` message.

### stopbits `(int, get/set)`

*Stop Bits*

Stop bits

Sets the number of stop bits used when communicating with the serial port. Possible values are `1` (1 stop bit) or `2` (2 stop bits). On Windows, the values `15` and `1.5` can be used for 1.5 stop bits (not supported on macOS).

### xonxoff `(int, get/set)`

*Xon / Xoff Enable*

Xon/Xoff enable

Enables Xon/Xoff serial flow control.

Default: `2`

Values:
- `off` — Disable Xon/Xoff flow control.
- `on` — Enable Xon/Xoff flow control.
- `default` — Use the connection default (do not change)

## See Also

- [match](match.md)
- [spell](spell.md)
- [vdp](vdp.md)
