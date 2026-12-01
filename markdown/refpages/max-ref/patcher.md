# patcher

**Module:** max · **Category:** Control, Patching

> Create a subpatch within a patch

Creates patches within patches.

Take a patch contained within a single patcher window, place it within a `patcher` object, add `inlet` s and `outlet` s, and you can instantiate it as an object (or many copies of that object) capable of its own messaging, embedded within a larger patch. The number of inlets in a `patcher` object is determined by the number of `inlet` objects contained within its subpatch window. The messaging which the `patcher` object can handle depends upon the patch you embed within it. Double-clicking on a `patcher` object with the mouse opens the subpatcher in a new window.

**Tags:** Max, Control, Patching

## Inlets

- **0**:

## Arguments

### subpatch `symbol` *(optional)*

Subpatch name

The subpatch can be given a name by the argument, so that its name appears in the title bar of the subpatch window. The name in the title bar of the subpatch window is displayed in brackets to indicate that it is part of another file. If there is no argument typed in, the subpatch window is named [sub patch]. Different patcher objects that share the same name are still distinct subpatches, and do not share the same contents.

## Attributes

### accentcolor `(float, size 4, get/set)`

*Object Accent Color*

Object Accent Color

Sets the default accented background color for objects.

### assistshowspatchername `(int, get/set)`

*Assistance Shows Patcher Name*

Assistance Shows Patcher Name

If set to 0 (default) and an inlet or outlet object in the subpatcher has a comment, the patcher name is not shown. If there is no comment, it is shown. If the attribute is set to 1, the patcher name is always shown whether or not the inlet / outlet object has a comment.

Default: `0`

### bgcolor `(float, size 4, get/set)`

*Object Background Color*

Object Background Color

Sets the default background color for objects.

### bgfillcolor `(float, size 4, get/set)`

*Object Background Gradient*

Object Background Gradient

Sets the default gradient fill for objects.

### bottomtoolbarpinned `(int, get/set)`

*Pin Bottom Toolbar on Open*

Pin Bottom Toolbar on Open

Controls the display of the bottom toolbar when a file is opened. If set to "last saved", the toolbar will be shown only if it was visible when the patcher was saved. If set to "pin", the bottom toolbar will always be visible. If set to "unpin" the toolbar will always be invisible until the cursor moves over the bottom edge of the window.

Default: `0`

Values:
- `last saved` — Last saved
- `pin` — Pinned visible
- `unpin` — Unpinned

### boxanimatetime `(int32, get/set)`

*Box Animate Time*

Box Animate Time

Sets the time, in milliseconds, used for animation of object behavior in the patcher window.

Default: `200`

### bubble_bgcolor `(float, size 4, get/set)`

*Bubble Background Color*

Bubble Background Color

Sets the default background color for the comment object in bubble mode

### bubble_outlinecolor `(float, size 4, get/set)`

*Bubble Outline Color*

Bubble Outline Color

Sets the default outline color for the comment object in bubble mode

### clearcolor `(float, size 4, get/set)`

*Comment Background Color*

Comment Background Color

Sets the default background color for comment objects.

### cluebar `(int, get/set)`

*Show Clue Bar on Open*

Show Clue Bar on Open

Override the clue bar preference for this patcher

Default: `0`

Values:
- `Current Preference` — Use the current preference for showing the clue bar
- `Yes` — Always show the clue bar for this patcher
- `No` — Never show the clue bar for this patcher

### color `(float, size 4, get/set)`

*Object Color*

Object Color

Sets the default foreground color for objects.

### commentary `(symbol, get/set)`

*Sidebar Commentary URL*

Sidebar Commentary URL

TEXT_HERE

### defaultfocusbox `(symbol, get/set)`

*Default Focus Box*

Default Focus Box

The scripting name of the object that will receive keyboard focus when the patcher is first opened.

### description `(symbol, get/set)`

*Description*

Description

Sets a searchable description used by the database and documentation system.

### digest `(symbol, get/set)`

*Digest*

Digest

Sets a searchable short description used by the database and documentation system.

### editing_bgcolor `(float, size 4, get/set)`

*Unlocked Patcher Background Color*

Unlocked Background Color

Sets the patcher background color when the patcher is unlocked.

### elementcolor `(float, size 4, get/set)`

*Object Element Color*

Object Element Color

Sets the default border color for objects.

### enablehscroll `(int, get/set)`

*Show Horizontal Scrollbar*

Show Horizontal Scrollbar

If enabled, the horizontal scrollbar will appear when the patcher’s content width exceeds its window width.

Default: `1`

### enabletransparentbgwithtitlebar `(int, get/set)`

*Enable Transparent Patcher With Title Bar*

Enable Transparent Patcher With Title Bar

When set to 1, this enables patchers with locked and unlocked backgrounds set to 0% opacity to become fully transparent. Please note that you must change the opacity setting for the Locked Patcher Background Color, `locked_bgcolor`, and Unlocked Patcher Background Color, `editing_bgcolor`.

Default: `0`

### enablevscroll `(int, get/set)`

*Show Vertical Scrollbar*

Show Vertical Scrollbar

If enabled, the vertical scrollbar will appear when the patcher’s content height exceeds its window height.

Default: `1`

### filepath `(symbol, get)`

*File Path*

File Path

The patcher’s complete file location if saved (read-only).

### fontface `(int32, get/set)`

*Default Font Style*

Default Font Style

The default font style used for new text objects.

Values:
- `regular` — Regular font
- `bold` — Bold font
- `italic` — Italic font
- `bold italic` — Bold and italic font

### fontname `(symbol, get/set)`

*Default Font Name*

Default Font Name

Sets the default font used for new text objects.

### fontsize `(float, get/set)`

*Default Font Size*

Default Font Size

Sets the default font size used for new text objects.

Values:
- `8` — TEXT_HERE
- `9` — TEXT_HERE
- `10` — TEXT_HERE
- `11` — TEXT_HERE
- `12` — TEXT_HERE
- `13` — TEXT_HERE
- `14` — TEXT_HERE
- `16` — TEXT_HERE
- `18` — TEXT_HERE
- `20` — TEXT_HERE
- `24` — TEXT_HERE
- `30` — TEXT_HERE
- `36` — TEXT_HERE
- `48` — TEXT_HERE
- `64` — TEXT_HERE
- `72` — TEXT_HERE

### globalpatchername `(symbol, get/set)`

*Global Patcher Name*

Global Patcher Name

Sets the global name by which this patcher can be referred to by pattr objects (for more information, see the `pattrmarker` object).

### gridonopen `(int, get/set)`

*Show Grid on Open*

Show Grid on Open

If enabled, a grid will be displayed in the unlocked patcher background when the patcher is opened.

Default: `0`

### gridsize `(float, size 2, get/set)`

*Grid Size*

Grid Size

Sets the X and Y size of the grid in pixels.

Default: `15. 15.`

### gridsnaponopen `(int, get/set)`

*Snap to Grid on Open*

Snap to Grid on Open

If enabled, "Snap to Grid" will be on when the patcher is opened.

Default: `0`

### helpsidebarclosed `(int, get/set)`

*Help File Sidebar Closed*

Help File Sidebar Closed

If enabled, keep the sidebar closed when opening the help patcher. If the help patcher is tabbed then this must be applied to the root patcher of the help file.

### integercoordinates `(int, get/set)`

*Snap to Pixel*

Snap to Pixel

When `integercoordinates` is enabled, the position and size of all boxes will be rounded ("snapped") to integer values. This can ensure a consistent user interface appearance at any zoom level.

### isolateaudio `(int, get/set)`

*Isolate Start and Stop of Patcher Audio*

Isolate Start and Stop of Patcher Audio

If enabled, starting or stopping audio in this patcher will not affect the audio in other patcher windows.

### lefttoolbarpinned `(int, get/set)`

*Pin Left Toolbar on Open*

Pin Left Toolbar on Open

Controls the display of the left toolbar when a file is opened. If set to "last saved", the toolbar will be shown only if it was visible when the patcher was saved. If set to "pin", the left toolbar will always be visible. If set to "unpin" the toolbar will be invisible until the cursor moves over the left edge of the window.

Default: `0`

Values:
- `last saved` — TEXT_HERE
- `pin` — TEXT_HERE
- `unpin` — TEXT_HERE

### locked_bgcolor `(float, size 4, get/set)`

*Locked Patcher Background Color*

Locked Background Color

Sets the patcher background color when the patcher is locked.

### objectsnaponopen `(int, get/set)`

*Snap to Objects on Open*

Snap to Objects on Open

If enabled, "Snap to Objects" will be on when the patcher is opened

Default: `1`

### openinpresentation `(int, get/set)`

*Open in Presentation*

Open in Presentation

If enabled, the patcher opens in presentation mode.

Default: `0`

### openrect `(float, size 4, get/set)`

*Initial Window*

Fixed Initial Window Location

Sets the initial window position (horizontal offset/vertical offset/width/height) for the patcher window. If non-zero, changes to the patcher window's size or position will not be reflected when the file is saved.

### openrectmode `(int, get/set)`

*Initial Window Mode*

Initial Window Mode

TEXT_HERE

Values:
- `Window` — TEXT_HERE
- `bpatcher` — TEXT_HERE

### oscdefer `(int, get/set)`

*Defer OSC In This Patcher*

Defer OSC In This Patcher

Turn this on to output received OSC in the low-priority queue in this patcher.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `On` — TEXT_HERE
- `Off` — TEXT_HERE

### oscparamenableddefault `(int, get/set)`

*OSC Enabled Default*

OSC Enabled Default

Enable / disable OSC for parameters by default.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Enabled` — TEXT_HERE
- `Disabled` — TEXT_HERE

### oscprefix `(symbol, get/set)`

*OSC Address Prefix*

OSC Address Prefix

Prefix to prepend to all OSC addresses generated by Max. Can be overridden by changing the value in the patcher inspector.

### oscprefixmode `(int, get/set)`

*OSC Address Prefix Type*

OSC Address Prefix Type

The type of prefix to prepend to OSC addresses generated by Max.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `None` — TEXT_HERE
- `Patcher Name` — TEXT_HERE
- `Custom` — TEXT_HERE

### oscqueryenable `(int, get/set)`

*Enable OSCQuery Server For This Patcher*

Enable OSCQuery Server For This Patcher

Enable/Disable OSCQuery for this Patch.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Off` — TEXT_HERE

### oscreceivemode `(int, get/set)`

*Receive OSC*

Receive OSC

Select whether and how this patcher should respond to incoming OSC packets.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Off` — TEXT_HERE
- `UDP With Global Port` — TEXT_HERE
- `UDP With Custom Port` — TEXT_HERE

### oscreceivequantize `(atom, size 10, get/set)`

*Time Quantization For Receiving OSC*

Time Quantization For Receiving OSC

Output OSC only on the specified time-boundary in this patcher. The quantization can be specified in bars.beats.units, ticks, or note values.

### oscreceivethreshold `(atom, size 10, get/set)`

*Time Threshold For Receiving OSC*

Time Threshold For Receiving OSC

Time threshold under which only one message may be received for this patcher. Time can be specified in any of the time formats used in Max.

### oscreceiveudpport `(int, get/set)`

*Local UDP Port*

Remote UDP Port

The default UDP port this patcher will listen to for incoming OSC packets.

Default: `30338`

### oscsendmode `(int, get/set)`

*Send OSC*

Send OSC

Select whether and how this patcher should send OSC data.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Off` — TEXT_HERE
- `UDP With Global Destination` — TEXT_HERE
- `UDP With Custom Destination` — TEXT_HERE

### oscsendthreshold `(atom, size 10, get/set)`

*Time Threshold For Sending OSC*

Time Threshold For Sending OSC

Time threshold under which only one message may be sent for this patcher. Time can be specified in any of the time formats used in Max.

Default: `<default>`

### oscsendudpaddr `(symbol, get/set)`

*Remote UDP Address*

Remote UDP Address

The UDP address that this patcher will send outgoing OSC packets to.

Default: `127.0.0.1`

### oscsendudpport `(int, get/set)`

*Remote UDP Port*

Remote UDP Port

The UDP port that this patcher will send outgoing OSC packets to.

Default: `30337`

### oscuseparamprefix `(int, get/set)`

*Use /param Prefix For Parameters*

Use /param Prefix For Parameters

Prepend /param to OSC addresses that describe parameters.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Yes` — TEXT_HERE
- `No` — TEXT_HERE

### oscvaluemode `(int, get/set)`

*OSC Value To Send*

OSC Value To Send

Select the type of value(s) Max should send.

Default: `0`

Values:
- `App Default` — TEXT_HERE
- `Raw Only` — TEXT_HERE
- `Raw With Suffix` — TEXT_HERE
- `Normalized Only` — TEXT_HERE
- `Normalized With Suffix` — TEXT_HERE
- `Raw & Normalized` — TEXT_HERE

### patchlinecolor `(float, size 4, get/set)`

*Patchline Color*

Patchline Color

Sets the default color for patch cords.

### righttoolbarpinned `(int, get/set)`

*Pin Right Toolbar on Open*

Pin Right Toolbar on Open

Controls the display of the right toolbar when a file is opened. If set to "last saved", the toolbar will be shown only if it was visible when the patcher was saved. If set to "pin", the right toolbar will always be visible. If set to "unpin" the toolbar will be invisible until the cursor moves over the right edge of the window.

Default: `0`

Values:
- `last saved` — TEXT_HERE
- `pin` — TEXT_HERE
- `unpin` — TEXT_HERE

### selectioncolor `(float, size 4, get/set)`

*Object Selection Color*

Object Selection Color

Sets the default selection color for objects.

### showcommentary `(int, get/set)`

*Show Commentary on Open*

Show Commentary on Open

TEXT_HERE

Default: `0`

### showontab `(atom, get/set)`

*Show on Patcher Tab*

Show on Patcher Tab

If set to 1 (parent), the patcher’s title will appear as a tab in its parent patcher. If set to 2 (top-level), the patcher's title will appear as a tab of the top-level patcher. In a top-level patcher this attribute is ignored.

Values:
- `none` — TEXT_HERE
- `parent` — TEXT_HERE
- `top-level` — TEXT_HERE

### stripecolor `(float, size 4, get/set)`

*Background Stripe Color*

Background Stripe Color

Sets the default background color for objects that display lists.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the patcher. Styles can be defined and edited using the [Format Palette](format_palette).

### subpatcher_template `(symbol, get/set)`

*Subpatcher Template*

Subpatcher Template

Sets the template used when creating an embedded subpatcher with the patcher object or when a patcher is created using the Encapsulate feature. Only the toolbar, style, and editing settings are used by the template; objects are not added to the subpatcher.

Values:
- `<none>` — TEXT_HERE
- `Abl.EffectModules` — TEXT_HERE
- `Cardinal` — TEXT_HERE
- `Chesterfield` — TEXT_HERE
- `Default Max 7` — TEXT_HERE
- `Generalissimo` — TEXT_HERE
- `GreenScreen` — TEXT_HERE
- `IceCubeTray` — TEXT_HERE
- `MP-Rnbo` — TEXT_HERE
- `MaxScore Combo` — TEXT_HERE
- `SynthBuildingBlocks` — TEXT_HERE
- `TheSands` — TEXT_HERE
- `audiostart` — TEXT_HERE
- `bigfont` — TEXT_HERE
- `bigpatcher` — TEXT_HERE
- `kiwi` — TEXT_HERE
- `oopsy_bluemchen` — TEXT_HERE
- `oopsy_field` — TEXT_HERE
- `oopsy_nehcmeulb` — TEXT_HERE
- `oopsy_patch` — TEXT_HERE
- `oopsy_patch_sm` — TEXT_HERE
- `oopsy_petal` — TEXT_HERE
- `oopsy_pod` — TEXT_HERE
- `oopsy_versio` — TEXT_HERE
- `opengl_starter` — TEXT_HERE
- `spat5-template` — TEXT_HERE

### syntax_attrargcolor `(float, size 4, get/set)`

*Syntax Attribute Argument Color*

Syntax Attribute Argument Color

Overrides the current theme's syntax attribute argument color for this patcher

### syntax_attributecolor `(float, size 4, get/set)`

*Syntax Attribute Name Color*

Syntax Attribute Name Color

Overrides the current theme's syntax attribute name color for this patcher

### syntax_objargcolor `(float, size 4, get/set)`

*Syntax Object Argument Color*

Syntax Object Argument Color

Overrides the current theme's syntax object argument color for this patcher

### syntax_objectcolor `(float, size 4, get/set)`

*Syntax Object Name Color*

Syntax Object Name Color

Overrides the current theme's syntax object name color for this patcher

### taborientation `(int, get/set)`

*Tab Orientation*

Tab Orientation

TEXT_HERE

Values:
- `top` — TEXT_HERE
- `left` — TEXT_HERE

### tags `(symbol, get/set)`

*Tags*

Tags

Sets searchable tags (separated by spaces) used by the database.

### tallnewobj `(int, get/set)`

*Tall Object Box*

Tall Object Box

If enabled, the default object box is slightly taller to make its text easier to read.

Default: `0`

### textcolor `(float, size 4, get/set)`

*Comment Text Color*

Comment Text Color

Sets the default text color for comment objects.

### textcolor_inverse `(float, size 4, get/set)`

*Object Text Color*

Object Text Color

Sets the default text color for objects.

### textjustification `(int, get/set)`

*Text Justification*

Text Justification

Sets the default text justification used for new text objects.

Values:
- `left` — TEXT_HERE
- `center` — TEXT_HERE
- `right` — TEXT_HERE

### title `(symbol, get/set)`

*Title*

Title

Sets the name shown in the patcher’s title bar.

### toolbarvisible `(int, get/set)`

*Show Toolbar on Open*

Show Toolbar on Open

If enabled, the toolbars will be shown when the patcher is opened.

Default: `1`

### toptoolbarpinned `(int, get/set)`

*Pin Top Toolbar on Open*

Pin Top Toolbar on Open

Controls the display of the top toolbar when a file is opened. If set to "last saved", the toolbar will be shown only if it was visible when the patcher was saved. If set to "pin", the top toolbar will always be visible. If set to "unpin" the toolbar will be invisible until the cursor moves over the top edge of the window.

Default: `0`

Values:
- `last saved` — TEXT_HERE
- `pin` — TEXT_HERE
- `unpin` — TEXT_HERE

### workspacedisabled `(int, get/set)`

*Disable Workspace*

Disable Workspace

If enabled, the patcher will not be re-opened when relaunching if it was open when last quitting Max.

### external_mpe_tuning_enabled `(int, get/set)`

Tuning via MPE (Max for Live)

If enabled, Live will send tuned MPE data to the device, using per-note pitch bend messages to play in tune with the currently selected tuning system in Live. Only has an effect if the is_mpe attribute is set to 1. (The alternative approach to using Live tunings is to use Live's TuningSystem API. See the bundled Global.TuningSystem snippet for an example.)

### is_mpe `(int, get/set)`

Patch supports MPE (Max for Live)

If enabled, a Max for Live device will receive MPE data from Live.

### latency `(int, get/set)`

Defined Latency (Max for Live)

Defined Latency

### minimum_live_version `(symbol, get/set)`

Minimum required Live version (Max for Live)

Minimum Live version required by this Max for Live device.

### minimum_max_version `(symbol, get/set)`

Minimum required Max version (Max for Live)

Minimum Max version required by this Max for Live device.

### platform_compatibility `(long, get/set)`

*Platform Compatibility*

Platform Compatibility (Max for Live)

Platform compatibility of the device.

Values:
- `All` — TEXT_HERE
- `Mac Only` — TEXT_HERE
- `Windows Only` — TEXT_HERE

## See Also

- [bpatcher](bpatcher.md)
- [inlet](inlet.md)
- [outlet](outlet.md)
- [pcontrol](pcontrol.md)
- [thispatcher](thispatcher.md)
