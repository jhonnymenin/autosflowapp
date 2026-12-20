import Link from "next/link";

export default function ServiceNotFound() {
  return (
    <section className="night relative overflow-hidden pt-[calc(4rem+6rem)] pb-28">
      <div className="container-p relative z-[2] grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p aria-hidden="true" className="t-num text-[clamp(5rem,14vw,11rem)] leading-none text-[var(--blue-glow)]">
            404
          </p>
          <h1 className="t-display mt-6">Serviço não encontrado</h1>
          <p className="t-lead mt-6 max-w-xl text-[var(--on-night-mute)]">
            Esse endereço não existe ou o serviço saiu da vitrine. Veja os outros serviços dos nossos parceiros.
          </p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Link href="/prototipo/servicos" className="btn btn-white">
            Ver todos os serviços
          </Link>
        </div>
      </div>
    </section>
  );
}
