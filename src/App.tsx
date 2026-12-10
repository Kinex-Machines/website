import { company } from './content';
import { LegalFooter } from './components/LegalFooter';
import { LegalPage } from './components/LegalPage';
import { AsciiRobotics } from './components/AsciiRobotics';
import { isLegalPath, normalizePath } from './legal';

export default function App({ pathname = '/' }: { pathname?: string }) {
  const path = normalizePath(pathname);
  if (isLegalPath(path)) return <LegalPage pathname={path} />;
  return (
    <div className="intro-page intro-page--compact">
      <main className="intro" id="main">
        <header className="intro-brand">
          <img src="/brand/kinex-black.svg" width="42" height="46" alt="" />
          <h1>Kinex Machines</h1>
        </header>
        <div className="intro-letter">
          <h2>Physical AI for factories.</h2>
          <p>
            We’re building physical AI infrastructure so factory workers can teach and deploy
            robots themselves. We believe scaling physical AI depends on forward-deployed data.
            We use worker demonstrations and successes and failures from real deployments to
            simulate the scenarios and guide simulation experiments to iteratively improve the models.
          </p>
          <AsciiRobotics />
          <section className="intro-background" aria-labelledby="background-title">
            <h2 id="background-title">A little about us:</h2>
            <ul>
              <li>Shipped AI models &amp; infrastructure for frontier AI companies/labs</li>
              <li>
                Robotics &amp; AI Research @ Tsinghua, SJTU, EleutherAI, Uni. of Maryland &amp; more; Published @
                NeurIPS, AACL, EACL, &amp; more
              </li>
              <li>
                Founded Malaysia’s first research program backed by 50+ researchers from frontier
                labs/top unis; bootstrapped a tutoring business, scaled to ~$10K MRR
              </li>
              <li>
                Competed in the International Olympiad on Astronomy and Astrophysics; Gold medalist in the National Physics Olympiad
              </li>
            </ul>
          </section>
          <p>
            We’re working towards factory pilots. If you run a factory or want to build
            with us, we’d like to hear from you. Email us at{' '}
            <a className="intro-email" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
        </div>
      </main>
      <LegalFooter />
    </div>
  );
}
