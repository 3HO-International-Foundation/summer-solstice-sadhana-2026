import Foundation
import Capacitor

/// The app's web view controller (set as the custom class in Main.storyboard).
///
/// It only swaps Capacitor's router for one that understands the Next.js static
/// export. See `StaticExportRouter`.
class AppViewController: CAPBridgeViewController {
    override func router() -> Router {
        return StaticExportRouter()
    }
}

/// Maps an extensionless URL to the page the static export wrote for it:
/// `/program` → `/program.html`, `/program/<id>` → `/program/<id>.html`.
///
/// Capacitor's default router answers *every* extensionless path with
/// `/index.html` (the app Home). Client-side navigation never asks for those
/// paths, but a full document load does: iOS reloads the web view at its current
/// URL after killing the web content process in the background, and Next.js falls
/// back to a hard navigation when a client navigation fails. The Home then
/// rendered under `/program`, and Next.js cached that tree for the URL, so every
/// later link to Program showed the Home until the app was restarted.
///
/// Paths with no exported page still get `/index.html`, as before.
struct StaticExportRouter: Router {
    var basePath: String = ""

    func route(for path: String) -> String {
        let pathUrl = URL(fileURLWithPath: path)
        guard pathUrl.pathExtension.isEmpty else {
            return basePath + path
        }

        var page = path
        while page.count > 1 && page.hasSuffix("/") {
            page.removeLast()
        }
        if page.count > 1 {
            let candidate = basePath + page + ".html"
            if FileManager.default.fileExists(atPath: candidate) {
                return candidate
            }
        }

        return basePath + "/index.html"
    }
}
