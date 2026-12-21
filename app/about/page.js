import SubPageShell, { Arrow, Crumb, Eyebrow } from "@/components/subpage/SubPageShell";

export const metadata = {
  title: "About Us | SVAVASS",
  description:
    "SVAVASS by DFPL Group: an estate for wellbeing and senior living near Bareilly, conceived around the freedom to live on your own terms.",
};

const PHILOSOPHY = [
  [
    "Independence & Dignity",
    "The freedom to make your own decisions, follow your own routines and enjoy the privacy of a home that is entirely yours.",
    "/assets/pages/about-living-room",
    "A bright living room with glass doors open to a private garden",
  ],
  [
    "Safety & Peace of Mind",
    "A thoughtfully considered environment that supports everyday confidence and offers reassurance to residents and their families.",
    "/assets/pages/about-senior-care",
    "A doctor chatting with a resident beside the pool",
  ],
  [
    "Active & Engaged Living",
    "Opportunities to rediscover interests, explore new experiences, build friendships and remain connected to the things that bring you joy.",
    "/assets/pages/about-senior-dining",
    "Four friends laughing over a meal at a round dining table",
  ],
  [
    "Preventive Wellbeing",
    "An approach that recognises the importance of movement, nourishment, emotional wellbeing and thoughtful everyday habits.",
    "/assets/pages/about-senior-yoga",
    "Residents practising breathing exercises outdoors",
  ],
];

const LEADERS = [
  [
    "Mr. Naveen Khandelwal",
    "Founder & Chairman, DFPL Group",
    "Mr. Naveen Khandelwal is the Founder and Chairman of DFPL Group. Under his leadership, the Group has diversified across food processing, nutrition, warehousing and infrastructure development. His entrepreneurial vision has shaped the Group’s expansion into businesses that address evolving societal and economic needs. SVAVASS represents a new direction for this vision, bringing the Group’s established capabilities together with a focus on independent senior living, meaningful experiences and holistic wellbeing.",
  ],
  [
    "Mrs. Sangeeta Khandelwal",
    "Co-promoter, DFPL Group",
    "An entrepreneur with experience in real estate, Mrs. Sangeeta Khandelwal is a co-promoter of DFPL Group. Her entrepreneurial background brings a complementary perspective to the Group’s business journey, particularly as it explores opportunities within the residential and wellbeing sectors. Through SVAVASS, this experience finds a new expression in the vision for a living environment centred on individuality, comfort and quality of life.",
  ],
];

const STRENGTHS = [
  ["Food Processing", "Developing and supplying fortified food products that contribute to public nutrition initiatives."],
  ["Nutrition", "Developing specialised nutritional solutions with a focus on addressing essential nourishment needs."],
  ["Warehousing", "Developing Grade-A warehousing infrastructure through land acquisition, planning and project execution capabilities."],
  ["Infrastructure Development", "Bringing engineering, procurement and construction capabilities to essential infrastructure projects."],
];

const GLANCE = [
  ["Since 2005", "A journey of growth and diversification"],
  ["40+ years", "Collective experience of founders and promoters"],
  ["₹650 crore+", "Annual turnover"],
  ["300+", "Qualified professionals"],
];

const COMPANIES = [
  "DFPL Industries & Interlink Foods",
  "Nuflower Foods and Nutrition",
  "Skymettle Infrastructure",
  "Carbyne Infrastructure",
];

export default function AboutPage() {
  return (
    <SubPageShell>
      {/* 01. Hero */}
      <section id="top" className="sp-photo-hero has-overlay" aria-labelledby="ab-title">
        <div className="sp-hero-bg" aria-hidden="true">
          <img src="/assets/pages/cabanas.jpg" alt="" />
        </div>
        <div className="sp-wrap">
          <Crumb label="About Us" />
          <h1 id="ab-title" className="sp-h1">
            Life Has More to Offer. And So Do You
          </h1>
          <p className="sp-lead">
            An estate for wellbeing and senior living, conceived around the
            freedom to live on your own terms.
          </p>
          <p className="ab-hero-promise">Ab Zindagi Aur Bhi Apni</p>
        </div>
      </section>

      {/* 02. Our story */}
      <section className="sp-sec sp-pat-light" aria-labelledby="ab-story">
        <div className="sp-wrap sp-split ab-story">
          <div className="ab-story-photo">
            <div className="sp-ph sp-arch">
              <img src="/assets/pages/about-senior-living-1200x900.jpg" srcSet="/assets/pages/about-senior-living-750x560.jpg 750w, /assets/pages/about-senior-living-1200x900.jpg 1200w" sizes="(max-width: 767px) 100vw, 50vw" alt="An older couple walking hand in hand along a flowering garden path" />
            </div>
            <div className="ab-promise">
              <p className="sp-eyebrow">Our promise</p>
              <p>Ab Zindagi Aur Bhi Apni</p>
            </div>
          </div>
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 id="ab-story" className="sp-h2">
              Because Life Is Still Yours to Explore
            </h2>
            <p className="sp-lead">
              Throughout life, we take on many roles. We build careers, nurture
              families, fulfil responsibilities and make countless plans for
              the people we love.
            </p>
            <p className="sp-lead">
              But beyond these roles lies an individual with interests,
              aspirations and a world of possibilities still waiting to be
              explored. SVAVASS was envisioned with this individual in mind.
            </p>
            <p className="sp-lead">
              Located near Bareilly, SVAVASS is an estate for wellbeing and
              senior living, bringing together thoughtfully planned residences,
              spaces for recreation and social engagement, and an approach to
              wellbeing that extends beyond conventional residential living.
            </p>
            <p className="sp-lead">
              It is a vision for a community where growing older does not mean
              growing out of the things you love. Where independence is
              respected, companionship comes naturally, and every day can
              unfold a little differently.
            </p>
            <p className="sp-lead">
              Because the years ahead deserve just as much imagination as the
              years gone by.
            </p>
            <div className="sp-btns">
              <a className="sp-btn is-line btn-line" href="/#estate">
                Discover the Estate <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Our philosophy */}
      <section className="sp-sec sp-pat-cream" aria-labelledby="ab-philosophy">
        <div className="sp-wrap">
          <Eyebrow center>Our philosophy</Eyebrow>
          <h2 id="ab-philosophy" className="sp-h2 sp-center">
            The Freedom to Be More of Yourself
          </h2>
          <p className="sp-lead sp-center ab-intro">
            We believe that a fulfilling life is not defined by age, but by the
            choices, experiences and relationships that give it meaning. At
            SVAVASS, this belief informs the way we envision homes, shared
            spaces, everyday experiences and wellbeing.
          </p>
          <ul className="sp-cards4">
            {PHILOSOPHY.map(([t, d, img, alt], i) => (
              <li key={t} className="sp-card ab-approach">
                <span className="sp-ph ab-approach-ph">
                  <img src={`${img}-1200x800.jpg`} srcSet={`${img}-750x500.jpg 750w, ${img}-1200x800.jpg 1200w`} sizes="(max-width: 767px) 100vw, 25vw" alt={alt} />
                </span>
                <span className="num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04. Our identity */}
      <section className="sp-sec sp-pat-light" aria-labelledby="ab-identity">
        <div className="sp-wrap sp-split ab-dev">
          <div className="ab-dev-panel">
            <p className="ab-identity-mark">SVAVASS</p>
            <p>Ab Zindagi Aur Bhi Apni</p>
          </div>
          <div>
            <Eyebrow>Our identity</Eyebrow>
            <h2 id="ab-identity" className="sp-h2">
              Made for a Life of Your Own
            </h2>
            <p className="sp-lead">
              The bird in our identity represents the spirit of independence:
              the freedom to choose one’s own direction, explore new
              possibilities and remain true to oneself.
            </p>
            <p className="sp-lead">
              It reflects our belief that every stage of life brings its own
              opportunities for discovery.
            </p>
            <p className="sp-lead">
              Our promise, <em>Ab Zindagi Aur Bhi Apni</em>, captures this
              sentiment. It is an invitation to embrace the years ahead with
              confidence, curiosity and the freedom to live a little more for
              yourself.
            </p>
          </div>
        </div>
      </section>

      {/* 05. Vision & mission */}
      <section className="sp-sec sp-pat-dark" aria-labelledby="ab-vision">
        <div className="sp-wrap">
          <h2 id="ab-vision" className="sr-only">Our vision and mission</h2>
          <div className="ab-vm">
            <div>
              <Eyebrow light>Our vision</Eyebrow>
              <h3 className="sp-h2">To Reimagine Senior Living in India</h3>
              <p className="sp-lead">
                To create environments where the later years of life are
                celebrated as a time of independence, personal fulfilment,
                meaningful connections and continued possibilities.
              </p>
            </div>
            <div>
              <Eyebrow light>Our mission</Eyebrow>
              <h3 className="sp-h2">To Make Wellbeing a Way of Life</h3>
              <p className="sp-lead">
                To bring together thoughtful residential design, engaging
                experiences, community spaces and preventive wellbeing within
                an estate that respects individuality and supports everyday
                independence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Leadership */}
      <section className="sp-sec sp-pat-cream" aria-labelledby="ab-leaders">
        <div className="sp-wrap">
          <Eyebrow center>Our leadership</Eyebrow>
          <h2 id="ab-leaders" className="sp-h2 sp-center">
            Experience That Gives Purpose to Progress
          </h2>
          <p className="sp-lead sp-center ab-intro">
            Behind SVAVASS is a leadership that brings together entrepreneurial
            experience, an understanding of infrastructure development and a
            commitment to community wellbeing. With SVAVASS, the leadership
            envisions an environment where thoughtful development extends
            beyond physical spaces to enrich the way people experience
            everyday life.
          </p>
          <ul className="ab-leaders">
            {LEADERS.map(([name, role, bio]) => (
              <li key={name} className="sp-card">
                <h3>{name}</h3>
                <p className="role">{role}</p>
                <p>{bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07. DFPL Group */}
      <section className="sp-sec sp-pat-light" aria-labelledby="ab-dev">
        <div className="sp-wrap">
          <div className="sp-split ab-dev">
            <div className="ab-dev-panel">
              <img className="logo" src="/assets/pages/logo-dfpl-footer.png" alt="DFPL Group" />
              <p>Since 2005</p>
            </div>
            <div>
              <Eyebrow>Our foundation | DFPL Group</Eyebrow>
              <h2 id="ab-dev" className="sp-h2">
                Built on Experience. Inspired by a Larger Purpose
              </h2>
              <p className="sp-lead">
                Since 2005, DFPL Group has built a diversified business presence
                across food processing, nutrition, warehousing and
                infrastructure development. Its journey reflects a commitment to
                developing capabilities that contribute to everyday wellbeing,
                essential infrastructure and economic progress.
              </p>
              <p className="sp-lead">
                From developing nutrition-focused solutions to executing
                large-scale infrastructure projects, the Group brings together
                experience across sectors that serve fundamental human and
                societal needs. With SVAVASS, DFPL Group extends this
                perspective into a new chapter, creating a residential estate
                where thoughtful development and holistic wellbeing come
                together.
              </p>
            </div>
          </div>

          <h3 className="sp-h2 sp-center ab-subhead">Our Business Strengths</h3>
          <ul className="sp-cards4">
            {STRENGTHS.map(([t, d], i) => (
              <li key={t} className="sp-card ab-approach ab-strength">
                <span className="num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sp-sec sp-pat-dark" aria-labelledby="ab-glance">
        <div className="sp-wrap">
          <Eyebrow light center>The Group at a glance</Eyebrow>
          <h2 id="ab-glance" className="sp-h2 sp-center">
            Different Businesses. A Shared Purpose.
          </h2>
          <ul className="ab-stats ab-stats-4" aria-label="DFPL Group in numbers">
            {GLANCE.map(([v, l]) => (
              <li key={l}>
                <strong>{v}</strong>
                <span>{l}</span>
              </li>
            ))}
          </ul>
          <ul className="ab-companies" aria-label="Group companies">
            {COMPANIES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="sp-btns sp-center ab-center-btns">
            <a
              className="sp-btn is-line-light btn-line-light"
              href="https://www.dfplgroup.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore DFPL Group <Arrow light />
            </a>
          </div>
        </div>
      </section>

      {/* 08. The next chapter */}
      <section className="sp-sec sp-pat-cream" aria-labelledby="ab-next">
        <div className="sp-wrap sp-split ab-story">
          <div>
            <Eyebrow>The next chapter</Eyebrow>
            <h2 id="ab-next" className="sp-h2">
              Building Spaces. Enriching Lives
            </h2>
            <p className="sp-lead">
              The understanding that wellbeing extends beyond nourishment, and
              that infrastructure can influence the way people live, forms a
              meaningful connection between DFPL Group’s established businesses
              and its vision for SVAVASS.
            </p>
            <p className="sp-lead">
              It is an opportunity to bring these perspectives together in a
              setting that places people, their aspirations and their everyday
              experiences at the centre of development. At SVAVASS, the
              ambition is not simply to create another residential address, but
              to envision a more fulfilling way of living.
            </p>
            <div className="sp-btns">
              <a className="sp-btn is-line btn-line" href="/">
                Explore Life at SVAVASS <Arrow />
              </a>
            </div>
          </div>
          <div className="sp-ph sp-arch">
            <img src="/assets/pages/clubhouse-pool.jpg" alt="The SVAVASS clubhouse beside the pool" />
          </div>
        </div>
      </section>

      <section className="sp-pat-light ab-rera" aria-label="Project disclosure">
        <div className="sp-wrap">
        <div className="ab-rera-card">
          <div>
            <p className="sp-eyebrow">Project disclosure</p>
            <dl>
              <dt>Registered Project</dt>
              <dd>Senior Living</dd>
            </dl>
            <span className="divider" aria-hidden="true" />
            <dl>
              <dt>RERA No.</dt>
              <dd>UPRERAPRJ151100/04/2026</dd>
            </dl>
            <span className="divider" aria-hidden="true" />
            <dl>
              <dt>Registered Promoter</dt>
              <dd>CIPL Services Private Limited</dd>
            </dl>
            <span className="divider" aria-hidden="true" />
            <dl>
              <dt>RERA Proposed Completion</dt>
              <dd>20 March 2028</dd>
            </dl>
          </div>
          <a className="sp-btn is-line btn-line" href="https://www.up-rera.in/Projectsummary?IRSAHEB=D6PY3lyims8%3D&NPJ6RAme=EusSIsJ3LWlYWJ0PurBGfw%3D%3D&PaURJEMAN4=ZL9MNERkNdahd4b2pG%2FFpiFivl1nFcOC&UI0aPA1ISD=JwgseQAawlE%3D&hfFlag=l6PcCWcVUkHesJ6Vd+wf+Q%3D%3D" target="_blank" rel="noopener noreferrer">
            View RERA Registration <Arrow />
          </a>
        </div>
        </div>
      </section>

      {/* 09. Closing invitation */}
      <section className="sp-sec sp-pat-cream" aria-labelledby="ab-visit">
        <div className="sp-wrap sp-split sp-cta">
          <div>
            <Eyebrow>Ab Zindagi Aur Bhi Apni</Eyebrow>
            <h2 id="ab-visit" className="sp-h2 is-lg">
              There Is Still So Much Life to Live
            </h2>
            <p className="sp-lead">
              New interests to discover. Familiar joys to return to.
              Conversations to look forward to. And countless moments to make
              your own.
            </p>
            <div className="sp-btns">
              <a className="sp-btn is-gold btn-gold" href="/#estate">
                Discover the Estate
              </a>
              <a className="sp-btn is-line btn-line" href="/contact">
                Connect With Us <Arrow />
              </a>
            </div>
          </div>
          <div className="sp-ph sp-arch">
            <img src="/assets/pages/family-visit.jpg" alt="A grandmother greeting her granddaughter on the steps as the family arrives" />
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
