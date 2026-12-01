---
title: "Patching"
description: "How to create, connect, and configure objects."
---

# Patching

The word **patching** describes everything that you do as part of creating a Max patcher, including adding, positioning, configuring, and connecting objects.

## Locking/Unlocking

A new Max patcher is **unlocked** by default. Unlocking a patcher is also called putting the patcher in **edit mode**.. When unlocked, you can use the mouse and keyboard to create, delete, move, and connect objects. You can click and drag in the background of a patcher to start a selection, and drag to select multiple objects.

![](../../userguide/images/46b987f810d021a457125fda9b8908ad_570.webp)

When the patcher is locked, you can no longer modify objects using the mouse and keyboard (you can still edit the patcher via [scripting](./scripting_overview.md)). Instead, you can operate user interface (UI) objects (sliders, dials, buttons, etc.) by clicking and dragging on them. You could say that you unlock a patcher to work on it, and then lock the patcher to perform with it.

![](../../userguide/images/37f2bb8b31269cd6fe7e6a69917b67e7_594.webp)

*Lock the patcher to control UI objects like sliders*

While the patcher is unlocked, you can still operate UI objects as if the patcher were locked by holding the `⌘` (macOS) key or the `CTRL` (Windows) key. This is convenient if you want to adjust an object quickly without locking.

You can lock the patcher by clicking the *Lock* icon in the [bottom toolbar](./patcher_window.md#bottom-toolbar), or by selecting *Edit* from the *View* menu.

### Modify read-only

If you open an [*abstraction*](./abstractions.md), or if you're viewing the contents of a [*bpatcher*](./bpatchers.md), [poly~](/reference/poly~), [pfft~](/reference/pfft~), or any other object that loads a separate patcher, the *Edit* icon will be disabled and replaced by the *Modify read-only* icon. A read-only patcher cannot be unlocked by pressing `⌘``e` (macOS) key or the `CTRL``e` (Windows) key—you must click on the *Modify read-only* icon to unlock a read-only patcher. This is to help you avoid accidentally modifying a patcher that other patchers might depend on.

![](../../userguide/images/d836766644a45e1279b5b7b42648af8b_756.webp)

*Patchers that load in read-only mode must be unlocked by clicking the Modify read-only icon.*

### Operate While Unlocked

With *Operate While Unlocked* enabled, you can adjust user interface objects using the mouse even while the patcher is unlocked (in *Edit* mode). You can enable this mode by clicking the *Operate While Unlocked* icon in the [bottom toolbar](./patcher_window.md#bottom-toolbar), or by selecting *Operate While Unlocked* from the *View* menu.

In this mode, hold down `shift` while clicking to select UI objects without changing their value. You can also select a UI object by clicking its border. Hold down `shift` and start dragging a UI object to move it, then release `shift` once you've started dragging.

To perform actions with UI objects that require the `option` key, hold down the `option` and `⌘` (macOS) or `CTRL` (Windows) keys.

## Creating Objects

With the patcher unlocked, create a new object by pressing the `n` key, or by double clicking. You can also drag in an object from the [top toolbar](./patcher_window.md#top-toolbar). Once a new object is created, keyboard focus moves to the text field in the new object.

![](../../userguide/images/69b88a1355af26552ff02a26a6dd2cc2_322.webp)

*A new object, with keyboard focus.*

For more on creating objects, understanding objects, and learning about objects, see the dedicated [Objects](./objects.md) page in the User Guide.

## Positioning Objects

With the patcher unlocked, click and drag on an object to move it. If multiple objects are selected, the objects will move as a unit. You can also use the arrow keys to make fine adjustments, or hold `shift` and press the arrow keys to make large adjustments. As you move objects around your patcher, the the [*Clue Bar*](./patcher_window.md#bottom-toolbar) will show you how your action will affect the object's position.

![](../../userguide/images/9fb2601857d9f81181b3a3dc973060c0_874.webp)

### Pixel alignment

If an object has a position with fractional values, it will no longer align precisely with the pixels used for display on your screen. This can cause subtle aliasing issues that can affect how objects look. One way this can happen is if you try to reposition an object while the patcher view is [zoomed](#zooming).

![](../../userguide/images/48081c603b81f7421fa14b59bfd8dc25_1044.webp)

*These two multislider objects are displaying the same data, but because the object on the bottom is not pixel-aligned, the slider bars look blurry.*

There is a [patcher attribute](./inspector.md#the-patcher-inspector) called `@integercoordinates` or *Snap to Pixel* that enforces whole number coordinates for all objects in the patcher. You can also select any number of objects that you'd like to align to the pixel grid and select *Apply Grid > Apply 1x1 Pixel Grid* from the *Arrange* menu to move all selected objects to integer coordinates.

## Copying Objects

Select a group of objects and select *Copy* from the *Edit* menu to copy them to the clipboard. Select *Paste* to paste those objects into the patch. You can also select *Duplicate* to copy-paste with a single command. Finally, you can hold `option` (macOS) or `alt` (Windows) while dragging a group of selected objects to copy them before dragging.

After you *Paste* or *Duplicate* a group of objects, you can reposition the newly created group of objects. When you do, Max will remember the offset from the original object group. This lets you quickly create a large number of evenly-spaced object groups.

1. Select a group of objects
2. Copy and paste (or duplicate) that group
3. Reposition the pasted group
4. Select *Paste* or *Duplicate* to paste a new group with the same spacing.

![](../../userguide/images/82115adbb514da9644be0ca1bb49222f_554.webp)

*Paste or duplicate multiple times after spacing.*

### Copy Compressed

The *Copy Compressed* command from the *Edit* menu will copy a group of objects as compressed text. You can share this text anywhere, and restore the objects from compressed text simply by pasting, or by using the *New From Clipboard* command from the *File* menu. See the [copy compressed](./sharing.md#copy-compressed) section of the [Sharing](./sharing.md) page for more information.

## Resizing Objects

When any number of objects are selected, you can resize those objects by clicking and dragging on the white resize handles that appear. Hold shift while dragging to maintain aspect ratio while adjusting size. Note that some objects, like the [toggle](/reference/toggle) object, have an intrinsic aspect ratio that cannot be changed.

![](../../userguide/images/d1f95bb5a3cf9f1f87640cfbcf1cff8a_1004.webp)

*Resize an object using the white resize handles that appear when an object is selected.*

Objects that display text, like non-UI objects, [comment](/reference/comment)s and [message](/reference/message) boxes, have a fixed height that will not change while resizing. Instead, changing the width of the object will reflow its text. Hold shift while dragging to change the size of object's font while adjusting its width.

![](../../userguide/images/3a5716236d9aba0ac832db707975ce32_2016.webp)

*Hold shift while adjusting the size of a text object to change its font size along with its height.*

For text objects like [comment](/reference/comment) and [message](/reference/message), you can select *Fix Width* from the *Object* menu to adjust the width of the object to fit its text.

![](../../userguide/images/ba4b50c4ef3c942de0299902c63e86a9_664.webp)

*Use the Fix Width menu command to adjust the width of text objects.*

### Patching Rectangle

The position of an object in a patcher is called its **Patching Rectangle**. These four numbers determine the distance of the object from the left and top edge of the patcher, as well as its width and height. This value is also exposed as an object [attribute](./objects.md#attributes) called `@patching_rect`, and can be adjusted from the [inspector](./inspector.md).

![](../../userguide/images/8784d633411eda18360ed44794ccc65e_1040.webp)

*An object's position is determined in part by its @patching_rect attribute*

## Aligning Objects

You can align objects by selecting one of the *Align* options from the *Arrange* menu. You can align objects by their left, top, right, or bottom edge, or by their vertical or horizontal center. Most of the time, you can simply press `⌘``j` (macOS) or `CTRL``j` (Windows) for the *Auto Align* command, which will align objects automatically based on whether they take up more vertical or horizontal space.

![](../../userguide/images/178fdc6a48b77068dd8e2805a9a486df_706.webp)

*Since these objects take up more vertical space, the Auto Align command will align their left edge.*

## Distributing Objects

You can distribute objects, either vertically or horizontally, equalizing the space between each object in either direction. Select one of he *Distribute* options from the *Arrange* menu, or press `shift``option``⌘``h` (macOS) or `shift``option``CTRL``h` (Windows) for horizontal spacing, or press `shift``option``⌘``v` (macOS) or `shift``option``CTRL``v` (Windows) for vertical spacing. After distributing, adjustment handles will appear around the objects, which you can use for further equal-space adjustments.

![](../../userguide/images/138e18cb18c973600351298b42364afe_758.webp)

*After distributing, you can use handles for further refinement.*

## Grouping Objects

If you want to maintain the spacing between objects, even if one of them is moved, you can assign them to a **group** by selecting *Group Objects* from the *Arrange* menu. When one memeber of a group is selected, the whole group will have a thin black border.

When you resize a group using the resize handles, Max will scale the spacing between objects, rather than the objects themselves.

## Presentation Mode

Max is designed both as a visual programming environment and as a tool for building user interfaces. It's easy to design an interface simply by sizing and positioning objects as you'd like them to appear. However, when you want to perform with or demonstrate your patch, you might want to hide or reposition certain objects. By using **Presentation Mode**, you can configure a special appearance for your patch, showing just the most important objects.

![](../../userguide/images/fe61bef511825babb4ca4152b806de40_1076.webp)

*On the left, the patcher as it appears normally. On the right, the same patcher in presentation mode. Only the objects that have been selected for presentation mode appear.*

In order to add an object to Presentation Mode, select it and then choose *Add to Presentation* from the *Object* menu. Once added, the object will have a pink border. If you no longer want to see the object in Presentation Mode, select *Remove from Presentation* from the *Object* menu.

Adding an object to Presentation Mode simply enables the  `@presentation` or *Include in Presentation* attribute.

You can toggle between Presentation Mode and Patching Mode by selecting the *Presentation* icon from the [bottom toolbar](./patcher_window.md#bottom-toolbar), or by selecting *Presentation* from the *View* menu. An object can have a different size and position in Presentation Mode than in Patching Mode. When you toggle between the two, you will see objects animate to their new positions and sizes. In addition, you'll notice that the `@patching_rect` and `@presentation_rect` object attributes will be different, reflecting the two distinct positions for the object.

![](../../userguide/images/cba0eb3469b191bbafb81a3544afc756_1462.webp)

*The selected slider has different values for @patching_rect and @presentation_rect, and the @presentation attribute is enabled.*

If you want a patcher to open in Presentation Mode by default, enabled the *Open in Presentation* [attribute](./objects.md#attributes) in the [patcher inspector](./inspector.md#the-patcher-inspector). This can be especially useful for [bpatchers](./bpatchers.md) that you intend to use as high-level modules.

## Object Ordering

Whenever you add a new object to your patcher, Max adds it on top of any existing objects. By selecting *Send Backward* or *Send to Back* from the *Arrange* menu, you can instead have other objects draw on top of the selcted object. The commands *Bring Forward* and *Bring to Front* instead cause an object to be rendered on top of other objects.

![](../../userguide/images/1add872dd225ea4d8037a5d9c1d460e2_500.webp)

*After selecting Send Backward, the newly created dial renders behind the cycle~ object.*

By making parts of some objects transparent, you can create compound UI object by layering existing objects in a clever way. You might find the attribute `@ignoreclick` useful in this case.

## Foreground and Background

Max patchers provide a simplified implementation of a layering system, with a foreground and a background layer. The main goal of this system is to make it easier to separate documentation objects like [comment](/reference/comment) and [panel](/reference/panel) from logical objects that affect the behavior of the patcher. Objects in the background will always be rendered behind objects in the foreground, though both may appear in Presentation Mode.

By default, all objects are added to the foreground. You can add an object to the background by selecting *Include in Background* from the *Arrange* menu. You can hide and show the background and foreground by selecting *Hide Background* and *Hide Foreground* from the *View* menu. It can also be very useful to lock the background, which you can do by selecting *Lock Background* from the *View* menu. When the background is locked, objects in the background cannot be selected. This makes it possible to rearrange objects in the foregroudn without background objects getting in the way.

![](../../userguide/images/bdad3e6da04001a47354204d513d98c0_754.webp)

*The panel object (drawing the rounded rectangle border) cannot be selected, because it's included in the background and the background is locked.*

## The Grid

To make it easier to lay out objects visually, you can enable the grid by selecting *Grid* from the *View* menu, or by clicking the *Grid* icon in the [bottom toolbar](./patcher_window.md#bottom-toolbar). The grid is only visible when the patcher is in *Edit* mode, and will disappear when the patcher is locked.

![](../../userguide/images/4faea3e35b587c30d50d84a5b5913769_304.webp)

*Enabling the grid may make object layout more consistent and readable.*

By default, the grid is simply a visual indicator, and objects will not be aligned to the grid while dragging. Choose *Snap to Grid* from the *Arrange* menu, and objects will always be alignd to the grid when you reposition them with the mouse. With this option enabled, objects will also snap to the grid when you resize them. While repositioning or resizing, you can hold down the `⌘` (macOS) or `CTRL` (Windows) key to temporarily disable snapping.

![](../../userguide/images/4675560eed16c9919d1aba7f9207b4a1_1068.webp)

*Object before and after grid-alignment*

After enabling *Snap to Grid*, objects that were positioned without this option enabled may not be aligned to the grid, and will not be aligned automatically. To align existing objects to the grid, select *Apply Grid > Apply Current Grid to Position* or *Apply Grid > Apply Current Grid to Position and Size* from the *Arrange* menu.

You can change the size of the grid using the *Grid Size* [patcher attribute](./inspector.md#the-patcher-inspector), visible from the [patcher inspector](./inspector.md#the-patcher-inspector).

![](../../userguide/images/cc28a4cc3216615ca59eb80b88f863c6_892.webp)

*The Grid Size attribute in the patcher inspector*

## Routing Patch Cords

To keep your patcher looking clean and organized, you can create [segmented patch cords](./patch_cords.md#segmented-patch-cords), or you can have Max [route the patch cords](./patch_cords.md#aligning-and-routing-patch-cords) for you automatically. Routed patch cords are segmented in a way that tries to use only right angles while also avoiding intersecting other objects.

![](../../userguide/images/e880488db7359797964de3f0ba88f6ec_580.webp)

*A patch cord after automatic routing*

## Changing Colors

You can change the appearance of most parts of the patcher, including the color of objects, patch cords, and the patcher background. Color changes can be applied individually, or as a [style](./styles.md) across the whole patch.

- Change the color and appearance of the patcher itself using the [patcher inspector](./inspector.md#the-patcher-inspector).
- Change the appearance of objects by adjusting each object's individual [attributes](./objects.md#attributes), by setting a [style](./styles.md) for each object, or by setting a [style](./styles.md) for the patcher.
- You can also change the [color of patch cords](./patch_cords.md#coloring-patch-cords) in your patcher.

## Zooming

You can adjust the zoom level of your patcher, either zooming in to make more precise adjustments, or zooming out to see more objects at once.

- Find a precise zoom level using the *Zoom* control in the [top toolbar](./patcher_window.md#top-toolbar).
- Select *Zoom In* from the *View* menu to zoom in, or *Zoom Out* from the *View* menu to zoom out.
- Press `z` to zoom in, or `shift``z` to zoom out.
- Use the two finger "pinch" gesture to zoom in or out with precise control.

## Multiple Views

It's possible to open multiple views of the same patcher. This could let you view a patcher in patching and [presentation mode](#presentation-mode) at the same time, or view a patch at two different zoom levels at once.

Create a new view of the current patcher using the *Patcher Window* icon in the [*Bottom Toolbar*](./patcher_window.md#bottom-toolbar).

You can also create a new view of a [*bpatcher*](./bpatchers.md) by right-clicking the bpatcher and selecting `Object > New View` from the contextual menu.

![](../../userguide/images/4ca80c6a1f633599107b591399bec341_1300.webp)

## Patcher Attributes

Behind the scenes, the patcher is a Max [object](./objects.md) like any other, and many aspects of the patcher can be controlled with [attributes](./objects.md#attributes).

- Whether the patcher opens in presentation mode
- The color of the patcher background
- The spacing of the grid
- Whether the [toolbars](./patcher_window.md) are pinned or unpinned

Access these patcher attributes by using the [patcher inspector](./inspector.md#the-patcher-inspector) in the Inspector sidebar.

## Key Commands

As you patch, you'll find there are several things that you'll do very frequently:

- Creating a new object
- Adding a comment
- Showing a highlight
- Viewing a list of recently created objects
- Adding a button, slider, or toggle

All of these common actions have a **Key Command** associated with them. You can press a single keyboard key (`n` to make a new object, `r` to view recent objects, etc.) to perform the associated action. Most importantly, you can press `x` at any time to view a list of all available key commands.

![](../../userguide/images/2072edae4b9831d046b69591ffd461ab_654.webp)

*Press x anywhere in an unlocked patcher to view a list of key commands.*

## Patching Mechanics

The Max patching interface supports a handful of useful shortcuts called Patching Mechanics. These are enabled by default, and you can toggle them on and off using the *Enable Patching Mechanics* preference in [Max's preferences](./preferences_and_settings.md). These shortcuts make it easier to work with your patcher by reducing the amount of precise clicking needed to create and arrange objects. See [Patching Mechanics](./patching_mechanics.md) for more information.

## Finding Objects and Text

Select *Find...* from the *Edit* menu to search for text in your patcher. Max will display a search interface at the top of your patcher view.

![](../../userguide/images/051583db7b79903766af4d2206d00f6e_1182.webp)

As you enter your search text, Max will show you all of the objects whose text matches your query. It can also identify objects that do not match in the current patcher, but which match in some [subpatcher](./subpatchers.md). Click on the *in a subpatcher* text in the search interface to reveal the subpatcher with the matching object.

![](../../userguide/images/051583db7b79903766af4d2206d00f6e_1182.webp)

*The 'effects' subpatcher contains a cycle~ object, so the search view indicates that there are additional matches within a subpatcher.*

## Patching Margin

By default, Max will only allow scrolling only until the object in the bottom-right of your patcher is just in view. That means that even if the current view is full of objects, you won't be able to scroll to reveal more empty space.

![](../../userguide/images/ac2dfc903b178c69e488df14ec176293_1184.webp)

*Even though the patcher view is full, there still aren't any scroll bars.*

You might prefer to allow scrolling no matter what, so that you can always scroll in order to have more empty space to patch in. Enable the *Patching Margin* icon in the [bottom toolbar](./patcher_window.md#bottom-toolbar) in order to add additional space to the patcher view to the bottom and right.

![](../../userguide/images/5d4b10c837c6665995126e19233b5974_1184.webp)

*With Patching Margin enabled, scroll bars appear when in Edit Mode, giving you more room to patch in*

## Reinitialize

You can bring a patcher back to an initial state by selecting *Reinitialize* from the *Edit* menu. This has two effects:

- Sends a `loadbang` to the patcher, triggering any [loadbang](/reference/loadbang) objects in the patcher.
- Resets all [parameters](./parameter_mode.md) to their initial value.

Reinitialize works especially well with patchers that take advantage of [parameter-aware](./parameter_mode.md) objects
