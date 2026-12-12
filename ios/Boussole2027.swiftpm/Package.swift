// swift-tools-version: 5.9
// Appli iPhone / iPad de « 2027 : jeu politique ».
// À ouvrir avec Swift Playgrounds (iPad ou Mac) ou Xcode. Publicités : voir Pubs/PUBS.md (Xcode sur Mac). Le dossier « web » est rempli par : python3 scripts/build_ios.py
import PackageDescription
import AppleProductTypes

let package = Package(
    name: "2027",
    platforms: [.iOS("16.0")],
    products: [
        .iOSApplication(
            name: "2027",
            targets: ["AppModule"],
            bundleIdentifier: "fr.boussole2027.jeu",
            displayVersion: "1.0",
            bundleVersion: "1",
            appIcon: .asset("AppIcon"),
            accentColor: .presetColor(.teal),
            supportedDeviceFamilies: [.pad, .phone],
            supportedInterfaceOrientations: [.portrait],
            appCategory: .simulationGames
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule",
            path: ".",
            exclude: ["LISEZMOI.md", "Pubs/PUBS.md", "Pubs/Info-pubs.plist"],
            resources: [.copy("web"), .copy("Polices"), .copy("Son"), .process("Assets.xcassets")]
        )
    ]
)
