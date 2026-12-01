# vstscan

**Module:** Max · **Category:** Plug-ins

> Audio Plugin Scanner

Vstscan provides an interface to audio plugin scanning so that this functionality may be presented in patchers and standalones. You can use vstscan to build menus of plugin names for use in patcher code.

**Tags:** TEXT_HERE

## Inlets

- **0** (symbol): scan, listvst, listvst3, listau

## Outlets

- **0** (list): plug_vst/plug_vst3/plug_au &lt;pluginname&gt;
- **1** (list): scan status (0/1)

## Messages

### `cancel`

Cancel the current scan

The `cancel` message immediately stops plugin scanning (the currently-scanning plugin will be blacklisted).

### `listau types?`

List AudioUnit plug-ins

List AudioUnit plug-ins via the `vstscan` object's leftmost outlet. Each entry is preceded by the selector `plug_au`. The optional arguments `instrument`, `effect` and `blacklist` can be used alone or in combination to restrict the listing the the desired type of plug-in.

### `listvst types?`

List VST plug-ins

List VST plug-ins via the `vstscan` object's leftmost outlet. Each entry is preceded by the selector `plug_vst`. The optional arguments `instrument`, `effect` and `blacklist` can be used alone or in combination to restrict the listing the the desired type of plug-in.

### `listvst3 types?`

List VST3 plug-ins

List VST3 plug-ins via the `vstscan` object's leftmost outlet. Each entry is preceded by the selector `plug_vst3`. The optional arguments `instrument`, `effect` and `blacklist` can be used alone or in combination to restrict the listing the the desired type of plug-in.

### `scan scanmode?`

Re-scan for new plug-ins.

Re-scan the system plug-in folders for new plug-ins. On MacOS, this is generally (for VST plug-ins) /Library/Audio/Plug-ins/VST/, while on Windows this is the folder specified in the VSTPluginsPath string value under the registry key HKLM\Software\VST. The scanning process will cause info files to be generated in Max's preferences folder and added to the search path. As of Max 8, there are two scanning modes. The minimal/fast scanning method quickly gathers information about plug-ins based on files on disk without accessing the plug-ins, while complete/slow scanning performs a full scan of installed plug-ins, accessing the plug-ins to determine compatibility and features. The "slow" scan is only slow once, future runs perform a quick update to determine any changes to the last-scanned state of the operating system. The `scanmode` argument can be used to specify the type of scanning: 0 or `default` (default): perform the default complete/slow scan. If minimal/fast scanning was previously selected, enable complete/slow scanning and perform a full scan. If complete/slow scanning is already enabled, perform a quick update scan. 1 or `partial`: if any plug-ins were blacklisted by previous scans, reset the blacklist state of those plugins and perform an update scan. 2 or `full`: completely reset the information gathered by previous scans and perform a full scan. 3 or `reset`: reset the scanning state and select minimal/fast scanning.

### `skip`

Skip the currently scanning plugin

If a plugin cannot be scanned in a reasonable amount of time, it may cause the process to hang for up to 5 minutes (at which point Max will display a dialog, asking whether the plugin should be skipped). The `skip` message can force Max to skip scanning immediately. The currently-scanning plugin will be blacklisted, and scanning will continue.

## See Also

- [vst~](vst~.md)
