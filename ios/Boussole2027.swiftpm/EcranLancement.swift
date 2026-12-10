import SwiftUI

/// Écran de lancement (environ 3,5 s) : fond uni, couleur de la mer du jeu, pendant que le jeu se charge
/// en arrière-plan. Les mots clés de l'appli s'affichent l'un après l'autre, en grand.
/// Natif (SwiftUI) : l'animation reste fluide même si la page web travaille fort au démarrage.
struct EcranLancement: View {
    var fini: () -> Void

    static let mots = ["Présidentielle 2027", "Neutralité", "Informations sourcées", "Confidentialité"]
    static let fond = Color(red: 0.27, green: 0.66, blue: 0.80)   // même bleu que la mer pendant le chargement du jeu
    private let parMot = 0.78                                       // durée d'un mot à l'écran (secondes)

    @State private var index = -1
    @State private var visible = false
    @Environment(\.accessibilityReduceMotion) private var reduire

    var body: some View {
        ZStack {
            Self.fond.ignoresSafeArea()
            if index >= 0 && index < Self.mots.count {
                Text(Self.mots[index])
                    .font(.system(size: 58, weight: .black, design: .rounded))
                    .minimumScaleFactor(0.4)
                    .lineLimit(2)
                    .multilineTextAlignment(.center)
                    .foregroundStyle(.white)
                    .shadow(color: .black.opacity(0.18), radius: 10, y: 6)
                    .padding(.horizontal, 28)
                    .scaleEffect(reduire ? 1 : (visible ? 1 : 1.9))   // arrive de très près, « tombe » à sa place
                    .blur(radius: reduire ? 0 : (visible ? 0 : 14))
                    .opacity(visible ? 1 : 0)
                    .id(index)
                    .transition(.opacity)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Self.mots.joined(separator: ", "))
        .task { await derouler() }
    }

    @MainActor private func derouler() async {
        let choc = UIImpactFeedbackGenerator(style: .rigid)
        choc.prepare()
        try? await Task.sleep(nanoseconds: 250_000_000)
        for i in Self.mots.indices {
            visible = false
            index = i
            withAnimation(.spring(response: 0.32, dampingFraction: 0.62)) { visible = true }
            choc.impactOccurred(intensity: 0.7)
            try? await Task.sleep(nanoseconds: UInt64(parMot * 0.8 * 1e9))
            withAnimation(.easeIn(duration: parMot * 0.2)) { visible = false }
            try? await Task.sleep(nanoseconds: UInt64(parMot * 0.2 * 1e9))
        }
        fini()
    }
}
