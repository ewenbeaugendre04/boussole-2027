import SwiftUI
import WebKit

/// Le jeu est une page web embarquée dans l'appli (dossier « web »), servie par une adresse interne
/// « jeu://local/… » : ainsi tout fonctionne hors ligne, la sauvegarde (localStorage) est conservée
/// et le jeu peut charger ses images comme sur le site.
struct JeuView: UIViewRepresentable {
    func makeCoordinator() -> Liens { Liens() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(FichiersDuJeu(), forURLScheme: FichiersDuJeu.schema)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()          // sauvegarde persistante entre deux lancements
        // Signale au jeu qu'il tourne dans l'appli (affiche « Mes choix publicitaires » dans le menu si les pubs sont actives)
        let drapeau = "window.BOUSSOLE_APP = { pubs: \(ReglagesPubs.actives && PubsDisponibles.sdk) };"
        config.userContentController.addUserScript(WKUserScript(source: drapeau, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.add(context.coordinator.messager, name: "boussole")   // vibrations, musique, widget (Natif.swift)

        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.27, green: 0.66, blue: 0.80, alpha: 1)   // couleur de la mer pendant le chargement
        web.scrollView.backgroundColor = web.backgroundColor
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = false
        if #available(iOS 16.4, *) { web.isInspectable = true }   // inspection depuis Safari sur Mac (pour corriger les bugs)
        Pont.web = web
        web.load(URLRequest(url: URL(string: "\(FichiersDuJeu.schema)://local/index.html")!))
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    /// Les liens vers l'extérieur (sources, articles) s'ouvrent dans Safari, pas dans le jeu.
    final class Liens: NSObject, WKNavigationDelegate {
        let messager = Messager()
        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            Task { @MainActor in
                Pont.charge = true                                                    // le jeu est prêt
                NotificationCenter.default.post(name: Pont.jeuCharge, object: nil)    // l'écran de lancement s'arrête
                if Pont.demande { Pont.ouvrirNuages() }
            }
        }
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = action.request.url, url.scheme == FichiersDuJeu.schema, url.host == "action" {
                if url.path == "/choix-pub" { Task { @MainActor in Consentement.shared.modifierChoix() } }
                if url.path.hasPrefix("/defi-etat/") { Rappels.etat(fait: url.lastPathComponent == "1") }
                decisionHandler(.cancel)
                return
            }
            if let url = action.request.url, let s = url.scheme, s == "http" || s == "https" || s == "mailto" {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
        }
    }
}

/// Lien entre l'appli et la page du jeu.
@MainActor
enum Pont {
    static weak var web: WKWebView?
    static var charge = false
    static let jeuCharge = Notification.Name("jeuCharge")
    static var demande = false   // si la page n'était pas encore prête, on rouvre à la fin de son chargement
    /// Fin de l'écran de lancement : le jeu (qui attend avec les nuages fermés) les écarte.
    static func ouvrirNuages() {
        demande = true
        web?.evaluateJavaScript("window.boussoleOuvrir && window.boussoleOuvrir()", completionHandler: nil)
    }
}
