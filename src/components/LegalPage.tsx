import { company } from '../content';
import { legalPages, type LegalPath } from '../legal';
import { LegalFooter } from './LegalFooter';

function Email() {
  return <a href={`mailto:${company.email}`}>{company.email}</a>;
}

function Privacy() {
  return (
    <>
      <p>
        This notice covers the Kinex Machines website and enquiries sent to us by email.
        For privacy requests, contact {company.founder} at the email address below.
      </p>
      <section>
        <h2>Information you share</h2>
        <p>
          If you email us, we receive your email address, your message and any information you choose
          to include, such as your name or company. We use this information to respond and discuss
          your enquiry, including possible collaborations or factory pilots.
        </p>
        <p>
          Providing this information is voluntary. Without a contact address and enough detail about
          your enquiry, we may be unable to respond.
        </p>
      </section>
      <section>
        <h2>Website visits</h2>
        <p>
          We have not added analytics, advertising trackers or cookies to this website. The site
          has no account registration or contact form. Email links open your own email application.
        </p>
        <p>
          Hosting services may process technical information, such as your IP address, browser type,
          requested pages and access times, to deliver and protect the website.
        </p>
      </section>
      <section>
        <h2>Service providers and retention</h2>
        <p>
          Email and hosting providers may process information to operate those services, including
          on infrastructure outside your country. We do not sell your personal information.
          Information may also be disclosed where required by law.
        </p>
        <p>
          We keep correspondence for as long as needed to handle the enquiry and related discussions,
          or to meet applicable legal obligations. Technical logs are subject to the hosting
          provider’s retention settings.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to access, correct or delete information you have shared, withdraw your consent
          to its use, or ask us to stop following up. We may need to verify your identity and retain
          information where required by law. Contact <Email />.
        </p>
      </section>
      <section>
        <h2>Changes to this notice</h2>
        <p>
          We will update this page if the website or our information practices change. The date above
          identifies the latest revision.
        </p>
      </section>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        These terms apply to the Kinex Machines informational website, maintained by{' '}
        {company.founder}.
      </p>
      <section>
        <h2>About the website</h2>
        <p>
          This site describes work in progress in robotics and physical AI. Descriptions of planned
          capabilities, demonstrations or pilots are not a promise of product availability or
          performance. Content may change as the work develops.
        </p>
        <p>
          A visit or enquiry does not create a purchase, partnership or pilot agreement. Any such
          arrangement would be covered by a separate agreement with the relevant parties.
        </p>
      </section>
      <section>
        <h2>Using the site</h2>
        <p>
          You may read and link to the website for lawful purposes. Do not attempt to disrupt its
          operation, gain unauthorised access or use it to misrepresent an affiliation with Kinex
          Machines.
        </p>
      </section>
      <section>
        <h2>Content and branding</h2>
        <p>
          Rights in the Kinex Machines name, logo and original website content remain with their
          respective owners. Linking to the site does not give permission to use the branding in a
          way that suggests sponsorship or endorsement. For other uses, contact <Email />.
        </p>
      </section>
      <section>
        <h2>Availability and other services</h2>
        <p>
          We aim to keep the information accurate, but do not guarantee that the site will always be
          available or free from errors. If you notice an error, please email us. Nothing in these
          terms limits rights or responsibilities that cannot be limited under applicable law.
        </p>
        <p>
          Services you access separately, including your email provider, operate under their own
          terms and privacy policies. Our handling of enquiries is described in our{' '}
          <a href="/privacy/">Privacy notice</a>.
        </p>
      </section>
      <section>
        <h2>Contact and updates</h2>
        <p>
          Questions about these terms can be sent to <Email />. Updates will be posted here with a
          revised date.
        </p>
      </section>
    </>
  );
}

function Imprint() {
  return (
    <>
      <p>
        Kinex Machines is a robotics company building physical AI for factories.
      </p>
      <dl className="imprint-details">
        <div>
          <dt>Company</dt>
          <dd>{company.name}</dd>
        </div>
        <div>
          <dt>Responsible for this website</dt>
          <dd>{company.founder}</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd><Email /></dd>
        </div>
        <div>
          <dt>Website</dt>
          <dd><a href="/">kinexmachines.com</a></dd>
        </div>
      </dl>
      <p>
        For business enquiries or questions about the content of this website, please use the email
        address above.
      </p>
    </>
  );
}

export function LegalPage({ pathname }: { pathname: LegalPath }) {
  const page = legalPages[pathname];
  return (
    <div className="intro-page">
      <main className="intro legal-page" id="main">
        <header className="intro-brand">
          <a className="legal-home" href="/" aria-label="Kinex Machines home">
            <img src="/brand/kinex-black.svg" width="42" height="46" alt="" />
            <span>Kinex Machines</span>
          </a>
        </header>
        <article className="legal-copy">
          <h1>{page.title}</h1>
          <p className="legal-updated">Updated <time dateTime="2026-12-09">9 December 2026</time></p>
          {pathname === '/privacy/' ? <Privacy /> : pathname === '/terms/' ? <Terms /> : <Imprint />}
        </article>
        <a className="legal-back" href="/">Back to home</a>
      </main>
      <LegalFooter pathname={pathname} />
    </div>
  );
}
