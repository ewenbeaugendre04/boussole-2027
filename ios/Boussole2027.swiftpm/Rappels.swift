import Foundation
import UserNotifications

/// Rappel quotidien de la flamme du défi du jour (demande d'Ewen : « rappeler chaque jour de conserver ses flammes »).
/// Le jeu prévient l'appli par « jeu://action/defi-etat/0 » (pas encore fait aujourd'hui) ou « …/1 » (fait).
/// Pas trop souvent (demande d'Ewen) : un rappel à 19 h les jours où une flamme d'au moins 2 jours est en jeu (2 jours de suite au plus),
/// sinon un rappel tous les 3 jours ; jamais aujourd'hui si le défi est déjà fait, jamais plus d'un par jour.
/// L'autorisation n'est demandée qu'après un premier défi réussi, jamais au lancement.
enum Rappels {
    static let heure = 19
    static let prefixe = "flamme-"
    static var flamme = 0   // jours de flamme en cours (envoyé par le jeu)

    static func etat(fait: Bool) {
        let centre = UNUserNotificationCenter.current()
        centre.getNotificationSettings { reglages in
            switch reglages.authorizationStatus {
            case .authorized, .provisional, .ephemeral:
                programmer(faitAujourdhui: fait)
            case .notDetermined:
                guard fait else { return }   // on attend un premier défi fait pour demander
                centre.requestAuthorization(options: [.alert, .sound, .badge]) { ok, _ in
                    if ok { programmer(faitAujourdhui: fait) }
                }
            default:
                break
            }
        }
    }

    static func programmer(faitAujourdhui: Bool) {
        let centre = UNUserNotificationCenter.current()
        centre.removePendingNotificationRequests(withIdentifiers: (0..<8).map { prefixe + String($0) })
        let cal = Calendar.current
        let maintenant = Date()
        for j in 0..<7 {
            if j == 0 && faitAujourdhui { continue }
            let enJeu = flamme >= 2 && j <= 1          // une flamme à perdre : rappel aujourd'hui et demain
            if !enJeu && j % 3 != 0 { continue }        // sinon : un jour sur trois
            guard let jour = cal.date(byAdding: .day, value: j, to: maintenant),
                  let quand = cal.date(bySettingHour: heure, minute: 0, second: 0, of: jour),
                  quand > maintenant else { continue }
            let contenu = UNMutableNotificationContent()
            contenu.title = "Gardez votre flamme"
            contenu.body = enJeu ? "Votre flamme de \(flamme) jours s'éteint à minuit : 5 questions sur l'actualité pour la garder." : "Le défi du jour vous attend : 5 questions sur l'actualité."
            contenu.sound = .default
            let declencheur = UNCalendarNotificationTrigger(
                dateMatching: cal.dateComponents([.year, .month, .day, .hour, .minute], from: quand), repeats: false)
            centre.add(UNNotificationRequest(identifier: prefixe + String(j), content: contenu, trigger: declencheur))
        }
    }
}
