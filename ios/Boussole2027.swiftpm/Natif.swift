import UIKit
import WebKit
import AVFoundation
#if canImport(WidgetKit)
import WidgetKit
#endif

/// Messages du jeu vers l'appli : window.webkit.messageHandlers.boussole.postMessage({ type, data })
/// - « haptique » : petit retour au toucher (selection, leger, moyen, succes, erreur)
/// - « musique »  : musique d'ambiance activée ou non
/// - « etat »     : semaine, flamme et défi du jour, pour le widget de l'écran d'accueil
final class Messager: NSObject, WKScriptMessageHandler {
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let corps = m.body as? [String: Any], let type = corps["type"] as? String else { return }
        Task { @MainActor in
            switch type {
            case "haptique": Haptique.jouer(corps["data"] as? String ?? "leger")
            case "musique": Musique.shared.activer(corps["data"] as? Bool ?? false)
            case "etat": if let d = corps["data"] as? [String: Any] { EtatWidget.enregistrer(d) }
            default: break
            }
        }
    }
}

/// Retour haptique discret (le moteur Taptic de l'iPhone ; rien sur un iPad sans moteur).
@MainActor
enum Haptique {
    static let selection = UISelectionFeedbackGenerator()
    static let leger = UIImpactFeedbackGenerator(style: .light)
    static let moyen = UIImpactFeedbackGenerator(style: .medium)
    static let notif = UINotificationFeedbackGenerator()
    static func jouer(_ k: String) {
        switch k {
        case "selection": selection.selectionChanged()
        case "moyen": moyen.impactOccurred()
        case "succes": notif.notificationOccurred(.success)
        case "erreur": notif.notificationOccurred(.error)
        default: leger.impactOccurred(intensity: 0.7)
        }
    }
}

/// Musique d'ambiance en boucle : fichier « Son/musique.m4a » (ou .mp3) du dossier de l'appli.
/// Catégorie « ambient » : elle se mêle à la musique du téléphone et se tait en mode silencieux.
@MainActor
final class Musique {
    static let shared = Musique()
    private var lecteur: AVAudioPlayer?
    private var voulue = false
    private init() {
        NotificationCenter.default.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) { _ in
            Task { @MainActor in Musique.shared.lecteur?.pause() } }
        NotificationCenter.default.addObserver(forName: UIApplication.willEnterForegroundNotification, object: nil, queue: .main) { _ in
            Task { @MainActor in if Musique.shared.voulue { Musique.shared.lecteur?.play() } } }
    }
    func activer(_ oui: Bool) {
        voulue = oui
        if !oui { lecteur?.setVolume(0, fadeDuration: 0.8); DispatchQueue.main.asyncAfter(deadline: .now() + 0.9) { [weak self] in if self?.voulue == false { self?.lecteur?.pause() } }; return }
        if lecteur == nil {
            let url = Bundle.main.url(forResource: "musique", withExtension: "m4a", subdirectory: "Son")
                ?? Bundle.main.url(forResource: "musique", withExtension: "mp3", subdirectory: "Son")
            guard let url else { return }   // pas encore de musique dans l'appli : rien ne se passe
            try? AVAudioSession.sharedInstance().setCategory(.ambient, options: [.mixWithOthers])
            try? AVAudioSession.sharedInstance().setActive(true)
            lecteur = try? AVAudioPlayer(contentsOf: url)
            lecteur?.numberOfLoops = -1
            lecteur?.volume = 0
        }
        lecteur?.play()
        lecteur?.setVolume(0.35, fadeDuration: 1.5)   // volume bas : c'est un fond
    }
}

/// Données partagées avec le widget (groupe d'applis « group.fr.boussole2027.jeu », à créer dans Xcode).
enum EtatWidget {
    static let groupe = "group.fr.boussole2027.jeu"
    static func enregistrer(_ d: [String: Any]) {
        guard let ud = UserDefaults(suiteName: groupe) else { return }
        ud.set(d["semaine"] as? Int ?? 1, forKey: "semaine")
        ud.set(d["flamme"] as? Int ?? 0, forKey: "flamme")
        ud.set(d["defiFait"] as? Bool ?? false, forKey: "defiFait")
        ud.set(d["titre"] as? String ?? "", forKey: "titre")
        ud.set(Date(), forKey: "maj")
        Rappels.flamme = d["flamme"] as? Int ?? 0
        #if canImport(WidgetKit)
        WidgetCenter.shared.reloadAllTimelines()
        #endif
    }
}
