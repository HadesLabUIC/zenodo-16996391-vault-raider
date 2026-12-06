#include <windows.h>
#include <stdio.h>

HHOOK hHook = NULL;
bool alertDisplayed = false;  // Flag to track if alert window is currently displayed

// Hook procedure callback function
LRESULT CALLBACK LowLevelKeyboardProc(int nCode, WPARAM wParam, LPARAM lParam)
{
    if (nCode == HC_ACTION)
    {
        KBDLLHOOKSTRUCT* pKbdLLHookStruct = (KBDLLHOOKSTRUCT*)lParam;

        // Check if the event was injected
        if (pKbdLLHookStruct->flags & LLKHF_INJECTED && !alertDisplayed)
        {
            // Synthetic key press detected and no alert currently shown
            alertDisplayed = true;  // Set flag to indicate alert is being shown

            // Display alert window
            MessageBox(NULL, L"Synthetic key press detected!", L"Alert", MB_OK | MB_ICONEXCLAMATION);

            // Reset flag once alert is closed
            alertDisplayed = false;
        }
    }
    // Pass the event to the next hook in the chain
    return CallNextHookEx(hHook, nCode, wParam, lParam);
}

int main()
{
    MSG msg;

    // Install the low-level keyboard hook
    hHook = SetWindowsHookEx(WH_KEYBOARD_LL, LowLevelKeyboardProc, NULL, 0);
    if (hHook == NULL)
    {
        printf("Failed to install hook!\n");
        return 1;
    }
    printf("Hook installed. Monitoring for synthetic key presses...\n");

    // Message loop to keep the application running
    while (GetMessage(&msg, NULL, 0, 0))
    {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }

    // Unhook before exiting
    UnhookWindowsHookEx(hHook);
    return 0;
}
