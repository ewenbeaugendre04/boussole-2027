import Foundation
import WebKit
import UniformTypeIdentifiers

/// Sert les fichiers du dossier « web » de l'appli sous l'adresse « jeu://local/… ».
final class FichiersDuJeu: NSObject, WKURLSchemeHandler {
    static let schema = "jeu"
    private let racine: URL? = Bundle.module.url(forResource: "web", withExtension: nil)

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let racine else { return task.didFailWithError(URLError(.badURL)) }
        var chemin = url.path.removingPercentEncoding ?? url.path
        if chemin.isEmpty || chemin == "/" { chemin = "/index.html" }
        let fichier = racine.appendingPathComponent(String(chemin.dropFirst())).standardizedFileURL
        // sécurité : jamais en dehors du dossier « web »
        guard fichier.path.hasPrefix(racine.standardizedFileURL.path), let data = try? Data(contentsOf: fichier) else {
            return task.didFailWithError(URLError(.fileDoesNotExist))
        }
        let type = UTType(filenameExtension: fichier.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        let reponse = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                      headerFields: ["Content-Type": type, "Content-Length": "\(data.count)", "Cache-Control": "no-cache"])!
        task.didReceive(reponse)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}
