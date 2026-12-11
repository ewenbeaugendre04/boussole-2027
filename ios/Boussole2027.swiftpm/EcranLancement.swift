import SwiftUI
import CoreText

/// Écran de lancement : l'animation se joue en entier, et l'écran reste jusqu'à ce que le jeu soit complètement chargé derrière.
/// Fond blanc, police du jeu (Nunito), même style que le titre de la transition « nuages » :
/// lettres blanches cerclées de bleu canard (sans ombre).
/// 1. Quatre mots clés « tombent » l'un après l'autre, chacun à sa place, et restent (onde, secousse, retour haptique).
/// 2. Le logo (la boussole) arrive au milieu, l'aiguille se cale au nord ; puis tout s'efface.
/// 3. Fondu vers le jeu, qui attend derrière avec les nuages fermés et la même boussole ;
///    les nuages s'écartent (Pont.ouvrirNuages) : même transition qu'à l'entrée en partie.
struct EcranLancement: View {
    var fini: () -> Void

    static let mots = ["Vraies situations", "Vos décisions", "Sans parti pris", "Chiffres sourcés"]
    static let canard = Color(red: 0.09, green: 0.34, blue: 0.42)   // #17566b, contour du titre dans le jeu
    /// Place de chaque mot (fractions de l'écran) et légère inclinaison ; le logo arrive au milieu.
    static let places: [(x: CGFloat, y: CGFloat, angle: Double)] = [(0.42, 0.19, -4), (0.58, 0.34, 3), (0.42, 0.66, 3), (0.58, 0.81, -3)]
    private let parMot = 0.6

    @State private var montres = [false, false, false, false]   // mots arrivés (ils restent jusqu'au logo)
    @State private var onde = -1                                  // mot qui vient de tomber (onde de choc)
    @State private var visible = false                            // logo
    @State private var secousse: CGFloat = 0
    @State private var finale = false
    @State private var aiguille = -200.0
    @State private var termine = false
    @State private var animFinie = false
    @Environment(\.accessibilityReduceMotion) private var reduire

    init(fini: @escaping () -> Void) { self.fini = fini; Polices.enregistrer() }

    var body: some View {
        ZStack {
            Color.white.ignoresSafeArea()

            GeometryReader { g in
                ForEach(Self.mots.indices, id: \.self) { i in
                    let p = Self.places[i]
                    ZStack {
                        Circle()   // onde de choc à l'impact
                            .stroke(Self.canard.opacity(0.3), lineWidth: 3)
                            .frame(width: 180, height: 180)
                            .scaleEffect(onde >= i ? 2.2 : 0.3)
                            .opacity(reduire || !montres[i] || onde >= i ? 0 : 0.9)   // apparaît avec le mot, s'étend et s'efface à l'impact
                            .animation(.easeOut(duration: 0.5), value: onde)
                        TitreJeu(texte: Self.mots[i], taille: 30, contour: 5)
                            .fixedSize()
                            .scaleEffect(reduire ? 1 : (montres[i] ? 1 : 2.2))
                            .opacity(montres[i] ? 1 : 0)
                    }
                    .rotationEffect(.degrees(p.angle))
                    .position(x: g.size.width * p.x, y: g.size.height * p.y)
                }
            }

            if finale {   // le logo au milieu, à la même place que dans les nuages du jeu
                Boussole(aiguille: reduire ? 0 : aiguille)
                    .frame(width: 130, height: 130)
                    .scaleEffect(reduire ? 1 : (visible ? 1 : 0.6))
                    .opacity(visible ? 1 : 0)
            }
        }
        .offset(x: secousse)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Boussole France 2027. " + Self.mots.joined(separator: ", "))
        .task { await derouler() }
        .onReceive(NotificationCenter.default.publisher(for: Pont.jeuCharge)) { _ in terminer() }

    }

    @MainActor private func derouler() async {
        let choc = UIImpactFeedbackGenerator(style: .rigid)
        choc.prepare()
        func pause(_ s: Double) async { try? await Task.sleep(nanoseconds: UInt64(max(0, s) * 1e9)) }
        await pause(0.1)
        for i in Self.mots.indices {
            withAnimation(.spring(response: 0.3, dampingFraction: 0.6)) { montres[i] = true }
            await pause(0.12)                     // l'impact
            onde = i
            choc.impactOccurred(intensity: 0.8)
            if !reduire { await secouer() }
            await pause(parMot - 0.12 - (reduire ? 0 : 0.12))
        }
        finale = true
        withAnimation(.interpolatingSpring(stiffness: 120, damping: 11)) { visible = true }
        withAnimation(.interpolatingSpring(stiffness: 45, damping: 6)) { aiguille = 0 }
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        await pause(1.3)                      // l'aiguille se cale
        animFinie = true
        if Pont.charge { terminer() }         // sinon : terminer() viendra quand le jeu aura fini de charger
    }

    /// On enchaîne sur les nuages quand l'animation est finie ET que le jeu est complètement chargé.
    @MainActor private func terminer() {
        guard !termine, animFinie, Pont.charge else { return }
        termine = true
        fini()
    }

    @MainActor private func secouer() async {
        for d in [7.0, -5.0, 3.0, 0.0] {
            withAnimation(.linear(duration: 0.03)) { secousse = CGFloat(d) }
            try? await Task.sleep(nanoseconds: 30_000_000)
        }
    }
}

/// Texte au style du titre du jeu : lettres blanches, épais contour bleu canard, sans ombre.
struct TitreJeu: View {
    let texte: String
    let taille: CGFloat
    let contour: CGFloat

    var body: some View {
        let t = Text(texte).font(Polices.nunito(taille, noir: true)).tracking(-taille * 0.02)
        ZStack {
            // contour : le texte répété tout autour
            ForEach(0..<16, id: \.self) { i in
                let a = Double(i) / 16 * 2 * .pi
                t.foregroundStyle(EcranLancement.canard)
                    .offset(x: CGFloat(cos(a)) * contour * 0.5, y: CGFloat(sin(a)) * contour * 0.5)
            }
            t.foregroundStyle(.white)
        }
        .multilineTextAlignment(.center)
        .lineLimit(2)
    }
}

/// Police du jeu (Nunito, licence OFL), embarquée dans le dossier Polices.
enum Polices {
    private static var fait = false
    static func enregistrer() {
        guard !fait else { return }
        fait = true
        for nom in ["Nunito-Black", "Nunito-ExtraBold"] {
            if let url = Bundle.module.url(forResource: nom, withExtension: "ttf", subdirectory: "Polices") {
                CTFontManagerRegisterFontsForURL(url as CFURL, .process, nil)
            }
        }
    }
    static func nunito(_ taille: CGFloat, noir: Bool) -> Font {
        let nom = noir ? "Nunito-Black" : "Nunito-ExtraBold"
        return UIFont(name: nom, size: taille) != nil
            ? .custom(nom, size: taille)
            : .system(size: taille, weight: noir ? .black : .heavy, design: .rounded)   // secours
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
