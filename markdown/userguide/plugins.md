---
title: "Plugins"
description: "Using VST, Audio Unit, and Max for Live device plugins in Max"
---

# Audio Plugins

Most DAWs (Digital Audio Workstations) support plug-ins, which let third parties extend the audio processing capabilities of the main software. Max supports Audio Unit, VST, and VST3 plug-ins, and can load Max for Live devices (AMXDs) as plug-ins as well.

The Max object wrapping VST and Audio Unit support is called [vst~](/reference/vst~) or [mc.vst~](/reference/mc.vst~), and the object wrapping Max for Live devices is called [amxd~](/reference/amxd~) or [mc.amxd~](/reference/mc.amxd~). The object [plugin~](/reference/plugin~) is for authoring Max for Live devices, and does not load plug-ins itself.

![](../../userguide/images/f86c7cc317dcfe4e4773408a3b004761_702.webp)

*macOS includes an Audio Unit called AUHighShelfFilter, which Max can load as a plugin to implement that audio effect.*

## Loading a Plugin

If you have a `.component` or `.vst` file, you should be able to drop that file onto an unlocked patcher to load the plug-in. This will automatically create a [vst~](/reference/vst~) object that points to that file.

The left toolbar also provides access to the **Plug-in Browser**. Clicking on the *Plug-ins* icon will open the browser, letting you filter for plug-ins and AMXDs by name and kind.

![](../../userguide/images/ff23d5d411144f9a3b41ab0bc7cdb53e_856.webp)

Max builds the list of plug-ins by scanning for them at launch. In the *Plug-ins* section, you can use the *Full Scan* button to initiate a scan manually, which can be useful if you're adding new plug-ins with Max open.

![](../../userguide/images/5ab28ea263755e0f115777bd67553613_1194.webp)

## User Interface

When you drop a plug-in into your patcher, the [vst~](/reference/vst~) or [amxd~](/reference/amxd~) object will enable the `@viewvisibility` attribute and show you a user interface for the plug-in. For an Audio Unit or VST plug-in, you'll see the generic interface. This lists all of the parameters in the plug-in, and lets you set their values.

![](../../userguide/images/4d42864c39a4081733a5ade8152546ea_846.webp)

*The generic plug-in interface*

With Max for Live devices, you'll see the customized user interface for that device.

![](../../userguide/images/4d42864c39a4081733a5ade8152546ea_846.webp)

*The custom user interface for the 'Additive Heaven' Max for Live device*

### Configuring parameter visibility

In the generic interface, click the pencil icon in the top toolbar to edit parameter visibility. Disable the *Visibility* checkbox to hide the parameter from view.

![](../../userguide/images/a79cca7cd966404668609545a069d7b7_956.webp)

### Viewing the native editor

Most VST and Audio Unit plug-ins provide their own user interface. Click on the wrench icon in the top toolbar to open the native editor.

![](../../userguide/images/b799264dd2f38eb314549708dae7079c_1260.webp)

*The native editor for the AUFilter Audio Unit*

### Saving and restoring snapshots

You can save the current state of a plug-in as a [**Snapshot**](./snapshots.md), which will include the current value of all of the plug-in parameters. Click on the camera icon in the top toolbar to save the current parameter set to a snapshot. Click on the snapshot selection button in the top-right to list all saved snapshots.

![](../../userguide/images/c828abdf3716e418e1743c9c6620dfaa_1030.webp)

*Viewing saved snapshots for the plug-in*

The plug-in object UI does not provide any way to edit or delete snaphots. Select the [vst~](/reference/vst~) object and open the **Snapshot Sidebar** to edit the names of snapshots, or to delete a snapshot.

![](../../userguide/images/e292a3c0946106eca6203d6b7725154d_1482.webp)

*With the vst~ object selected, open the snapshot sidebar to edit snapshots.*

### Hiding the controls

The `@viewvisibility` attribute on a [vst~](/reference/vst~) or [amxd~](/reference/amxd~) object determines whether or not the object will show an editable interface in the patcher. By disabling this attribute, you can get a much more compact representation of the wrapping object.

![](../../userguide/images/6e96330459f854ab43310b2b1c4985e5_738.webp)

*With @viewvisibility disabled, the object looks like a typical Max signal processing object.*
