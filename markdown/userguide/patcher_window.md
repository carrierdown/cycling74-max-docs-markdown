---
title: "Patcher Window and Toolbars"
description: "Each of the Max toolbars, and other functions available in the Max window"
---

# Patcher Toolbars

The top, left, right, and bottom of every Max window contain the toolbars. These icons allow you to access built-in Max content, configure the behavior of your patcher, quickly access objects to add to your patcher, and more.

## Customizing Toolbars

If you want, you can pin/unpin any of the toolbars by hovering over the toolbar and clicking on the triangular tab that appears in the middle of the toolbar. Hover over the hidden toolbar, near the border of the patcher, to bring the toolbar back.

![](../../userguide/images/eddb3c66e08fb36789efdc85fed70bbc_1694.webp)

You can also customize each toolbar by adding or removing icons. To remove an icon, simply right-click on it and choose the *Remove* option from the contextual menu.

![](../../userguide/images/4aa2594ecffdb70629b99cc1c5393c42_756.webp)

You can also add icons to your toolbars by right-clicking and selecting an *Add* option from the contextual menu. Each toolbar has different options for which icons can be added.

- **Right Toolbar**- Select *Add Browse Lessons* to add a lesson browser.
- **Bottom Toolbar**- This toolbar can add *Mute* and *Solo* buttons, which mute and solo the audio output of the patcher.
- **Left Toolbar**- The most customizable of all, since you can add a browse icon for any installed [package](./packages.md) to this toolbar. You can also add an icon to open the [Package Manager](./package_manager.md).

![](../../userguide/images/0d6e5a9c765b6070366491917c512ff5_628.webp)

*The left toolbar, customized to include an icon for the BEAP package*

If you want your toolbars to keep their configuration the next time you open Max, right-click and select *Save Toolbar as Default*. If you want to go back to the original toolbar configuration, select *Reset Toolbar to Factory Default*.

## Left toolbar

The left toolbar provides access to different collections of resources that you can use in your patcher. For a more detailed, dedicated view of all the files in Max's [search path](./search_path.md), use the [File Browser](./file_browser.md).

From top to bottom:

1. [**Patcher List View**](#patcher-list-view)- List, sort, and filter all of the objects in the current patcher.
2. [**Objects**](#object-browser)- Browse and filter all the objects in Max, including objects from installed [packages](./packages.md).
3. [**Audio**](#audio-browser)- Contains all the audio in Max's [search path](./search_path.md), with options to filter by name and length.
4. [**Video**](#video-browser)- Browse all the videos in Max's [search path](./search_path.md).
5. [**Images**](#image-browser)- Browse all the images in Max's [search path](./search_path.md).
6. [**Plug-ins**](#plug-ins-browser)- Displays both VST and Audio Unit [plug-ins](./plugins.md), as well as Max for Live devices (also known as AMXDs).
7. [**Max for Live**](#max-for-live-browser)- Special snippets and objects for [Max for Live](./max_for_live.md) device development.
8. [**Modules**](#module-browser)- Categorized selections of objects and snippets from installed [packages](./packages.md)
9. [**Collections**](#collection-browser)- Resources from [collections](./file_browser.md#collections) as defined in the [File Browser](./file_browser.md).

Optionally, you can also add a browser view for *Gen DSP*, *Gen Jitter*, or any installed [package](./packages.md).

### Patcher List View

The Patcher List View, which only functions when the patcher is unlocked, shows all of the objects in the current patcher. Unlike the patcher view itself, which shows each object in its current [patching rectangle](./patching.md#patching-rect), this view simply displays the text of each object in a flat list.

The list view is helpful for locating, selecting, and operating on objects that might otherwise hard to find in complex patchers.

Move the cursor over any element in the list to highlight the associated object, and click to select it.

![](../../userguide/images/22a54133ea25f6efae41b9ef380be2a0_976.webp)

Objects within a subpatcher won't be included in the list, but you can double-click on a subpatcher object to open that subpatcher.

Type in the *Filter* text entry at the top of the view to filter for objects matching specific text.

Use the *Sort by* drop-down to change how objects are sorted in the list, and use the *Include* drop-down to filter for *UI Objects*, *Non-UI Objects*, or *All Objects*.

![](../../userguide/images/5fbbd716b022a5ea0387046d993efaa9_976.webp)

*With Non-UI Objects selected, user interface objects like the toggle, numbox, and ezdac~ are all excluded from the object list.*

When open, the list view will reflect the current selection in the patcher window. In addition, the list view display of objects with values such as [slider](/reference/slider) or [number](/reference/number) will update as the values of those objects changes.

### Operations on List View Items

- Click any item to select it in the patcher. Shift-click to select multiple items.
- Click on the round **button** that appears at the left edge of a list view item to open the [Object Action Menu](./action_menu.md) for the object.

![](../../userguide/images/41191b98f1dd99553e7f77e4f59e6cca_452.webp)

- **Double-click** on any list view item to perform the same action as double-clicking on the item in the patcher would perform. For instance, double-clicking on a patcher will open the object's patcher window.
- Press **return** or enter on any selected object to send that object a `bang` message. For example, selecting a [button](/reference/button) and pressing return will act as if you clicked on the button.

### Dragging and Dropping

The following browsers, including the [Object Browser](#object-browser), [Audio Browser](#audio-browser), etc., are convenient ways to find resources that you can add to your patch. Once you've found what you're looking for, you can just drag the resource into your patch to add it.

Depending on what kind of resource you're trying to add, the Max patcher will handle the drop in different ways. If you drag an audio file into your patch, Max will create a [playlist~](/reference/playlist~) object to play that file back. If you drag in a video file, Max will make a [jit.playlist](/reference/jit.playlist) object.

![](../../userguide/images/3ad0e59fcf7530e11f1a5a9801af2132_2048.webp)

*When you drop an audio file into your patch, Max will create and configure a playlist~ object to play back that file.*

Some resources can give you multiple options as to how they should be handled. Hold down `Alt` (Windows) or `Option` (macOS) while dragging a resource into the patcher view to see all the available options.

![](../../userguide/images/5d971ba400379e922d39881cfed7fd34_1048.webp)

*Hold down Alt/Option as you drag an audio file into your patcher to create a playlist~ object, an sfplay~ obect, a buffer~ object, or a message box configured for that audio file.*

Finally, many Max object can handle resources of the appropriate kind. For example, if you drag an audio file over a [buffer~](/reference/buffer~) object, you'll see a blue border appear inside [buffer~](/reference/buffer~), indicating that it can perform a special action when you drop the file. Usually, if an object can load a file in response to an `open` or `read` message, then it can handle a drag-and-drop action with that same file type.

![](../../userguide/images/d405f482b5d23fbe3f5c8b04daa94704_1944.webp)

*When you drag-and-drop an audio file on top of a buffer~ object, the buffer~ will read the audio file and resize itself to fit.*

### Object Browser

The Object Browser shows you all the objects that Max has to offer, with a couple of controls to make it easier to find the object you're looking for.

Type into the *Filter* text entry at the top to find objects matching specific text.

![](../../userguide/images/48fca76b183565d5d573541ed5a11210_642.webp)

Max has several *Math Operators*, small objects that perform a simple math operation like addition or multiplication. By default, these objects are filtered from view, but you can select the *Show Math Operators* checkbox to reveal them.

![](../../userguide/images/058a3d6b873c22753299e4307557a2bb_636.webp)

The browser view on the left groups objects by package, and then by category within a package. Click on a package to show all objects included in that package, and on a category to show just objects in that category.

![](../../userguide/images/c3335295ecb47ad07d14740521d48efe_634.webp)

Finally, notice the description view at the bottom of the browser, which will show a short summary when you roll over an object.

![](../../userguide/images/219bd4d704c608cea9804a358187cb97_558.webp)

### Audio Browser

The Audio Browser shows all of the audio samples in Max's [search path](./search_path.md). There are controls to filter by name and length, and a preview option to audition samples as well.

Type into the *Filter* text entry at the top to find objects matching specific text.

![](../../userguide/images/e116b95abdf5c0638cd644564713abd6_630.webp)

You can deselect *Include Built-in Content* to filter out any content that shipped with Max. This includes content from built-in packages, like *BEAP* and *Jitter*.

With the *Duration* filter active, you can use the slider to select only audio files that fall within a certain length.

![](../../userguide/images/3eb1381a82a42f87b16bc3c474720d11_630.webp)

*You could use a short duration filter to show only one-shots.*

Hover over a sample and click the *Play* triangle to preview the sample. While the sample is playing, the triangle will change to a *Pause* icon that you can use to pause playback.

![](../../userguide/images/99da82f78e0e0ca9a12d28d4f8dc8880_638.webp)

If *Auto Preview* is enabled, each sound sample will start playing as soon as you select it. With this option, you can use the arrow keys to move your selection up and down, quickly auditioning a large number of files.

Finally,the *Description* view at the bottom of the browser will display the name of an audio file, the full path to that file on disk, the length of the file, the number of audio channels in the file, and the bit depth of samples in the file.

![](../../userguide/images/59c8a556396f37095a2930bc7f89f300_636.webp)

### Video Browser

The Video Browser shows all of the video files in Max's [search path](./search_path.md). There are controls to filter by name, and you can choose whether to view files as a list or by preview thumbnails.

![](../../userguide/images/0bb7063631e4ffa5c9048ee1063386ac_638.webp)

With *View by Preview* enabled, video files will appear in a grid of video thumbnails. Hover over a thumbnail to see the name of the file, and click on it to preview the video. Finally, use the size controller above the thumbnails to adjust the size of the previews in the view.

![](../../userguide/images/f9ff4cbbe2b7ec1fed5713aadbdb1d1c_1272.webp)

*Change the size of the previews to see more video files at once.*

### Image Browser

The Image Browser shows all of the image files in Max's [search path](./search_path.md). Similar to the Video Browser, there are controls to filter by name, and you can choose whether to view files as a list or by preview thumbnails.

![](../../userguide/images/2228d302f481574f3b2b1846c4a68fcb_638.webp)

### Snippet Browser

The Snippet Browser shows you all of the [Snippets](./snippets.md) that Max has access to. Like the Video and Image Browsers, there are controls to filter by name, and you can choose whether to view files as a list or by preview thumbnails.

![](../../userguide/images/76923a482a9c76d3928d39029724d5a7_634.webp)

### Plug-ins Browser

The Plug-ins Browser shows you both VSTs and Audio Units [plug-ins](./plugins.md) that Max has scanned, as well as any [Max for Live](./max_for_live.md) devices (AMXDs) in the [search path](./search_path.md). Use the *Filter* text entry to filter by name, and the *Recent* tab so see plug-ins that you've used recently.

![](../../userguide/images/53fcc01e055b5715db2433503c731a98_636.webp)

### Max for Live Browser

The Max for Live Browser is organized to make Max for Live device development easier by bringing together objects, [abstractions](./abstractions.md), and [snippets](./snippets.md) for common tasks like handling MIDI, voice allocation, and audio synthesis. The snippets and abstractions under *Live API Browsers*, *Live API Snippets* and *Live API Objects* are especially useful, since these provide solutions to many of the common programming challenges you'll run into when working with the [Live API](/apiref/lom/)

![](../../userguide/images/29686a1ccaa0171b2ca780b8199b00c1_1510.webp)

*One of the helpful snippets available in the Max for Live Browser*

### Module Browser

The Modules Browser presents [snippets](./snippets.md) and [abstractions](./abstractions.md) from built-in and third party [packages](./packages.md) that you've installed. It's a powerful way to package authors to give you quick access to the best of what their tools are capable of. For example, the built-in BEAP package has categorized abstractions related to audio analysis, effects, and quantization, all organized into modules.

![](../../userguide/images/6bb6fbf976156057380241a7a93d3de4_1392.webp)

*The BEAP compressor effect, loaded from the Modules Browser.*

### Collection Browser

The [Collection](./file_browser.md#collections) Browser shows you all the collections that you've defined using the [File Browser](./file_browser.md). Collections give you total control over how your work is grouped, since a single collections can contain any kind of resource, including video clips, text files, and JavaScript code. You can define collections specific to a project or workflow, and use the Collections Browser to quickly access resources in that collection.

![](../../userguide/images/225c6a76067fe84ca687fe8206480309_1142.webp)

*The built-in collection 'Sample Collection' demonstrates what a collection can do, and includes files of multiple media types.*

## Top toolbar

The top toolbar contains various controls for changing the appearance of your patcher, along with quick access to many of the user interface objects available in Max.

![](../../userguide/images/53d61d13d9b94b2b3fdbb2d381669c9f_1102.webp)

The *Show Browser* icon reveals the most recent Browser view in the [Left Toolbar](#left-toolbar).

The *Zoom Dropdown* lets you adjust the level of zoom in your Max patcher. You can also adjust the zoom level by pressing `⌘``=` (macOS) or `CTRL``=` (Windows) to zoom in, and `⌘``-` (macOS)or `CTRL``-` (Windows) to zoom out.

The *UI Object Palette* gives you quick access to Max UI objects, organized by function. Click on icons with a disclosure triangle to see a selection of options within that category.

![](../../userguide/images/5b2bf7f37b1d5db020143f8f26abe3bc_1078.webp)

The [Format Palette](./format_palette.md) button lets you adjust the style and appearance of objects in your patcher.

![](../../userguide/images/4a2e56563acc3e9efa21e34235c49940_1458.webp)

Finally, the calendar button lets you access the calendar. This can be extremely useful when you want to know what patches you opened on a specific date.

![](../../userguide/images/20e90e2a0104cb1fedd5c7652fa81a00_708.webp)

## Right toolbar

The right toolbar lets you access the sidebar. Each button icon opens a different sidebar view. The [Search](./sidebar_search.md) icon lets you access Max's search, which can help you find objects, reference documentation, examples, and forum posts.

![](../../userguide/images/59f16e5d632662948dd4b43e21ceb654_810.webp)

The [Inspector](./inspector.md) icon will open the patcher and object inspector, which lets you view and edit the configuration of the objects in your patcher.

![](../../userguide/images/68ccf66b86b92ad4e83bf3f6f477e87e_810.webp)

The [Reference Sidebar](./sidebar_reference.md) gives a quick summary of the function of the selected object, along the messages and attributes that the selected object understands.

![](../../userguide/images/009095c62ab86830d14585f231e1cf3a_810.webp)

The [Max Console](./max_console.md) displays errors and warnings, in addition to the output of any print objects.

![](../../userguide/images/bd73803fbb2ce3a7ad42bf3a41900396_972.webp)

The [Snapshot](./snapshots.md) editor lets you view and edit any snapshots belonging to the current patcher.

![](../../userguide/images/f5fbaaca425392dc17c27c6fd4a2ab3a_808.webp)

The [Mapping](./mapping.md) button will be enabled if any objects in the current patcher support parameter mapping. From the mapping editor, you can view and configure MIDI and Keyboard mappings.

![](../../userguide/images/6c1b8086d8ff7c78b0f858350cac843b_808.webp)

You can use the [Global Record](./recording.md#global-record) button to quickly record the audio output of your patcher.

![](../../userguide/images/51a567cb2287a8f5ba0b2b8572285ec9_342.webp)

Above the volume control, the *Audio CPU Meter* tells you how much of your computer's processing power you've used up with signal computation.

![](../../userguide/images/1a15eafedf565dff6da17a5fdbc9a418_342.webp)

If you have a [jit.world](/reference/jit.world) object in your patch, you can click on the *Audio CPU Meter* to toggle the *FPS Meter* for your graphics context. This shows you the rate of graphics processing in frames per second.

![](../../userguide/images/be2f969d5284679dea071cca646d6613_428.webp)

Finally, at the bottom of the right sidebar, the volume control lets you adjust the gain for any audio generated from this patcher. Each patcher has its own gain control.

![](../../userguide/images/4b58fafb2cba94a3b7bc80424db29d85_282.webp)

## Bottom toolbar

The bottom toolbar contains controls for changing how you interact with your patcher, including enabling/disabling an alignment grid, turning on signal processing, and more. You can right click on the bottom toolbar and select "Add Mute Audio" or "Add Solo Audio" to enable these optional icons.

![](../../userguide/images/90b99b04b1ad2d03bf33ed205c67a28f_896.webp)

From left to right, the first icon in the bottom toolbar controls [Locking](./patching.md#lockingunlocking), letting you lock/unlock your patcher.

![](../../userguide/images/e3f10c343fdd597fbb7b1146ad0eeb74_648.webp)

If you're looking at an instance of an [Abstraction](./abstractions.md), then the lock icon will change to a crayon. Clicking this icon will let you modify the orignal patcher.

![](../../userguide/images/336e536ca459d861e1cd3c7b372d7a7c_652.webp)

The [Operate While Unlocked](./patching.md#operate-while-unlocked) icon enables an interaction mode that lets you control UI objects in your patcher, even while the patcher is unlocked.

![](../../userguide/images/e7f3ccbd97d765838c6a0f7c7d2f81c0_650.webp)

The [*Patching Margin*](./patching.md#patching-margin) icon gives you a bit more room to work with, at the border of a patcher that fills up the entire view.

![](../../userguide/images/30818ae5f55b0486115d213184dfed2d_626.webp)

Clicking the [Presentation Mode](./patching.md#presentation-mode) icon will enable/disable presentation mode.

![](../../userguide/images/6c10363791eab52d04b86be72f84e82e_628.webp)

The *Patcher Windows* button lets you access different views of the current patcher. Click "New View" to open a new window displaying the same contents as the current patcher. This can be useful if you want to look at two different parts of a large patcher at once, or if you want to view a patcher in presentation and patching mode at the same time. If you're looking at an instance of an [Abstraction](./abstractions.md), the option "Open Original" will be enabled, and selecting this option will open the original version of the abstraction. Finally, if you're looking at a subpatcher, the bottom of the menu will let you navigate up the patcher hierarchy to a parent patcher.

![](../../userguide/images/cbcf2f3cea29fd9370157ee37bb2fece_630.webp)

Clicking the *Show Objects Over Connections* button toggles between displaying objects over patch cords, or patch cords over objects.

![](../../userguide/images/a5441a3200182bbdfb5347fa1da7b52d_640.webp)

The *Show Grid* button will let you enable and disable an alignment grid for your patcher. You can control this same option by selecting *Grid* from the *View* menu, and this option works in conjunction with *Snap to Grid* from the *Arrange* menu.

![](../../userguide/images/9ae537e77bd9b9b67e8bad97f19f3bee_640.webp)

With some objects selected in your patcher, the [Snippet](./snippets.md) button will let you save a new snippet from your selection.

![](../../userguide/images/47214daa7e76880891b442e46c1f4858_642.webp)

The *Enable Debugging* button will toggle [Debug Mode](./debugging_and_probing.md#debugging).

![](../../userguide/images/f9901f623bec4e3fdd1a1246f9a143d4_638.webp)

You can configure [MIDI Mapping](./mapping.md#midi-mapping) by clicking the *MIDI Mapping* icon.

![](../../userguide/images/2a8c4792f98006053a6c442e11927b50_630.webp)

And you can configure [Keyboard Mapping](./mapping.md#keyboard-mapping) by clicking the *Keyboard Mapping* icon.

![](../../userguide/images/0c7f2b5ff96938a9d0ae0cddffc623f8_632.webp)

When you hover over an object in your patcher, the **Clue Bar** will appear in the bottom toolbar. You can configure the appearance and behavior of the Clue Bar using the *Clues* preference in the [Preference Window](./preferences_and_settings.md). If you click on the name of an object in the Clue Bar, Max will show you additional information about that object.

![](../../userguide/images/4dce40fe6efcd3478c71ad22af6d71a3_784.webp)

You can set the `@annotation` attribute on an object to customize the text that appears in the *Clue Bar*.

You can enable and disable the [Global Transport](./transport.md#accessing-the-global-transport) with the *Transport* icon near the end of the bottom toolbar.

![](../../userguide/images/d9b2d1d0a6f885ae1267525fe6b1f69d_328.webp)

If you enable the optional *Mute* and *Solo* icons, these will appear to the right side of the bottom toolbar. These will let you silence audio in the current patcher, or silence all other non-soloed patchers, respectively.

![](../../userguide/images/3910e0a46a598156c5dc4e00fd7fe8f7_328.webp)

Finally, the *Audio On/Off* button in the right corner or the bottom toolbar will let you enable or disable audio processing.

![](../../userguide/images/f13655b00d7898ed71862e90b9654609_342.webp)

If you enable local audio processing by way of a [dac~](/reference/dac~) object with `@local 1`, or with the `startwindow` message, the *Audio On/Off* button will glow orange instead of blue.

![](../../userguide/images/8f855b4d7a5c67a1b75c6ca066c2c9d4_524.webp)

## Max for Live Window

The Max patcher window will look slightly different when displaying a [Max for Live](./max_for_live.md) device.

![](../../userguide/images/c36256f6e38316be27476b6f93aefb72_690.webp)

While in edit mode, the patcher will show a line indicating the vertical limit of the device. When editing the device directly from Live by pressing the *Edit* buton, you cannot adjust the height of this line. However, if you open the `.amxd` file in Max, you may adjust the position of this line. Changing the position of this line will not affect the height of the device in Live.

### Toolbar changes

In the bottom toolbar, the *Freeze Device* button lets you **Freeze** and unfreeze your Max for Live device.

![](../../userguide/images/538bce7a6e5f4897e294a7329d446070_416.webp)

The *Show Containing Project* button will reveal the [Project](./projects.md) that contains the Max for Live device. The project is the place to configure properties of your Live device like whether it is an Audio Effect, MIDI Effect, or a MIDI Instrument, among others.

![](../../userguide/images/ad65ae6492b16eaac315597ad2c95201_662.webp)

Finally, the *Preview* button will let you enable/disable preview for the Max for Live device (this button is only available when opening a device from Live by pushing the *Edit* button). With **Preview** enabled, audio and MIDI will pass to and from Live, directly into your Max for Live device as you edit it. With Preview disabled, audio and MIDI will bypass your device until you finish editing it.

![](../../userguide/images/27da270cc94218811beda96816c2cb5c_542.webp)

## Gen Window

The window for a Gen patcher has its own toolbar buttons as well. These let you access the special objects supported in Gen, and give you control over when Gen compiles its code.

### Toolbar changes (Gen)

In the left toolbar, the *Gen Operators* button gives you access to all of the operators supported in Gen, sorted by category. This will display a different set of objects depending on whether the patcher is a Gen DSP ([gen](/reference/gen) and [gen~](/reference/gen~) objects) or Gen Jitter ([jit.gen](/reference/jit.gen), [jit.pix](/reference/jit.pix), and [jit.gl.pix](/reference/jit.gl.pix)) patcher.

![](../../userguide/images/11163c86546f65ece1e4a443dac30074_546.webp)

The next button in the left toolbar will be titled either *Gen DSP* or *Gen Jitter*, again depending on whether the patcher is a Gen DSP ([gen](/reference/gen) and [gen~](/reference/gen~) objects) or Gen Jitter ([jit.gen](/reference/jit.gen), [jit.pix](/reference/jit.pix), and [jit.gl.pix](/reference/jit.gl.pix)) patcher. This button lets you see built-in `.gendsp` and `.genjit` patchers, which are essentially [Abstractions](./abstractions.md) that are restricted to the Gen domain. Many of these Gen Abstractions are helpful starting points or useful building blocks.

![](../../userguide/images/c6d9f81e0a5beabfcad384a09e007769_548.webp)

In the bottom toolbar, the *Enable Auto-Compile* and *Compile* buttons let you decide when your patcher compiles. With **Auto-Compile** enabled, your patcher will compile whenever you make a change. If Auto-Compile is disabled, then you can press the *Compile* button to direct Gen to compile your patcher whenever you're ready. Auto-Compile is enabled by default—disable it if you find that your patcher is taking a long time to compile.

![](../../userguide/images/f60205e1206f3a4a28b49d18f969ef5d_536.webp)

Finally, the *Code* button in the right toolbar lets you open the **Code** sidebar. This lets you examine the Gen code that is generated from your patcher. If you want, you can copy-paste this into a Gen [codebox](/reference/codebox).

![](../../userguide/images/9229e8f6b1f689088045eabdce2390f2_704.webp)

## RNBO window

The RNBO window is very similar to the Gen window, which shouldn't be surprising given that both generate code. The most important difference is the *Export* button in the right toolbar, which gives you access to the **Export Sidebar**.

### Toolbar changes (RNBO)

In the left toolbar, the *RNBO Objects* button will open a browser view for objects belonging to RNBO. You can sort these by category and filter them by name.

![](../../userguide/images/ec76be793b1ca58bb0ff11c903e2c122_542.webp)

Similar to Gen, RNBO patcher windows have *Enable Auto-Compile* and *Compile* buttons to let you decide when your patcher compiles. With **Auto-Compile** enabled, your patcher will compile whenever you make a change. If Auto-Compile is disabled, then you can press the *Compile* button to direct RNBO to compile your patcher whenever you're ready. Auto-Compile is enabled by default—disable it if you find that your patcher is taking a long time to compile.

![](../../userguide/images/f60205e1206f3a4a28b49d18f969ef5d_536.webp)

If RNBO encounters an error while trying to compile your patcher, an error indicator will appear in the bottom toolbar. Click on the indicator to display the generated source code, which will show on which line the error occurred.

![](../../userguide/images/0ddbfa4512d6dafc87e2fe89863d537c_612.webp)

Finally, the *Show Export Sidebar* button in the right toolbar lets you show and hide the **Export Sidebar**, from which you can export your RNBO patcher to any of its supported targets.

![](../../userguide/images/df6d686d8cd78ab408c15b212f3eef18_342.webp)
