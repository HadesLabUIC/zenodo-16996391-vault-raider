# 1Password Attack

## Modes
We have designed our attack so that it can be run in three modes:
 - Stealth: the malicious operations are completely hidden from the user sight.
 - Semi Showcase: the malicious operations are shown, but not completely.
 - Full Showcase: the malicious operations are completely shown.

 To switch mode, change the variable named ``STEALTH_LEVEL`` on the top of ``main.js`` file in this way:
 - Stealth: ``STEALTH_LEVEL = 2``
 - Semi Showcase: ``STEALTH_LEVEL = 1``
 - Full Showcase: ``STEALTH_LEVEL = 0``

 ## Target Apps
 The targeted apps/websites can be changed by modifying the constant ``credentialsNoOtp`` into ``credentials.js``.

 It is treated like a json object, so you can add a new target by adding an object with this structure:
 ```
{
    target: 'target_name',
    possible_names: ['possible_name_1', 'possible_name_2', ...]
}
 ```

 where ``target_name`` can be any string, and ``possible_name_x`` are the possible names under which the credentials for the target could have been saved into 1Password vault (i.e. the stealing attempts will be made on this array).

 ## Stealing OTPs (One-Time-Passwords)
 The attack is designed with the possibility of stealing also OTPs from 1Password vault. In order to do it change the value of the variable named ``INCLUDE_OTP`` on the top of ``main.js`` to ``true``, and set up the targeted apps/websites by modifying the constant ``credentialsOtp``, instead of ``credentialsNoOtp`` (located into the file ``credentials.js``).


## Build Instructions
Follow these steps to build and run the malicious applications:
1. Extract the content of the zip file into a folder.
2. Open a terminal at the folder when you extracted the files.
3. Compile in this way:
    ```
    npm install
    npm run make
    ```
4. Navigate to ``/out/1password-attack-xxxx`` where *xxxx* is your own architecture.
5. Run the executable ``1password-attack.app``