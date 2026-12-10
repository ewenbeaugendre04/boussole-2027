import SwiftUI

/// Point d'entrée : le jeu en plein écran, et en dessous la bannière de pub (si activée, voir Pubs/PUBS.md).
/// Au lancement, l'écran des mots clés (EcranLancement) couvre le jeu le temps qu'il se charge derrière.
@main
struct JeuApp: App {
    @StateObject private var consentement = Consentement.shared
    @State private var lancement = true

    var body: some Scene {
        WindowGroup {
            ZStack {
                VStack(spacing: 0) {
                    JeuView()   // se charge dès maintenant, sous l'écran de lancement
                        .ignoresSafeArea(edges: consentement.pubsPretes ? .top : .all)   // le jeu gère lui-même l'encoche
                    BannierePub(consentement: consentement)
                }
                if consentement.demanderAge {
                    Color.black.opacity(0.35).ignoresSafeArea()
                    QuestionAge(consentement: consentement)
                }
                if lancement {
                    EcranLancement {
                        withAnimation(.easeOut(duration: 0.2)) { lancement = false }   // l écran de lancement a déjà fait sa sortie (zoom + fondu)
                        consentement.demarrer()   // question d'âge et accords pubs seulement après l'écran de lancement
                    }
                    .transition(.opacity)
                    .zIndex(10)
                }
            }
            .statusBarHidden(false)
        }
    }
}
