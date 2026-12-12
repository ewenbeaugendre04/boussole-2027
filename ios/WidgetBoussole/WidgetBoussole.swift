import WidgetKit
import SwiftUI

/// Widget de l'écran d'accueil : semaine en cours, flamme du défi, défi du jour fait ou non.
/// À ajouter dans Xcode : File > New > Target > Widget Extension (nom « WidgetBoussole »), puis remplacer son code par ce fichier.
/// Dans les deux cibles (appli et widget) : Signing & Capabilities > + App Groups > « group.fr.boussole2027.jeu ».
struct Etat: TimelineEntry {
    let date: Date
    let semaine: Int
    let flamme: Int
    let defiFait: Bool
    let titre: String
}

struct Fournisseur: TimelineProvider {
    func lire() -> Etat {
        let ud = UserDefaults(suiteName: "group.fr.boussole2027.jeu")
        let maj = ud?.object(forKey: "maj") as? Date ?? .distantPast
        let memeJour = Calendar.current.isDateInToday(maj)
        return Etat(date: .now, semaine: max(1, ud?.integer(forKey: "semaine") ?? 1), flamme: ud?.integer(forKey: "flamme") ?? 0,
                    defiFait: memeJour && (ud?.bool(forKey: "defiFait") ?? false), titre: ud?.string(forKey: "titre") ?? "")
    }
    func placeholder(in context: Context) -> Etat { Etat(date: .now, semaine: 12, flamme: 5, defiFait: false, titre: "Énergie et budget") }
    func getSnapshot(in context: Context, completion: @escaping (Etat) -> Void) { completion(context.isPreview ? placeholder(in: context) : lire()) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Etat>) -> Void) {
        // relecture à minuit : le défi du lendemain redevient « à faire »
        let minuit = Calendar.current.startOfDay(for: .now.addingTimeInterval(86_400))
        completion(Timeline(entries: [lire()], policy: .after(minuit)))
    }
}

struct VueWidget: View {
    let e: Etat
    @Environment(\.widgetFamily) var famille
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 6) {
                Image(systemName: "flame.fill").foregroundStyle(e.flamme > 0 ? .orange : .gray)
                Text("\(e.flamme)").font(.system(.title2, design: .rounded).weight(.heavy))
                Spacer()
                Text("S\(e.semaine)").font(.system(.headline, design: .rounded).weight(.bold)).foregroundStyle(.teal)
            }
            Text(e.defiFait ? "Défi du jour fait" : "Défi du jour à faire")
                .font(.system(.subheadline, design: .rounded).weight(.semibold))
                .foregroundStyle(e.defiFait ? .green : .primary)
            if famille != .systemSmall, !e.titre.isEmpty {
                Text("Semaine \(e.semaine) : \(e.titre)").font(.caption).foregroundStyle(.secondary).lineLimit(2)
            }
            Spacer(minLength: 0)
        }
        .containerBackground(for: .widget) { Color(red: 0.98, green: 0.97, blue: 0.93) }
        .widgetURL(URL(string: "jeu://ouvrir/defi"))
    }
}

@main
struct WidgetBoussole: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "WidgetBoussole", provider: Fournisseur()) { VueWidget(e: $0) }
            .configurationDisplayName("2027 : jeu politique")
            .description("Votre flamme, la semaine en cours et le défi du jour.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}
