import SwiftUI

/// Point d'entrée : le jeu en plein écran, et en dessous la bannière de pub (si activée, voir Pubs/PUBS.md).
@main
struct JeuApp: App {
    @StateObject private var consentement = Consentement.shared

    var body: some Scene {
        WindowGroup {
            ZStack {
                VStack(spacing: 0) {
                    JeuView()
                        .ignoresSafeArea(edges: consentement.pubsPretes ? .top : .all)   // le jeu gère lui-même l'encoche
                    BannierePub(consentement: consentement)
                }
                if consentement.demanderAge {
                    Color.black.opacity(0.35).ignoresSafeArea()
                    QuestionAge(consentement: consentement)
                }
            }
            .statusBarHidden(false)
            .onAppear { consentement.demarrer() }
        }
    }
}
