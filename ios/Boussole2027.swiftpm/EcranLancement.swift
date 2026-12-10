import SwiftUI

/// Écran de lancement (environ 4 s) pendant que le jeu se charge en arrière-plan.
/// 1. Quatre mots clés « tombent » l'un après l'autre : zoom, flou, lettres qui se resserrent,
///    onde de choc et petite secousse à l'impact, retour haptique.
/// 2. La boussole apparaît (l'aiguille tourne et se cale au nord), le nom de l'appli s'écrit,
///    un trait bleu-blanc-rouge se déploie dessous.
/// 3. Sortie : la boussole fonce vers l'écran et tout s'efface, le jeu apparaît derrière.
/// Natif (SwiftUI) : fluide même si la page web travaille fort au démarrage.
struct EcranLancement: View {
    var fini: () -> Void

    static let mots = ["Vraies situations", "Vos décisions", "Sans parti pris", "Chiffres sourcés"]
    static let nom = "Boussole France 2027"
    static let fond = Color(red: 0.27, green: 0.66, blue: 0.80)   // même bleu que la mer du jeu
    private let parMot = 0.66                                       // durée d'un mot à l'écran (secondes)

    @State private var index = -1
    @State private var visible = false
    @State private var onde = false           // onde de choc à l'impact d'un mot
    @State private var secousse: CGFloat = 0
    @State private var finale = false         // boussole + nom
    @State private var aiguille = -220.0
    @State private var trait = false          // trait tricolore sous le nom
    @State private var sortie = false
    @Environment(\.accessibilityReduceMotion) private var reduire

    var body: some View {
        ZStack {
            Self.fond.ignoresSafeArea().opacity(sortie ? 0 : 1)

            // onde de choc
            Circle()
                .stroke(.white.opacity(0.55), lineWidth: 3)
                .frame(width: 220, height: 220)
                .scaleEffect(onde ? 2.4 : 0.3)
                .opacity(onde ? 0 : (index >= 0 && !reduire ? 0.9 : 0))

            if !finale && index >= 0 && index < Self.mots.count {
                Text(Self.mots[index])
                    .font(.system(size: 60, weight: .black, design: .rounded))
                    .tracking(reduire ? 0 : (visible ? -1.5 : 22))          // les lettres se resserrent
                    .minimumScaleFactor(0.4)
                    .lineLimit(2)
                    .multilineTextAlignment(.center)
                    .foregroundStyle(.white)
                    .shadow(color: .black.opacity(0.22), radius: 12, y: 8)
                    .padding(.horizontal, 26)
                    .scaleEffect(reduire ? 1 : (visible ? 1 : 2.1))
                    .blur(radius: reduire ? 0 : (visible ? 0 : 16))
                    .opacity(visible ? 1 : 0)
                    .id(index)
                    .transition(.opacity)
            }

            if finale {
                VStack(spacing: 20) {
                    Boussole(aiguille: reduire ? 0 : aiguille)
                        .frame(width: 150, height: 150)
                        .shadow(color: .black.opacity(0.22), radius: 16, y: 10)
                    VStack(spacing: 10) {
                        Text(Self.nom)
                            .font(.system(size: 36, weight: .black, design: .rounded))
                            .tracking(reduire ? 0 : (visible ? 0 : 14))
                            .minimumScaleFactor(0.5)
                            .lineLimit(1)
                            .foregroundStyle(.white)
                            .padding(.horizontal, 24)
                        Tricolore()
                            .frame(width: trait ? 190 : 0, height: 5)
                    }
                    .opacity(sortie ? 0 : 1)
                }
                .scaleEffect(reduire ? 1 : (sortie ? 7 : (visible ? 1 : 0.6)))   // sortie : on « traverse » la boussole
                .opacity(sortie ? 0 : (visible ? 1 : 0))
                .transition(.opacity)
            }
        }
        .offset(x: secousse)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Self.nom + ". " + Self.mots.joined(separator: ", "))
        .task { await derouler() }
    }

    @MainActor private func derouler() async {
        let choc = UIImpactFeedbackGenerator(style: .rigid)
        choc.prepare()
        func pause(_ s: Double) async { try? await Task.sleep(nanoseconds: UInt64(max(0, s) * 1e9)) }
        await pause(0.2)
        for i in Self.mots.indices {
            visible = false
            onde = false
            index = i
            withAnimation(.spring(response: 0.3, dampingFraction: 0.6)) { visible = true }
            await pause(0.12)                                   // l'impact, quand le mot touche l'écran
            choc.impactOccurred(intensity: 0.8)
            withAnimation(.easeOut(duration: 0.5)) { onde = true }
            if !reduire { await secouer() }
            await pause(parMot * 0.8 - 0.12 - (reduire ? 0 : 0.12))
            withAnimation(.easeIn(duration: parMot * 0.2)) { visible = false }
            await pause(parMot * 0.2)
        }
        // la boussole et le nom
        visible = false
        finale = true
        withAnimation(.spring(response: 0.45, dampingFraction: 0.68)) { visible = true }
        withAnimation(.interpolatingSpring(stiffness: 55, damping: 6.5)) { aiguille = 0 }
        withAnimation(.easeOut(duration: 0.6).delay(0.35)) { trait = true }
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        await pause(1.45)
        // sortie vers le jeu
        withAnimation(.easeIn(duration: 0.55)) { sortie = true }
        await pause(0.55)
        fini()
    }

    @MainActor private func secouer() async {
        for d in [7.0, -5.0, 3.0, 0.0] {
            withAnimation(.linear(duration: 0.03)) { secousse = CGFloat(d) }
            try? await Task.sleep(nanoseconds: 30_000_000)
        }
    }
}

/// Trait bleu-blanc-rouge sous le nom.
struct Tricolore: View {
    var body: some View {
        HStack(spacing: 0) {
            Color(red: 0.0, green: 0.33, blue: 0.64)
            Color.white
            Color(red: 0.94, green: 0.25, blue: 0.21)
        }
        .clipShape(Capsule())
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
                Path { p in p.move(to: pt(9, 33, k)); p.addLine(to: pt(33, 28, k)); p.addLine(to: pt(57, 33, k)); p.addLine(to: pt(33, 38, k)); p.closeSubpath() }
                    .fill(encre3.opacity(0.55))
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
