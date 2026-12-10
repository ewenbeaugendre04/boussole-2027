import Foundation

/// Réglages des publicités. Tout est prêt, mais les pubs ne s'affichent que si :
///  1. le paquet Google Mobile Ads est ajouté dans Xcode (voir PUBS.md) ;
///  2. `actives` vaut true.
/// Sans le paquet (Swift Playgrounds), l'appli se compile et fonctionne normalement, sans pub.
enum ReglagesPubs {
    /// Interrupteur général. Laisser à false tant que la page de confidentialité n'est pas en ligne.
    static let actives = false

    /// true : pubs de test Google (obligatoire pendant les essais, sinon le compte AdMob peut être suspendu).
    /// Passer à false seulement pour la version envoyée sur l'App Store.
    static let modeTest = true

    /// Identifiant du bloc d'annonces « bannière » créé dans la console AdMob (ca-app-pub-XXXX/YYYY).
    static let banniereReelle = "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY"
    /// Bannière de test fournie par Google.
    static let banniereTest = "ca-app-pub-3940256099942544/2435281174"

    static var banniere: String { modeTest ? banniereTest : banniereReelle }

    /// Âge de la majorité numérique en France (loi Informatique et Libertés, art. 45).
    static let ageMajoriteNumerique = 15

    /// Clé de sauvegarde de la réponse à la question d'âge.
    static let cleAge = "pubs.age15ouPlus"
}
