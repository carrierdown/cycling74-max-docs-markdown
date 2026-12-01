# live.banks

**Module:** m4l · **Category:** Live Control Surface

> Manage Max for Live Device banks for Push controllers.

Create, edit and delete Max for Live Device parameter banks, as displayed on Ableton's Push controllers. Banks are saved with the device, but can be modified in real-time to cause updates on the Push display. For instance, you might want to reveal or hide particular parameters within a bank depending on device state.

**Tags:** Live, Live Control Surface

## Inlets

- **0**: Message in

## Outlets

- **0**: Color in RGBA Format

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Double-click to open the Parameter Banks window.

Double-click to open the Parameter Banks window. Only available in the editor, this feature is disabled inside of Live.

### `delete bank_id`

Delete an existing bank.

Delete a parameter bank. Deleting a bank will decrement the index of the banks with higher indices.

### `edit bank_id bank_name bank_parameters?`

Edit an existing bank.

Edit a parameter bank, specified by *bank_id* (0-indexed). To change the bank name, pass a new name as *bank_name*, or pass `-` (minus) to use the existing name. The optional list of parameters should be a list of index/name pairs in the form *parameter_index* *parameter_name*. For instance, `edit 0 newname 0 foo 2 bar 4 - 5 bap` would change the name of bank 0 to *newname* and modify parameter encoder slot 0 to use the parameter *foo*, slot 2 to use the parameter *bar*, eliminate the parameter in slot 4, and assign slot 5 to the parameter named *bap*. To add button assignments, add the word `@buttons` after the list of encoder assignments, followed by a list of parameters using the same format as above.

### `getcount`

Report the current number of banks.

Sends the `count` message from the outlet, followed by the number of banks.

### `getname bank_id`

Report the name of a bank.

Sends the `name` message from the outlet, followed by the index (int) and name (symbol) of the specified bank.

### `getparameters bank_id`

Report the parameters in a bank.

Sends the `parameters` message from the outlet, followed by the index (int) of and a list of parameter names (symbol) in the specified bank.

### `new bank_id bank_name bank_parameters?`

Create a parameter bank.

Create a bank at the index specified by *bank_id* (0-indexed). If a bank already exists at that index, the new bank will be inserted at the specified index and all higher-indexed banks will have their indices incremented. The bank requires a name, specified by *bank_name*. The list of parameters should be a list of up to 8 symbols, specifying the parameter name for bank encoder slots 0-7. A `-` (minus) can be used to indicate that a slot should have no parameter associated with it. To add button assignments, add the word `@buttons` after the list of encoder assignments, followed by a list of parameters using the same format as above. Note: when creating banks, it is possible to specify indices higher than the bank count. That is, one could start with an empty set of banks and create bank 3 first. In that case, dummy banks will be created in slots 0, 1 and 2. Dummy banks are displayed with grey text in the Parameter Banks window. Editing a dummy bank will cause it to become a 'real' bank. Creating a new bank at the index occupied by a dummy bank will replace the dummy bank in-place, rather than performing an insert.

## See Also

- [live.arrows](live.arrows.md)
- [live.button](live.button.md)
- [live.dial](live.dial.md)
- [live.drop](live.drop.md)
- [live.gain](live.gain.md)
- [live.line](live.line.md)
- [live.numbox](live.numbox.md)
- [live.slider](live.slider.md)
- [live.tab](live.tab.md)
- [live.toggle](live.toggle.md)
