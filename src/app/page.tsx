export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 text-zinc-900">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Tokenisez votre <span className="text-purple-600">Voix</span>,<br />
          possédez vos <span className="text-purple-600">Chansons</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto mb-8">
          Harmonia permet aux artistes de monétiser leur voix et leurs chansons directement
          auprès de leurs fans, avec royalties automatiques on-chain.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/app"
            className="px-6 py-3 rounded-xl bg-purple-600 text-white font-medium shadow hover:bg-purple-700 transition"
          >
            Lancer l’app
          </a>
          <a
            href="#features"
            className="px-6 py-3 rounded-xl bg-white text-purple-600 border border-purple-200 font-medium shadow hover:bg-zinc-50 transition"
          >
            En savoir plus
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-xl font-semibold mb-2">🎤 Créez</h3>
          <p className="text-zinc-600">
            Minter vos extraits vocaux ou chansons comme NFT avec licence intégrée et royalties EIP-2981.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-xl font-semibold mb-2">💸 Monétisez</h3>
          <p className="text-zinc-600">
            Vendez directement à vos fans, paiements instantanés, royalties automatiques à la revente.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-xl font-semibold mb-2">🌐 Connectez</h3>
          <p className="text-zinc-600">
            Construisez une communauté propriétaire qui investit dans vos créations.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Prêt à reprendre le contrôle ?</h2>
        <a
          href="/app"
          className="px-8 py-4 rounded-2xl bg-purple-600 text-white text-lg font-medium shadow hover:bg-purple-700 transition"
        >
          Lancer l’app Harmonia
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-10 px-6 text-center space-y-4">
        <p>© {new Date().getFullYear()} Harmonia. Tous droits réservés.</p>
        <div className="flex gap-6 justify-center text-sm">
          <a href="/terms" className="hover:text-white">Conditions</a>
          <a href="/privacy" className="hover:text-white">Confidentialité</a>
          <a href="#" className="hover:text-white">Twitter</a>
        </div>
      </footer>
    </div>
  );
}
