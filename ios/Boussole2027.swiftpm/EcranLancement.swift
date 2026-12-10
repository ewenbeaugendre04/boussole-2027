import SwiftUI

/// Écran de lancement (environ 4 s) : fond uni, couleur de la mer du jeu, pendant que le jeu se charge
/// en arrière-plan. Les mots clés de l'appli tombent l'un après l'autre, en grand, puis la boussole
/// apparaît avec le nom de l'appli, et l'écran s'efface en fondu vers le jeu.
/// Natif (SwiftUI) : l'animation reste fluide même si la page web travaille fort au démarrage.
struct EcranLancement: View {
    var fini: () -> Void

    static let mots = ["Vraies situations", "Vos décisions", "Sans parti pris", "Chiffres sourcés"]
    static let nom = "Boussole France 2027"
    static let fond = Color(red: 0.27, green: 0.66, blue: 0.80)   // même bleu que la mer pendant le chargement du jeu
    private let parMot = 0.66                                       // durée d'un mot à l'écran (secondes)

    @State private var index = -1
    @State private var visible = false
    @State private var finale = false          // boussole + nom
    @State private var aiguille = -200.0      // l'aiguille tourne puis se cale sur le nord
    @Environment(\.accessibilityReduceMotion) private var reduire

    var body: some View {
        ZStack {
            Self.fond.ignoresSafeArea()
            if !finale && index >= 0 && index < Self.mots.count {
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
            if finale {
                VStack(spacing: 22) {
                    Boussole(aiguille: reduire ? 0 : aiguille)
                        .frame(width: 150, height: 150)
                        .shadow(color: .black.opacity(0.2), radius: 14, y: 8)
                    Text(Self.nom)
                        .font(.system(size: 36, weight: .black, design: .rounded))
                        .minimumScaleFactor(0.5)
                        .lineLimit(1)
                        .foregroundStyle(.white)
                        .padding(.horizontal, 24)
                }
                .scaleEffect(reduire ? 1 : (visible ? 1 : 0.6))
                .opacity(visible ? 1 : 0)
                .transition(.opacity)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Self.nom + ". " + Self.mots.joined(separator: ", "))
        .task { await derouler() }
    }

    @MainActor private func derouler() async {
        let choc = UIImpactFeedbackGenerator(style: .rigid)
        choc.prepare()
        func pause(_ s: Double) async { try? await Task.sleep(nanoseconds: UInt64(s * 1e9)) }
        await pause(0.2)
        for i in Self.mots.indices {
            visible = false
            index = i
            withAnimation(.spring(response: 0.3, dampingFraction: 0.62)) { visible = true }
            choc.impactOccurred(intensity: 0.7)
            await pause(parMot * 0.8)
            withAnimation(.easeIn(duration: parMot * 0.2)) { visible = false }
            await pause(parMot * 0.2)
        }
        // La boussole et le nom de l'appli
        visible = false
        finale = true
        withAnimation(.spring(response: 0.45, dampingFraction: 0.7)) { visible = true }
        withAnimation(.interpolatingSpring(stiffness: 60, damping: 7)) { aiguille = 0 }
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        await pause(1.4)
        fini()   // App.swift fait le fondu vers le jeu
    }
}

/// La boussole du jeu (même dessin que sur le site), dessinée en natif.
struct Boussole: View {
    var aiguille: Double

    private let papier = Color.white
    private let trait = Color(red: 0.81, green: 0.87, blue: 0.87)
    private let encre = Color(red: 0.09, green: 0.20, blue: 0.23)
    private let laiton = Color(red: 0.12, green: 0.75, blue: 0.68)
    private let encre3 = Color(red: 0.43, green: 0.54, blue: 0.56)

    var body: some View {
        GeometryReader { g in
            let k = min(g.size.width, g.size.height) / 66
            ZStack {
                Circle().fill(papier).overlay(Circle().stroke(trait, lineWidth: 3 * k)).padding(4 * k)
                Circle().stroke(trait, style: StrokeStyle(lineWidth: 2 * k, dash: [2 * k, 4 * k])).padding(11 * k)
                // branches est-ouest (fixes)
                Path { p in p.move(to: pt(9, 33, k)); p.addLine(to: pt(33, 28, k)); p.addLine(to: pt(57, 33, k)); p.addLine(to: pt(33, 38, k)); p.closeSubpath() }
                    .fill(encre3.opacity(0.55))
                // aiguille nord-sud (tourne)
                ZStack {
                    Path { p in p.move(to: pt(33, 9, k)); p.addLine(to: pt(39, 33, k)); p.addLine(to: pt(33, 57, k)); p.addLine(to: pt(27, 33, k)); p.closeSubpath() }
                        .fill(encre)
                    Path { p in p.move(to: pt(33, 9, k)); p.addLine(to: pt(39, 33, k)); p.addLine(to: pt(27, 33, k)); p.closeSubpath() }
                        .fill(laiton)
                }
                .rotationEffect(.degrees(aiguille))
                Circle().fill(papier).overlay(Circle().stroke(trait, lineWidth: 2 * k)).frame(width: 6.4 * k, height: 6.4 * k)
            }
            .frame(width: 66 * k, height: 66 * k)
        }
    }

    private func pt(_ x: CGFloat, _ y: CGFloat, _ k: CGFloat) -> CGPoint { CGPoint(x: x * k, y: y * k) }
}
