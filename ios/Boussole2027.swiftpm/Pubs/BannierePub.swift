import SwiftUI
#if canImport(GoogleMobileAds)
import GoogleMobileAds
#endif

/// Bannière adaptative en bas de l'écran, sous le jeu (elle ne recouvre jamais le plateau).
/// Sans le paquet Google ou tant que l'accord n'est pas réglé : rien n'est affiché.
struct BannierePub: View {
    @ObservedObject var consentement: Consentement

    var body: some View {
        #if canImport(GoogleMobileAds)
        if ReglagesPubs.actives && consentement.pubsPretes {
            let taille = currentOrientationAnchoredAdaptiveBanner(width: UIScreen.main.bounds.width)
            BanniereGoogle(taille: taille)
                .frame(width: taille.size.width, height: taille.size.height)
                .frame(maxWidth: .infinity)
            .background(Color(red: 0.27, green: 0.66, blue: 0.80))
        }
        #else
        EmptyView()
        #endif
    }
}

#if canImport(GoogleMobileAds)
private struct BanniereGoogle: UIViewRepresentable {
    let taille: AdSize

    func makeUIView(context: Context) -> BannerView {
        let b = BannerView(adSize: taille)
        b.adUnitID = ReglagesPubs.banniere
        b.rootViewController = Consentement.controleurRacine()
        b.load(Request())
        return b
    }

    func updateUIView(_ b: BannerView, context: Context) {}
}
#endif
