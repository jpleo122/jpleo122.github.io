import Layout from './Layout'

export default function App() {
  return (
    <Layout>
      <section className="text-center">
        <h1 className="mb-2 text-[clamp(2.5rem,8vw,4.5rem)] tracking-[-0.02em]">
          Jonathan Leo
        </h1>
        <p className="mb-8 text-xl text-[#9da7b3]">A Builder.</p>
        <nav className="flex justify-center gap-6">
          <a
            className="font-medium text-[#58a6ff] no-underline hover:underline"
            href="https://github.com/jpleo122"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="font-medium text-[#58a6ff] no-underline hover:underline"
            href="mailto:jpleo122@gmail.com"
          >
            Email
          </a>
        </nav>
      </section>
    </Layout>
  )
}
