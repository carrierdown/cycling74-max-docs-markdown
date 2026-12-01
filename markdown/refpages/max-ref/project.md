# project

> TEXT_HERE

TEXT_HERE

**Tags:** TEXT_HERE

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Attributes

### amxdtype `(int, get/set)`

*Max for Live Device Type*

Max for Live Device Type

Sets the type of device that will be created when the project is exported to a Max for Live device.

Values:
- `None` — TEXT_HERE
- `Audio` — TEXT_HERE
- `MIDI` — TEXT_HERE
- `Instrument` — TEXT_HERE
- `MIDI Generator` — TEXT_HERE
- `MIDI Transformation` — TEXT_HERE

### autolocalize `(int, get/set)`

*Always Localize Project Items*

Always Localize Project Items

If enabled, files added to a Project will always be copied to the Project's folder before being included in the Project.

### autoorganize `(int, get/set)`

*Keep Project Folder Organized*

Keep Project Folder Organized

If enabled, files in the Project's folder are automatically sorted into appropriate subfolders based on the file's category (e.g. "Patchers", "Code", "Media", etc.).

### browsertext `(symbol, get/set)`

*Annotation*

Annotation

Sets the annotation name for the project. If set, the project can be searched for in the File Browser using this name.

### devpath `(symbol, get/set)`

*Development Path*

Development Path

Allows you to choose a project-specific folder for development of AMXD based projects. When set, all device files for the project will be saved to and referenced from this location. When disabled, the project uses the global folder ~/Documents/Max 8/Max for Live Devices.

Default: `.`

### devpathtype `(int, get/set)`

*Development Path Type*

Development Path Type

If enabled, allows you to specify the path type for the folder specified in the Development Path setting.

Default: `0`

Values:
- `disabled` — TEXT_HERE
- `relative to device` — TEXT_HERE
- `absolute` — TEXT_HERE

### hideprojectwindow `(int, get/set)`

*Hide Project Window After Opening*

Hide Project Window After Opening

If enabled (and only if the Project contains patchers which are marked "Open on Project Load"), the Project window will not be visible after the Project opens.

### includepackages `(int, get/set)`

*Include Packages When Freezing*

Include Packages When Freezing

TEXT_HERE

Default: `0`

### readonly `(int, get/set)`

*Max for Live Device is read only*

Max for Live Device is read only

If enabled, the exported Max for Live device will be read only.

### showdependencies `(int, get/set)`

*Show Patcher Dependencies*

Show Patcher Dependencies

If enabled, implicit dependencies are displayed in the Project window.

### sortmode `(int, get/set)`

*Project Items Sort Order*

Project Items Sort Order

If set to "Manual", project items can be arranged manually. If set to "Ascending", project items will automatically be arranged from A-Z. If set to "Descending", project items will automatically be arranged from Z-A.

Values:
- `Manual` — TEXT_HERE
- `Ascending` — TEXT_HERE
- `Descending` — TEXT_HERE

## See Also

- [bogus](bogus.md)
