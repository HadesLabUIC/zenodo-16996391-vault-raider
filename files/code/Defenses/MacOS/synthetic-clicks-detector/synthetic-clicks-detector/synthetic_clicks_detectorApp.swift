import SwiftUI
import CoreGraphics
import AppKit
import Cocoa

@main
struct synthetic_clicks_detectorApp: App {
    @NSApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            ContentView()
                .frame(width: 0, height: 0)
        }
    }
}

class AppDelegate: NSObject, NSApplicationDelegate {
    var window: NSWindow?

    func applicationDidFinishLaunching(_ notification: Notification) {
        if let window = NSApplication.shared.windows.first {
            self.window = window
            window.setContentSize(NSSize(width: 0, height: 0))
            window.isOpaque = false
            window.alphaValue = 0
            window.level = .screenSaver
            
            if let screen = NSScreen.main {
                let screenFrame = screen.frame
                let windowFrame = window.frame
                let centerX = (screenFrame.width - windowFrame.width) / 2
                let centerY = (screenFrame.height - windowFrame.height) / 2
                window.setFrameOrigin(NSPoint(x: centerX, y: centerY))
            }
            
            window.orderOut(nil)
        }
    }
}

struct ContentView: View {
    @State private var showAlert = false
    @State private var alertMessage = ""

    var body: some View {
        VStack {
            Text("Monitoring Key Events")
                .padding()
                .hidden()
        }
        .alert(isPresented: $showAlert) {
            Alert(title: Text("Synthetic Key Event Detected"),
                  message: Text(alertMessage),
                  dismissButton: .default(Text("OK")))
        }
        .onAppear {
            startKeyPressMonitoring { processID, processUID in
                alertMessage = "Synthetic key event detected from process \(processID) with UID \(processUID)"
                showAlert = true
                // Bring the app to the foreground to show the alert
                NSApplication.shared.activate(ignoringOtherApps: true)
            }
        }
    }
}

func keyPressEventCallback(proxy: CGEventTapProxy, type: CGEventType, event: CGEvent, userInfo: UnsafeMutableRawPointer?) -> Unmanaged<CGEvent>? {
    if type == .keyDown {
        let processID = event.getIntegerValueField(.eventSourceUnixProcessID)
        let processUID = event.getIntegerValueField(.eventSourceUserID)

        let osID: Int64 = 0
        let rootUID: Int64 = 0
        let hidUID: Int64 = 244

        if processID != osID && processUID != rootUID && processUID != hidUID {
            // Use the userInfo pointer to retrieve the closure
            if let callback = userInfo?.assumingMemoryBound(to: ((Int64, Int64) -> Void).self).pointee {
                callback(processID, processUID)
            }
        }
    }
    return Unmanaged.passUnretained(event)
}

func startKeyPressMonitoring(onSyntheticEventDetected: @escaping (_ processID: Int64, _ processUID: Int64) -> Void) {
    let eventMask = (1 << CGEventType.keyDown.rawValue) | (1 << CGEventType.keyUp.rawValue)
    
    // Store the closure using Unmanaged
    let callback = UnsafeMutablePointer<((Int64, Int64) -> Void)>.allocate(capacity: 1)
    callback.initialize(to: onSyntheticEventDetected)

    guard let eventTap = CGEvent.tapCreate(tap: .cgSessionEventTap,
                                           place: .headInsertEventTap,
                                           options: .defaultTap,
                                           eventsOfInterest: CGEventMask(eventMask),
                                           callback: keyPressEventCallback,
                                           userInfo: callback) else {
        print("Failed to create event tap")
        callback.deinitialize(count: 1)
        callback.deallocate()
        return
    }

    let runLoopSource = CFMachPortCreateRunLoopSource(kCFAllocatorDefault, eventTap, 0)
    CFRunLoopAddSource(CFRunLoopGetCurrent(), runLoopSource, .commonModes)
    CGEvent.tapEnable(tap: eventTap, enable: true)
}
