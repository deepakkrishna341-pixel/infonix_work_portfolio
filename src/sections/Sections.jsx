import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiPhp,
  SiReact,
  SiHtml5,
  SiLaravel,
  SiMysql,
  SiGit,
  SiGithub,
  SiNetlify
} from 'react-icons/si'

import { FaCss3Alt } from 'react-icons/fa'

import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiX,
  FiAward,
  FiSend
} from 'react-icons/fi'

import Journey from '../components/Journey'
import Socials from '../components/Socials'
import Cards from '../components/Cards'
import { goTo } from '../hooks/useSmoothScroll'
import { person, education, skills, certs, award, nav } from '../data/content'


// Skill icons
const ico = {
  python: [SiPython, '#3776AB'],
  cpp: [SiCplusplus, '#00599C'],
  js: [SiJavascript, '#F7DF1E'],
  php: [SiPhp, '#8892BF'],
  react: [SiReact, '#61DAFB'],
  html: [SiHtml5, '#E34F26'],
  css: [FaCss3Alt, '#1572B6'],
  laravel: [SiLaravel, '#FF2D20'],
  mysql: [SiMysql, '#4479A1'],
  git: [SiGit, '#F05032'],
  github: [SiGithub, '#FFFFFF'],
  netlify: [SiNetlify, '#00C7B7']
}


const Split = ({ text }) => (
  <span className="split" aria-label={text}>
    {[...text].map((c, i) => (
      <span className="ch" key={i} aria-hidden="true">
        {c === ' ' ? '\u00a0' : c}
      </span>
    ))}
  </span>
)


const Head = ({ children, sub }) => (
  <header className="head">
    <h2 data-split>
      <Split text={children} />
    </h2>
    {sub && <p data-reveal>{sub}</p>}
  </header>
)


const Flies = () => (
  <div className="flies" aria-hidden="true">
    {Array.from({ length: 16 }, (_, i) => (
      <i
        key={i}
        style={{
          left: (i * 37) % 100 + '%',
          top: (i * 53) % 90 + '%',
          animationDelay: -i * 0.9 + 's',
          animationDuration: 7 + (i % 5) * 2 + 's'
        }}
      />
    ))}
  </div>
)


// HERO SECTION
export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">

        <h1 className="title" aria-label="Deepak Krishna">
          <span className="w">
            <Split text="DEEPAK" />
          </span>
          <span className="w">
            <Split text="KRISHNA" />
          </span>
        </h1>

        <p className="hero-fade tag">
          Aspiring Full-Stack Developer · MCA student from Kerala
        </p>

        <div className="hero-fade btns">
          <button
            className="btn solid"
            onClick={() => goTo('projects')}
          >
            Explore my work <FiArrowDown />
          </button>

          <a
            className="btn line"
            href={person.resume}
            download="Deepak-Krishna-MS-Resume.pdf"
          >
            Download resume <FiDownload />
          </a>
        </div>

        <div className="hero-fade">
          <Socials />
        </div>

      </div>
    </section>
  )
}


// TERMINAL COMPONENT
function Terminal() {
  const r = useRef(null)

  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          r.current.classList.add('go')
          o.disconnect()
        }
      },
      { threshold: 0.4 }
    )

    o.observe(r.current)

    return () => o.disconnect()
  }, [])

  return (
    <div className="term" ref={r} aria-label="Quick facts">
      <p>role: MCA student</p>
      <p>stack: PHP, Laravel, React, MySQL</p>
      <p>based: Idukki, Kerala</p>
      <p>
        status: open to internships
        <b className="cur" />
      </p>
    </div>
  )
}


// ABOUT SECTION
export function About() {
  return (
    <section id="about" className="scene s-night">

      <div className="bg" />
      <Flies />

      <div className="inner two">

        <div>
          <p className="eyebrow" data-reveal>
            Meet the developer
          </p>

          <h2 className="h2" data-split>
            <Split text="A student who ships" />
          </h2>

          <div className="prose" data-reveal>
            <p>
              I am pursuing a Master of Computer Applications after
              completing my BCA, and I enjoy turning ideas into
              working web software.
            </p>

            <p>
              My projects range from a Laravel event management
              system to a travel planner with a companion finder,
              and two sites deployed live on Netlify. I am interested
              in software development, web technologies, cloud
              computing and artificial intelligence.
            </p>

            <p>
              I am improving my development and problem-solving
              skills with every project. I speak English, Malayalam
              and Hindi.
            </p>
          </div>
        </div>

        <div className="aside" data-reveal>
          <Terminal />

          <figure className="frame">
            <img
              src="/images/deepak.jpg"
              alt="Deepak Krishna MS in a black suit"
              loading="lazy"
            />

            <i className="c1" />
            <i className="c2" />
            <i className="c3" />
            <i className="c4" />
          </figure>
        </div>

      </div>
    </section>
  )
}


// EDUCATION SECTION
export function Education() {
  return (
    <section id="education" className="scene s-dusk">

      <div className="bg" />

      <div className="inner">

        <Head sub="From school to my master’s, one step after another.">
          Education
        </Head>

        <ol className="tl">
          <i className="tl-line" />
          <i className="tl-fill" />

          {education.map(e => (
            <li key={e.title} className="tl-item">

              <i className="dot" />

              <span className="when">
                {e.when}
              </span>

              <h3>{e.title}</h3>

              <p>
                {e.place}{e.uni && ', ' + e.uni}
              </p>

              <span className="chip">
                {e.note}
              </span>

            </li>
          ))}

        </ol>

      </div>
    </section>
  )
}


// SKILLS SECTION
export function Skills() {

  const [cat, setCat] = useState(0)
  const list = useRef(null)
  const seen = useRef(false)

  useEffect(() => {

    const reduce = matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const run = () => {

      gsap.fromTo(
        list.current.querySelectorAll('.bar i'),

        { scaleX: 0 },

        {
          scaleX: (k, el) => el.dataset.v / 100,
          duration: reduce ? 0 : 1.1,
          ease: 'power3.out',
          stagger: 0.08,
          overwrite: true
        }
      )

      list.current.querySelectorAll('.pct').forEach(el => {

        const o = { v: 0 }

        gsap.to(o, {
          v: +el.dataset.v,
          duration: reduce ? 0 : 1.1,
          ease: 'power3.out',

          onUpdate: () => {
            el.textContent = Math.round(o.v) + '%'
          }
        })

      })
    }

    let st

    if (seen.current) {
      run()
    } else {

      st = ScrollTrigger.create({
        trigger: list.current,
        start: 'top 85%',
        once: true,

        onEnter: () => {
          seen.current = true
          run()
        }
      })

    }

    return () => {
      st && st.kill()
    }

  }, [cat])


  const [name, rows] = skills[cat]

  return (
    <section id="skills" className="scene s-night">

      <div className="bg" />
      <Flies />

      <div className="inner">

        <Head sub="Self-assessed skill levels, grouped by area. Pick a group to see its chart.">
          Skills
        </Head>

        <div className="tabs" role="tablist">

          {skills.map(([t], k) => (
            <button
              key={t}
              role="tab"
              aria-selected={k === cat}
              className={k === cat ? 'on' : ''}
              onClick={() => setCat(k)}
            >
              {t}
            </button>
          ))}

        </div>

        <div
          className="chart"
          ref={list}
          role="img"
          aria-label={name + ' skill levels'}
        >

          {rows.map(([n, v, k]) => {

            const [Ic, col] = (k && ico[k]) || []

            return (
              <div className="srow" key={name + n}>

                <span className="sname">
                  {Ic
                    ? <Ic color={col} />
                    : <i className="dotc" />
                  }

                  {n}
                </span>

                <span className="bar">
                  <i data-v={v} />
                </span>

                <span className="pct" data-v={v}>
                  0%
                </span>

              </div>
            )
          })}

        </div>

      </div>
    </section>
  )
}


// PROJECTS SECTION
export function Projects() {
  return (
    <section id="projects" className="scene s-card">

      <div className="bg" />

      <div className="inner wide">

        <Head sub="Select a card to turn it over. Arrow keys also work.">
          Projects
        </Head>

        <Cards />

      </div>
    </section>
  )
}


// EXPERIENCE SECTION
export function Experience() {
  return (
    <section id="experience" className="scene s-dusk">

      <div className="bg" />

      <div className="inner">

        <Head>Experience</Head>

        <div className="row" data-reveal>

          <span className="when">
            3 months · Online
          </span>

          <div>
            <h3>AI Online Internship</h3>

            <p>
              Completed an online internship focused on artificial intelligence.
            </p>
          </div>

          <span className="note">
            Completed
          </span>

        </div>

        <h3 className="sub jh" data-reveal>
          My learning journey
        </h3>

        <p className="mu" data-reveal>
          Tap a card to see the story.
        </p>

        <Journey />

      </div>
    </section>
  )
}


// CERTIFICATIONS AND ACHIEVEMENTS
export function Credentials() {

  const [open, setOpen] = useState(null)
  const btn = useRef(null)

  useEffect(() => {

    if (!open) return

    btn.current?.focus()

    const k = e => {
      if (e.key === 'Escape') {
        setOpen(null)
      }
    }

    addEventListener('keydown', k)

    return () => removeEventListener('keydown', k)

  }, [open])


  const View = ({ t, img }) =>

    img ? (
      <button
        className="thumb"
        onClick={() => setOpen({ t, img })}
        aria-label={'View ' + t}
      >

        <img
          src={img}
          alt={t}
          loading="lazy"
          decoding="async"
        />

        <span>View certificate</span>

      </button>
    ) : null


  return (
    <section id="credentials" className="scene s-night">

      <div className="bg" />
      <Flies />

      <div className="inner">

        <Head>
          Certifications and achievements
        </Head>

        <div className="two">

          <div data-reveal>

            <h3 className="sub">
              Certifications
            </h3>

            <ul className="plain">

              {certs.map(c => (
                <li key={c.title}>

                  <span>{c.title}</span>

                  <View
                    t={c.title}
                    img={c.img}
                  />

                </li>
              ))}

            </ul>

          </div>


          <div data-reveal>

            <h3 className="sub">
              Achievement
            </h3>

            <FiAward
              className="trophy"
              aria-hidden="true"
            />

            <p className="big">
              {award.title}
            </p>

            <View
              t={award.title}
              img={award.img}
            />

          </div>

        </div>

      </div>


      {open && (

        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={open.t}
          onClick={() => setOpen(null)}
        >

          <button
            ref={btn}
            className="sq x"
            aria-label="Close"
            onClick={() => setOpen(null)}
          >
            <FiX />
          </button>

          <img
            src={open.img}
            alt={open.t}
            onClick={e => e.stopPropagation()}
          />

        </div>

      )}

    </section>
  )
}


// CONTACT SECTION
export function Contact() {

  const [f, setF] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const set = k => e => {
    setF({
      ...f,
      [k]: e.target.value
    })
  }


  const submit = e => {

    e.preventDefault()

    const b = encodeURIComponent(
      `${f.message}\n\nFrom: ${f.name} (${f.email})`
    )

    window.location.href =
      `mailto:${person.email}?subject=${encodeURIComponent(f.subject)}&body=${b}`

  }


  return (
    <section id="contact" className="scene s-dusk">

      <div className="bg" />
      <Flies />

      <div className="inner two">

        <div>

          <h2 className="h2" data-split>
            <Split text="Let’s build something" />
          </h2>

          <p className="big" data-reveal>
            Open to internships and entry-level software or web developer roles.
          </p>

          <p className="prose" data-reveal>

            <a href={'mailto:' + person.email}>
              {person.email}
            </a>

            <br />

            {person.location}

          </p>

          <div data-reveal>
            <Socials />
          </div>

        </div>


        <form data-reveal onSubmit={submit}>

          <FiSend
            className="plane"
            aria-hidden="true"
          />

          <label>
            Name

            <input
              required
              value={f.name}
              onChange={set('name')}
              autoComplete="name"
            />
          </label>


          <label>
            Email

            <input
              required
              type="email"
              value={f.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </label>


          <label>
            Subject

            <input
              required
              value={f.subject}
              onChange={set('subject')}
            />
          </label>


          <label>
            Message

            <textarea
              required
              rows="4"
              value={f.message}
              onChange={set('message')}
            />
          </label>


          <button className="btn solid" type="submit">
            Open in my email app <FiArrowUpRight />
          </button>

          <small>
            This opens your email app with the message filled in.
            It does not send from the site.
          </small>

        </form>

      </div>
    </section>
  )
}


// FOOTER SECTION
export function Footer() {

  return (
    <footer className="foot">

      <div>

        <p className="logo">
          {person.name}
        </p>

        <p className="muted">
          Building thoughtful web software from Kerala.
        </p>

      </div>


      <nav aria-label="Footer">

        {nav.map(n => (

          <a
            key={n}
            href={'#' + n.toLowerCase()}
            onClick={e => {
              e.preventDefault()
              goTo(n.toLowerCase())
            }}
          >
            {n}
          </a>

        ))}

      </nav>


      <div>

        <Socials />

        <p className="muted">
          © {new Date().getFullYear()} {person.name}
        </p>

      </div>

    </footer>
  )
}