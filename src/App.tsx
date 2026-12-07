import { company } from './content';
import { LegalFooter } from './components/LegalFooter';
import { LegalPage } from './components/LegalPage';
import { isLegalPath, normalizePath } from './legal';

export default function App({ pathname = '/' }: { pathname?: string }) {
  const path = normalizePath(pathname);
  if (isLegalPath(path)) return <LegalPage pathname={path} />;
  return (
    <div className="intro-page">
      <main className="intro" id="main">
        <header className="intro-brand">
          <img src="/brand/kinex-black.svg" width="42" height="46" alt="" />
          <h1>Kinex Machines</h1>
        </header>
        <div className="intro-letter">
          <h2>Physical AI for factories.</h2>
          <p>
            The people who know the work should be the ones teaching the robots. We’re building
            physical AI infrastructure that lets factory operators do that through demonstration
            and everyday language. Our bet is that robots should be easy to teach and within reach
            of every factory.
          </p>
          <section className="intro-background" aria-labelledby="background-title">
            <h2 id="background-title">Our background:</h2>
            <ul>
              <li>Shipped AI models &amp; infrastructure for frontier companies (YC-backed)/labs</li>
              <li>
                Robotics &amp; AI Research @ Tsinghua, SJTU, EleutherAI, Uni. of Maryland &amp; more; Published @
                NeurIPS, AACL, EACL, &amp; more
              </li>
              <li>
                Competed in FIRST Robotics and the International Olympiad on Astronomy and
                Astrophysics.
              </li>
              <li>
                PETRONAS scholar (~$1M in scholarships); founded a nonprofit and Malaysia’s first
                research program backed by 50+ researchers from frontier labs/top unis.
              </li>
            </ul>
          </section>
          <p>
            We’re working towards factory pilots. If you run a factory or want to build
            with us, we’d like to hear from you.
          </p>
          <a className="intro-email" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>
      </main>
      <LegalFooter />
    </div>
  );
}
