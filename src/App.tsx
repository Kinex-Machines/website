import { company } from './content';
import { LegalFooter } from './components/LegalFooter';
import { LegalPage } from './components/LegalPage';
import { PixelRobotics } from './components/PixelRobotics';
import { isLegalPath, normalizePath } from './legal';

export default function App({ pathname = '/' }: { pathname?: string }) {
  const path = normalizePath(pathname);
  if (isLegalPath(path)) return <LegalPage pathname={path} />;
  return (
    <div className="intro-page intro-page--pixel">
      <main className="intro" id="main">
        <header className="intro-brand">
          <img src="/brand/kinex-black.svg" width="42" height="46" alt="" />
          <h1>Kinex Machines</h1>
        </header>
        <div className="intro-letter">
          <h2>Physical AI for factories.</h2>
          <p>
            We’re building physical AI infrastructure to make factory robots easy for workers
            to teach and deploy.
          </p>
          <p>
            Our bet is that the workers who know the job should be the ones teaching the robots.
            We’re building a feedback loop: workers demonstrate tasks, we collect data from factory
            deployments, and we use the successes and failures to guide simulation experiments and
            improve the models. We believe physical AI will scale through learning from real factory work.
          </p>
          <section className="intro-background" aria-labelledby="background-title">
            <h2 id="background-title">Our background:</h2>
            <ul>
              <li>Shipped AI models &amp; infrastructure for frontier companies/labs</li>
              <li>
                Robotics &amp; AI Research @ Tsinghua, SJTU, EleutherAI, Uni. of Maryland &amp; more; Published @
                NeurIPS, AACL, EACL, &amp; more
              </li>
              <li>
                Founded Malaysia’s first research program backed by 50+ researchers from frontier
                labs/top unis; bootstrapped a side business, scaled to ~$15K MRR
              </li>
              <li>
                Competed in the International Olympiad on Astronomy and Astrophysics.
              </li>
            </ul>
          </section>
          <p>
            We’ve signed four SME pilot customers in Penang, Malaysia, and are preparing for our
            first deployments. If you run a factory or want to build with us, we’d like to hear
            from you. Email us at{' '}
            <a className="intro-email" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
        </div>
      </main>
      <PixelRobotics />
      <LegalFooter />
    </div>
  );
}
