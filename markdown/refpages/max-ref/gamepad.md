# gamepad

> Report gamepad controller events

Tracks and outputs the button, joystick, trigger, and sensor events from all connected gamepad controllers. Send a device control messages for haptic feedback rumble events and device led color with the senddevice message. The gamepad object is a lightweight wrapper for the Simple DirectMedia Layer 2.0 Library's gamepad implementation.

As gamepad controllers generate events they are output in the form `event_type` *value*. Possible events are: `axis_left_x` `axis_left_y` `axis_right_x` `axis_right_y` `axis_left_trigger` `axis_right_trigger` `button_a` `button_b` `button_x` `button_y` `button_dpad_up` `button_dpad_down` `button_dpad_left` `button_dpad_right` `button_left_shoulder` `button_right_shoulder` `button_left_stick` `button_right_stick` `button_start` `button_back` `button_guide` `button_misc1` `button_touchpad` `sensor_gyro` `sensor_accel` `touchpad_up` `touchpad_down` `touchpad_motion`

**Tags:** Max, Interaction

## Inlets

- **0** (message): control messages
  Send a device control messages for haptic feedback rumble events and device led color with the senddevice message.

## Outlets

- **0** (list): event message
- **1** (list): device info for event (*instance_id* *device_index* *controller_name* *controller_type*)
  As gamepad controllers generate events, the info for the event is output as a list of the form *instance_id* *device_index* *controller_name* *controller_type*
- **2** (message): dumpoutlet

## Messages

### `addmapping mapping_text`

Add SDL controller mapping from a symbol

Add SDL controller mapping from a symbol. You can find example controller mappings from the excellent [SDL_GameControllerDB](https://github.com/mdqinc/SDL_GameControllerDB) community database.

### `addmappingfile filename`

Add SDL controller mappings from a file

Add SDL controller mappings from a file such as gamecontrollerdb.txt from the excellent [SDL_GameControllerDB](https://github.com/mdqinc/SDL_GameControllerDB) community database. If you place a file named "gamecontrollerdb.txt" in the Max search path, gamepad will load the mapping file prior initializing SDL with the first gamepad instance created. This can work better for certain controllers than loading the mapping file after creation.

### `senddevice Device ID Message Value`

Send a device control messages for haptic feedback rumble events and device led color

The word `senddevice` followed by a number indicating the logical device ID will send the following message on to that device. If the device index is negative, the following message is sent to all devices. Possible messages are `led`, `rumble`, and `rumbletriggers`. The `led` message is followed by *red*, *green* and *blue* values in the range 0-1. The `rumble` message is followed by *low* *high* and *duration* values, where *low* represents the low frequency rumble amount in the range 0-1, *high* represents the high frequency rumble amount in the range 0-1, and *duration* is in milliseconds. The `rumbletriggers` message is followed by *left* *right* and *duration* values, where *left* represents the left trigger rumble amount in the range 0-1, *right* represents toe right trigger rumble amount in the range 0-1, and *duration* is in milliseconds.

### `sendinstance Instance ID Message Value`

Send a device control messages for haptic feedback rumble events and device led color

The `sendinstance` message has the same functionality of the `senddevice` message, but referenced using the unique gamepad instance id rather than the logical device ID.

## Attributes

### interval `(float, get/set)`

Global polling interval (ms)

The global polling interval sets the rate at which the incoming gamepad controller event queue is being serviced. The default is 5 milliseconds. Changing this attribute will change it for all gamepad controller objects in all patches.

### rawdata `(int, get/set)`

*Raw Data*

Raw Data

Output raw SDL joystick data, rather than gamepad mapped data. This can be helpful for generating a device mapping, or diagnosing gamepad device mapping issues. Changing this attribute will change it for all gamepad controller objects in all patches.

## See Also

- [hi](hi.md)
- [key](key.md)
- [keyup](keyup.md)
