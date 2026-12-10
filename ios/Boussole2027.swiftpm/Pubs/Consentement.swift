import SwiftUI
#if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
import GoogleMobileAds
import UserMessagingPlatform
import AppTrackingTransparency
#endif

/// Parcours d'accord avant toute pub, dans l'ordre exigé :
///  1. question d'âge (une seule fois) : avant 15 ans, aucune pub personnalisée et aucune demande de suivi ;
///  2. fenêtre d'accord RGPD de Google (UMP), qui n'apparaît qu'en Europe ;
///  3. demande de suivi d'Apple (ATT), seulement si 15 ans ou plus ;
///  4. démarrage des pubs, seulement si UMP l'autorise (`canRequestAds`).
/// Refuser ne bloque jamais le jeu (règle 5.1.2 d'Apple).
@MainActor
final class Consentement: ObservableObject {
    static let shared = Consentement()

    /// Vrai quand la bannière peut être chargée.
    @Published private(set) var pubsPretes = false
    /// Vrai tant que la question d'âge doit être posée.
    @Published var demanderAge = false

    private var dejaLance = false

    /// Réponse enregistrée : nil = jamais demandé.
    var age15ouPlus: Bool? {
        get { UserDefaults.standard.object(forKey: ReglagesPubs.cleAge) as? Bool }
        set { UserDefaults.standard.set(newValue, forKey: ReglagesPubs.cleAge) }
    }

    /// À appeler une fois au lancement.
    func demarrer() {
        guard ReglagesPubs.actives, PubsDisponibles.sdk, !dejaLance else { return }
        dejaLance = true
        if age15ouPlus == nil { demanderAge = true } else { suite() }
    }

    /// Réponse à la question d'âge.
    func repondreAge(_ plus15: Bool) {
        age15ouPlus = plus15
        demanderAge = false
        suite()
    }

    /// Pour le menu « Gérer mes choix publicitaires » (obligatoire : pouvoir changer d'avis).
    func modifierChoix() {
        #if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
        guard let vc = Consentement.controleurRacine() else { return }
        ConsentForm.presentPrivacyOptionsForm(from: vc) { _ in }
        #endif
    }

    private func suite() {
        #if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
        let mineur = age15ouPlus != true
        // Avant 15 ans : pubs non personnalisées uniquement, sans fenêtre d'accord ni suivi.
        MobileAds.shared.requestConfiguration.tagForUnderAgeOfConsent = NSNumber(value: mineur)

        let params = RequestParameters()
        params.isTaggedForUnderAgeOfConsent = mineur
        ConsentInformation.shared.requestConsentInfoUpdate(with: params) { [weak self] _ in
            Task { @MainActor in
                guard let self else { return }
                if mineur { self.lancerPubs(); return }
                guard let vc = Consentement.controleurRacine() else { self.lancerPubs(); return }
                ConsentForm.loadAndPresentIfRequired(from: vc) { _ in
                    Task { @MainActor in
                        ATTrackingManager.requestTrackingAuthorization { _ in
                            Task { @MainActor in self.lancerPubs() }
                        }
                    }
                }
            }
        }
        #endif
    }

    private func lancerPubs() {
        #if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
        guard ConsentInformation.shared.canRequestAds else { return }
        MobileAds.shared.start { [weak self] _ in
            Task { @MainActor in self?.pubsPretes = true }
        }
        #endif
    }

    static func controleurRacine() -> UIViewController? {
        UIApplication.shared.connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .flatMap { $0.windows }
            .first { $0.isKeyWindow }?.rootViewController
    }
}

/// Indique si le paquet de pubs est présent (faux dans Swift Playgrounds).
enum PubsDisponibles {
    #if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
    static let sdk = true
    #else
    static let sdk = false
    #endif
}

/// Question d'âge, posée une seule fois, avant toute pub.
struct QuestionAge: View {
    @ObservedObject var consentement: Consentement

    var body: some View {
        VStack(spacing: 16) {
            Text("Une question avant de jouer")
                .font(.title3.bold())
            Text("Le jeu est gratuit grâce à la publicité. Avant \(ReglagesPubs.ageMajoriteNumerique) ans, la loi demande l'accord d'un parent pour des publicités personnalisées : nous affichons alors seulement des publicités non personnalisées.")
                .font(.callout)
                .multilineTextAlignment(.center)
            Text("Avez-vous \(ReglagesPubs.ageMajoriteNumerique) ans ou plus ?")
                .font(.headline)
            HStack(spacing: 12) {
                Button("Non") { consentement.repondreAge(false) }
                    .buttonStyle(.bordered)
                Button("Oui") { consentement.repondreAge(true) }
                    .buttonStyle(.borderedProminent)
            }
        }
        .padding(24)
        .frame(maxWidth: 420)
        .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 20))
        .padding(24)
    }
}
