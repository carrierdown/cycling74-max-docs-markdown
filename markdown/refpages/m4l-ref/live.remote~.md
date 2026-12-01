# live.remote~

**Module:** m4l · **Category:** Live MSP Objects

> Realtime control of parameters in Ableton Live and Max for Live.

The `live.remote~` object allows you to remotely control parameters in Ableton Live and Max for Live in realtime. To understand more about Live's parameters, look up the DeviceParameter Object Class in the [Live Object Model](m4l/live_api_overview).

A parameter in Live and Max for Live is selected using `live.path` or `live.map` and its id is sent to the right inlet of `live.remote~`. An example path of a DeviceParameter is `live_set master_track mixer_device volume`. Alternatively, you can get the path to a parameter in Ableton Live's interface by right-clicking a parameter and selecting "Copy LOM Path" in the context-menu (available only in Ableton Live 12). Integer or float values are sent to the left inlet of `live.remote~`, as messages or as an audio signal. The values are applied sample-accurately (if sent by the audio thread of Max) with a constant latency of a single audio buffer. A parameter is disabled in Live while it is controlled by a `live.remote~`, just as if it were controlled by a Macro parameter (but without the green dot). This means that any parameter automation is disabled and the value in the Live set is not changed. Additionally, no undo steps are created. The envelopes remain active. To stop remote-controlling a device parameter and to re-enable it, send `id 0` to the right inlet of `live.remote~`.

**Tags:** Live

## Messages

### `float value`

Send a decimal value to the selected Live Parameter

A floating point number value received in the left inlet will be applied to the selected Live parameter (DeviceParameter Object), if any, at the beginning of the next audio buffer, or at the end of a pending ramp (see `smoothing`).

### `int value`

Send a value to the selected Live Parameter

An integer number value received in the left inlet will be applied to the selected Live parameter (DeviceParameter Object), if any, at the beginning of the next audio buffer, or at the end of a pending ramp (see `smoothing`).

### `list target-value delta-time`

Start a ramp

Start a ramp with a list of two floats, similar to the `line~` object. Sending in “1 500” means that the value 1 will be reached in 500 ms, starting at the current value. New ramps will always override the current ramp, so if you want to cut short a ramp, send another value.

### `signal`

Send signal values to the selected Live Parameter

Signal input values received in the left inlet will be applied to the selected parameter (DeviceParameter Object), if any, in realtime.

### `id parameter id`

Set the Live object using it's `id *nn*`

In right inlet: Sets the selected object. The message has no effect if the id is not a parameter (DeviceParameter Object).

### `getid`

Report the mapped object's id

The mapped object's id is sent from the outlet, preceded by the word `id`. If there is no mapped object, `id 0` will be sent.

## Attributes

### smoothing `(float, get/set)`

*Smoothing (ms)*

Smoothing (ms) downsamples the input signal

Set the ramp time that is used for each incoming event. This also performs a temporal downsampling of any signal you send in. For example, a smoothing value of 1 ms will sample the incoming signal every 1 ms and send ramp events which output a linear approximation of the signal. This attribute defaults to 1 ms.

### normalized `(int, set)`

*Normalized*

Automatically scale the input values to the parameter range

Toggles the `live.remote~` object's normalized mode, which automatically scales the input values to the target parameter range. When the normalized attribute is set to 1, sending a signal or values in the range 0 to 1 to `live.remote~` will automatically scale the values to the range of the receiving parameter. If the normalized attribute is set to 0, automatic scaling is disabled. You will need to provide values between the minimum and maximum of the parameter in order to control it.

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [Live Object Model](Live Object Model.md)
- [live.object](live.object.md)
- [live.observer](live.observer.md)
- [live.path](live.path.md)
- [live.modulate~](live.modulate~.md)
