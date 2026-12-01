# Max/MSP User Guide

Topic guides converted from the Cycling '74 documentation.

- [Ableton DSP](abl.md)
- [Abstractions](abstractions.md) — Creating reusable functionality using abstractions, saved patchers that can be loaded in other patchers
- [Action Menu](action_menu.md) — Using the action menu to explore, transform, and interact with objects in your patcher.
- [Arrays](arrays.md) — The array data type in Max, for storing ordered data. Generally a more powerful version of lists.
- [Multi-Channel Audio I/O](audio_channels.md) — Mapping audio channesl in and out of Max
- [bpatchers](bpatchers.md) — Open a view into a subpatcher with a bpatcher, letting you create modular abstractions with custom user interfaces.
- [Color Palette](color_palette.md) — How to select and edit colors in Max, and the difference between fixed and dynamic colors
- [Color Themes](color_themes.md) — Styling and theming the whole Max application, including the appearance of the application UI
- [Controlling Max with Messages](controlling_max_with_messages.md) — Sending messages direclty to the global max object, to script and control the whole application
- [Conversion Cheat Sheet](conversion.md) — Common conversions in Max, organized into a quick-reference cheat sheet
- [Custom UI Objects](custom_ui_objects.md) — How to customize the appearance of Max UI objects, using jspainter to define drawing with JavaScript
- [Debugging and Probing](debugging_and_probing.md) — How to debug a Max patcher, and how to activate probe to inspect the data flowing on message, signal, and matrix patch cords
- [Dictionaries](dictionaries.md) — The dictionary data type in Max, a named container for JSON-style key-value pair data
- [The Documentation Window](documentation_window.md) — How to use the documentation window itself to find guides, reference pages, and package documentation
- [Dynamic Colors](dynamic_colors.md) — Dynamic colors automatically follow the active Max theme, so your interface can update its colors in different contexts.
- [Error Messages](error_messages.md) — List of common error messages that may appear when working with Max
- [External Text Editor](external_text_editor.md) — How to configure Max to use an external text editor, rather than the built-in editor
- [Externals](externals.md) — Externals are compiled Max objects that can be loaded and run dynamically by Max.
- [Extras Menu](extras_menu.md) — Max's Extras menu provides quick access to frequently used patchers
- [File Browser](file_browser.md) — The File Browser is a graphical interface to the search path, and can find and group files.
- [File Types](filetypes.md) — A list of all of the four-character or FourCC codes that Max recognizes
- [Format Palette](format_palette.md) — Working with the format palette to define the appearance of the current patcher, and to create new named styles
- [Frequency Domain Processing](frequency_domain.md) — Performing a Fourier transform on an audio signal in Max, and working with signals in the frequency domain

### gen/

- [Gen Overview](gen/_gen_overview.md) — Overview of Gen, the graph-based programming language for low-level signal processing.
- [Gen Common Operators](gen/gen_common_operators.md) — List of Gen operators shared between DSP Gen and Jitter Gen
- [GenExpr](gen/gen_genexpr.md) — Documentation for GenExpr, the expression language used by Gen and inside of Gen codebox
- [Jitter Operators](gen/gen_jitter_operators.md) — List of Gen operators exclusive to Jitter Gen
- [gen~ Operators](gen/gen~_operators.md) — List of Gen operators exclusive to gen~ or signal-rate Gen
- [Glossary of Common Terminology](glossary_common_terms.md) — List of terms in Max and their defintions
- [Illustration Mode](illustration_mode.md) — Slow down the operation of a Max patcher and observe messages flowing one by one.
- [Inspector](inspector.md) — The sidebar inspector lets you configure objects by changing attributes, and lets you change patcher-specific options
- [Integers and Floats](integers_vs_floats.md) — Knowing the difference between integers and floats is important to working with Max.
- [JavaScript](javascript.md) — Extend the functionality of Max by writing JavaScript code

### jitter/

- [Depth Testing and Layering](jitter/depth_layer_blend.md) — Managing compositing in Max, for object occlusion and transparency. Using both the depth buffer as well as explicit layering.
- [Geometry Objects](jitter/geometry.md) — The Jitter Geometry objects, used to create half-edge structures for shapes that can be warped and transformed dynamically
- [Graphics Engine](jitter/graphics_engine.md) — The different graphics engines available in Max, how to change them, and the differences between the two
- [Graphics Processing](jitter/graphics_processing.md) — How graphics processing works in Max. How to perform basic graphics processing techniquest like defining a context, positioning the camera, adding lighting, and configuring materials.
- [Jitter expr](jitter/jitter_expr.md) — The Jitter expression language, used by the jit.expr object to define per-pixel calculations.
- [The JXS File Format](jitter/jxs_file_format.md) — How to define custom shader graphs using the JXS file format. Includes loading and connecting shaders, defining parameters, binding textures, and more.
- [Jitter Matrix](jitter/matrix.md) — Defining and working with the matrix data type in Jitter, which manages multidimensional datasets as seen in video and graphics processing.
- [Render Passes](jitter/render_passes.md) — Working with multiple render passes to apply post-processing effects
- [Textures](jitter/textures.md) — Defining and working with textures, multidimensional data that resides on the GPU
- [Video Engine](jitter/video_engine.md) — How to change the video engine in Max, and the differences between the various video engines.
- [Video](jitter/video.md) — Working with video in Max. Suggestions for various encodings, and how to send video to other applications for recording.

### lua/

- [jit.gl.lua Color Bindings](lua/jit_gl_lua_color_bindings.md) — jit.gl.lua Color Bindings
- [jit.gl.lua OpenGL Bindings](lua/jit_gl_lua_opengl_bindings.md) — jit.gl.lua OpenGL Bindings
- [jit.gl.lua OpenGL GLU Bindings](lua/jit_gl_lua_opengl_glu_bindings.md) — jit.gl.lua OpenGL GLU Bindings
- [jit.gl.lua Overview](lua/jit_gl_lua_overview.md) — Overview of Lua embedding in Jitter OpenGL
- [jit.gl.lua Vector Math](lua/jit_gl_lua_vector_math.md) — jit.gl.lua Vector Math

### m4l/

- [Max for Live Overview](m4l/_m4l_overview.md) — Overview of Max for Live, building devices, connecting MIDI and audio from Live to Max
- [Live API Overview](m4l/live_api_overview.md) — An overview of the Live API and its structure
- [Creating Devices that use the Live API](m4l/live_api.md) — A guide to creating devices that use the Live API
- [Creating Audio Effect Devices](m4l/live_audiodevices.md) — Learn how to create audio effect devices
- [Automation](m4l/live_automation.md) — Automation and how to access automation data in Max for Live
- [Creating Max for Live Devices](m4l/live_creatingdevices.md) — A short primer on creating Max for Live Devices
- [Working With Files in Max for Live](m4l/live_files.md) — File handling and working with file-based resources in Max for Live
- [Freezing Max for Live Devices](m4l/live_freezing.md) — A guide on freezing Max for Live devices
- [Max for Live Limitations](m4l/live_limitations.md) — Outline of limitations in Max for Live, ranging from audio, mc, presets and authorization
- [Creating MIDI Effects](m4l/live_midieffects.md) — A short primer on creating MIDI effects in Max for Live
- [Max for Live MIDI Tools](m4l/live_miditools.md) — A guide on how to create both transformation and generator MIDI Tools
- [Device Parameters in Max for Live](m4l/live_parameters.md) — Dealing with parameters and their interaction with Live sets
- [The Parameters Window](m4l/live_parameterswindow.md) — View, access and modify parameters and their properties in a device
- [Using {pattr} in Live Devices](m4l/live_pattr.md) — Outline of various complexities when working with pattr in Max for Live
- [Presets](m4l/live_presets.md) — Handling preset storage in Max for Live devices
- [Preview Mode](m4l/live_preview.md) — Understanding preview mode while editing Max for Live devices
- [Resolving Conflicts in Frozen Devices](m4l/live_resolveconflicts.md) — Understand how to manage conflict resolution with device dependencies when freezing
- [Sharing Max for Live Devices](m4l/live_sharing.md) — A short guide on sharing Max for Live devices
- [Using Symbols in Max for Live](m4l/live_symbols.md) — Properly utilising symbols unique to Max for Live
- [Timing and Synchronization in Max for Live](m4l/live_timing.md) — Managing timing and synchronization in Max for Live devices
- [Unfreezing Devices](m4l/live_unfreezing.md) — A guide on un-freezing Max for Live devices
- [User Interfaces in Max for Live](m4l/live_userinterfaces.md) — Create and manage user interfaces in Max for Live devices
- [Mapping](mapping.md) — Create a mapping to bind MIDI input or keyboard presses to parameter-enabled objects
- [Max Console](max_console.md) — View printed messages in the Max Console
- [The define Message](max_define.md) — Use the define message to Max to create macros that create top-level objects out of specific object configurations

### mc/

- [Multichannel Delay Systems](mc/mc_audio_delays.md) — Best practices for building multichannel delay systems with MC
- [MC Channel Topology](mc/mc_channel_topology.md) — Mixing channels from synthesis to physical outputs, including mixing down to stereo
- [MC Dynamic Routing](mc/mc_dynamic_routing.md) — Using send and receive, or matrix controllers with multichannel signals
- [Processing Events from MC Objects](mc/mc_events_newfunctions.md) — MC objects make list events, with one element for each channel
- [MC Event Objects](mc/mc_events_newobjects.md) — List of MC objects that convert, generate, or work with events
- [MC Function Generators](mc/mc_function_generators.md) — Description of the mc.evolve~ and mc.gradient~ function generator objects
- [Using mc.gen with the MC Wrapper](mc/mc_gen_event_wrapper.md) — Create algorithms for controlling objects in the MC wrapper for mc.gen
- [MC Gen Instances](mc/mc_gen_instances.md) — MC gen objects can host one or multiple patches
- [Gen Features for MC](mc/mc_gen_newfeatures.md) — Overview of gen features for MC, including expr and hot attributes
- [MC Gen Operators](mc/mc_gen_newobjects.md) — Description of the mc_channel and mc_channelcount Gen operators
- [MC and Gen](mc/mc_gen.md) — Overview of the difference between the mc.gen~, mcs.gen~ and mc.gen objects
- [Generating Values for All MC Wrapper Instances](mc/mc_generated_messages.md) — The MC Wrapper lets you treat all the objects within it as a space that can be changed globally with a single message
- [MC and Max for Live](mc/mc_maxforlive_interface.md) — Working with MC in Max for Live
- [MC vs MCS Objects](mc/mc_mcvsmcs.md) — Differences between mc and mcs family of objects
- [Messages to the MC Wrapper](mc/mc_messages_to_wrapper.md) — The wrapper holds one or more instances of an object. Using features specific to the wrapper, you can address all instances at once or target specific instances.
- [MC Mixing and Panning](mc/mc_mixing_panning.md) — Using mc.mixdown~ to map from multiple channels to fewer channels, with panning
- [MC Recording and Playback](mc/mc_multichannel_sources.md) — Techniques for using MC objects to record and play from buffers
- [MC Patchcords](mc/mc_patchcords.md) — Properties and behavior of MC patch cords
- [Using Plug-ins with MC](mc/mc_plugins.md) — In MC, you can work with multiple copies of a plug-in to produce multiple channels of audio, or use multi-channel inputs and output with a single copy of the plug-in.
- [Polyphony with Multiple Patchers](mc/mc_poly_multiple_patchers.md) — Load multiple distinct patchers with mc.poly~
- [Polyphony Using mc.poly~](mc/mc_poly_newfeatures.md) — Managing audio input and output from mc.poly~
- [MC Managed Polyphony](mc/mc_poly_without_polytilde.md) — Busy maps and using mc.noteallocator and mc.voiceallocator instead of poly~ for polyphony
- [MC Polyphony](mc/mc_polyphony.md) — Overview of objects and documentation for polyphony with MC
- [MC Signal Manipulation Objects](mc/mc_signals_newobjects.md) — MC includes a number of objects that are useful for combining, separating, and transforming multichannel signals.
- [MC Spatialization](mc/mc_spatialization.md) — Objects and documentation for spatialization in MC
- [MC Visualization and Probing](mc/mc_visualization.md)
- [MC Wrapper](mc/mc_wrapper.md) — The permits you to control all of the objects at once with one message or target individual objects.
- [MC](mc.md) — Combine multiple signal channels into one patch cord, and use mc objects to process signals in parallel
- [Message Types](message_types.md) — All of the different types of messages that pass between objects
- [Messages](messages.md) — Details of how messages are structured, and how they pass between objects
- [MIDI](midi.md) — Working with MIDI in Max, including MIDI objects and configuration options for MIDI input and output
- [What's New in Max 9](new_in_max9.md) — New features in Max 9
- [Non-real-time Processing](non_realtime.md) — Processing audio in non-real-time, for intensive or batch processing
- [Object Reference](object_reference.md) — Access detailed documentaion of every object, including messages and attributes that the object understands
- [Objects](objects.md) — The basic unit of processing in Max is the object, and patchers define behavior by connecting objects together
- [OpenSoundControl (OSC)](OSC.md) — Use OpenSoundControl to control parameters in Max, and send OSC out of Max
- [Package Manager](package_manager.md) — Extend the functionality of Max by installing packages from tool developers
- [Packages](packages.md) — How to structure a package, documentation for package developers
- [Connecting Parameters](param_connect.md) — Automatically bind parameters to UI objects
- [Parameter Mode](parameter_mode.md) — Working with parameters, and enabling parameters for objects that support them
- [Patch Cords](patch_cords.md) — Different kinds of patch cords, and the data they carry
- [Patcher Lifecycle](patcher_lifecycle.md) — What happens when you open and close a patch, and in what order
- [Patcher Window and Toolbars](patcher_window.md) — Each of the Max toolbars, and other functions available in the Max window
- [Patching Mechanics](patching_mechanics.md) — Convenient features that make it easier to work with objects and patch cords
- [Patching](patching.md) — How to create, connect, and configure objects.
- [Saving State with pattr](pattr.md) — Using the pattr system to save the state of a patch, including the parameter values of objects
- [Plugins](plugins.md) — Using VST, Audio Unit, and Max for Live device plugins in Max
- [Polyphony](polyphony.md) — Route messages to different parts of the patch, in order to support playing chords and other polyphonic tasks
- [Preferences](preferences_and_settings.md) — All of the preferences in Max and their functions
- [Presets and Interpolation](presets_and_interpolation.md) — Creating presets in Max, and preset interpolation
- [Projects](projects.md) — Organize together multiple patchers, along with their dependencies, into a project. Projects make it easy to share complex patchers with lots of media files
- [Prototypes](prototypes.md) — Create a named configuration of a UI object that can be recalled later
- [Recording and Exporting](recording.md) — Recording audio in Max
- [REPL](repl.md) — The Read Evaluate Print Loop feature lets you send messages to Max objects using text
- [RNBO](rnbo.md) — A library and toolchain that can take Max-like patches and export them as portable code
- [Sample Accurate Messages](sample_accurate_messages.md) — Certain high-priority messages can be scheduled to execute within an audio block on the appropriate sample
- [Scheduler and Priority](scheduler.md) — Determining how Max messages are handled and executed
- [Scripting](scripting_overview.md) — Control Max's behavior using various scripting mechanisms
- [Search Path](search_path.md) — Max finds files by name using the search path, defining where Max looks
- [Sharing Patchers](sharing.md) — Several techniques for sharing large and small patchers
- [Search](sidebar_search.md) — Use the sidebar search to find object reference pages, API docs, patchers, plugins, articles, and more.
- [Snapshots](snapshots.md) — Save the state of parameters for plug-ins, patchers, and RNBO devices
- [Snippets](snippets.md) — Create small, reusable collections of objects called snippets
- [Standalones and Collectives](standalones_and_collectives.md) — Run Max patchers without Max by creating a standalone application
- [Strings](strings.md) — Data container for text characters
- [Styles](styles.md) — Define the appearance of objects, patch cords, and the patchre itself, then save that configuration as a named style
- [Subpatchers and Encapsulation](subpatchers.md) — Fold multiple objects into a single, enclosed subpatcher, for better organization and reuse
- [Syntax Coloring](syntax_coloring.md) — Special coloring for different parts of an object box should make it easier to identify the functionality of a patcher
- [Templates](templates.md) — A template is a starting point for a Max patcher, which you can save and make into the default
- [Time Value Syntax](time_value_syntax.md) — Max uses a special syntax to define units of time that are relative to given time signature
- [Transport](transport.md) — Organize events in time with the transport, which has a tempo, time signature, and controls to start, stop, and rewind
- [Web Browser and jweb](web_browser.md) — Use the jweb object to embed a web page in a Max patcher
