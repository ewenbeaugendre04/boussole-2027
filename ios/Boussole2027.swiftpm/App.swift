import SwiftUI

/// Point d'entrée : l'appli affiche le jeu en plein écran.
@main
struct JeuApp: App {
    var body: some Scene {
        WindowGroup {
            JeuView()
                .ignoresSafeArea()          // le jeu gère lui-même les bords (encoche, barre du bas)
                .statusBarHidden(false)
                .preferredColorScheme(nil)
        }
    }
}
