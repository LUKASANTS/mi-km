import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-kerigma-skyDark/60 bg-kerigma-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative inline-block h-12 w-12 rounded-full overflow-hidden ring-2 ring-kerigma-skyDark">
                <Image
                  src="/logo.jpeg"
                  alt="MI-KM"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div className="leading-tight">
                <p className="text-xs uppercase tracking-[0.18em] text-kerigma-muted">
                  Ministério Internacional
                </p>
                <p className="text-lg font-semibold text-kerigma-blueDark">
                  Kerigma
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-kerigma-muted max-w-xs">
              Uma comunidade que acolhe, ensina e envia. Um só Senhor, uma só fé,
              um só batismo.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-kerigma-blueDark uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-kerigma-muted">
              <li>
                <Link className="hover:text-kerigma-blueDark" href="/">
                  Início
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-kerigma-blueDark"
                  href="/ministerios"
                >
                  Ministérios
                </Link>
              </li>
              <li>
                <Link className="hover:text-kerigma-blueDark" href="/cultos">
                  Cultos
                </Link>
              </li>
              <li>
                <Link className="hover:text-kerigma-blueDark" href="/eventos">
                  Eventos
                </Link>
              </li>
              <li>
                <Link className="hover:text-kerigma-blueDark" href="/devocional">
                  Devocional
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-kerigma-blueDark uppercase tracking-wider">
              Contato
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-kerigma-muted">
              <li>contato@mikerigma.org</li>
              <li>WhatsApp: a definir</li>
              <li>Instagram: @mikerigma</li>
            </ul>
            <Link
              href="/contato"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-kerigma-blue text-white text-sm font-medium px-4 py-2 hover:bg-kerigma-blueDark transition"
            >
              Fale conosco
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-kerigma-skyDark/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-kerigma-muted">
          <p>© {new Date().getFullYear()} Ministério Internacional Kerigma — MI-KM. Todos os direitos reservados.</p>
          <p>Feito com fé e cuidado.</p>
        </div>
      </div>
    </footer>
  );
}
