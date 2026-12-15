import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Mail,
  Plus,
  Copy,
  Check,
  Globe,
  Server,
  Activity,
  ShieldCheck,
  KeyRound,
} from 'lucide-react'
import {
  siGithub,
  siDocker,
  siKubernetes,
  siLinux,
  siGitlab,
  siPython,
  siOpenstack,
} from 'simple-icons'
import {
  name,
  cv,
  github,
  linkedin,
  email,
  projects,
  skills,
  certificates,
  awards,
} from './data/profile'
import Stack from './components/Stack'
import StarTrail from './components/StarTrail'

const icons = [Server, Activity, ShieldCheck, KeyRound]
const sections = ['home', 'projects', 'skills', 'about', 'contact']
const brands = [
  siLinux,
  siDocker,
  siKubernetes,
  siOpenstack,
  siGitlab,
  siPython,
]

const visibleProjects = projects.filter((project) => !project.hidden)
const categories = [...new Set(visibleProjects.map((project) => project.type))]
function projectCategory(type, vi) {
  return vi && type === 'Student Research' ? 'Nghiên cứu khoa học sinh viên' : type
}

function App() {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem('locale') === 'vi' ? 'vi' : 'en',
  )
  const [menu, setMenu] = useState(false)
  const [current, setCurrent] = useState('home')
  const [filter, setFilter] = useState('all')
  const [copied, setCopied] = useState(false)
  const vi = language === 'vi'
  const labels = vi
    ? ['Trang chủ', 'Dự án', 'Kỹ năng', 'Giới thiệu', 'Liên hệ']
    : ['Home', 'Projects', 'Skills', 'About', 'Contact']
  const intro = vi
    ? 'Tôi là sinh viên An toàn thông tin tại PTIT, Hà Nội. Tôi theo đuổi DevOps vì muốn tìm hiểu cách tự động hóa việc triển khai và giữ cho hệ thống vận hành ổn định.'
    : 'I study Information Security at PTIT in Hanoi. I’m pursuing DevOps to learn how to automate deployments and keep systems running reliably.'

  useEffect(() => {
    localStorage.setItem('locale', language)
    document.documentElement.lang = language
    document.querySelector('meta[name=description]').content = intro
  }, [language, intro])
  useEffect(() => {
    function update() {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 3
      setCurrent(
        bottom
          ? 'contact'
          : sections
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top < 140,
              )
              .pop() || 'home',
      )
    }
    const escape = (e) => {
      if (e.key === 'Escape') setMenu(false)
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Email', email)
    }
  }

  return (
    <>
      <StarTrail />
      <header>
        <div className="wrap bar">
          <a className="logo" href="#home" onClick={() => setMenu(false)}>
            <img src="/logo.svg" width="40" height="40" alt="" />
            lucastran05
          </a>
          <nav className={menu ? 'shown' : ''}>
            {sections.map((id, i) => (
              <a
                key={id}
                aria-current={id === current ? 'location' : undefined}
                href={'#' + id}
                onClick={() => setMenu(false)}
              >
                {labels[i]}
              </a>
            ))}
          </nav>
          <button
            className="lang"
            aria-label={vi ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
            onClick={() => setLanguage(vi ? 'en' : 'vi')}
          >
            <Globe />
            {vi ? 'EN' : 'VI'}
          </button>
          <a className="cv" href={cv} target="_blank" rel="noreferrer">
            {vi ? 'Xem CV' : 'View CV'} <ArrowUpRight />
          </a>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <div className="status">
                <i />
                {vi ? 'Đang tìm vị trí thực tập' : 'Open to internships'}
              </div>
              <h1>
                Trần Quốc
                <br />
                Cường<span>.</span>
              </h1>
              <h2>
                DevOps Intern<b>_</b>
              </h2>
              <p>{intro}</p>
              <div className="actions">
                <a className="primary" href="#projects">
                  {vi ? 'Xem dự án' : 'Explore projects'}
                  <ArrowDown />
                </a>
                <a href={github} aria-label="GitHub">
                  <svg viewBox="0 0 24 24">
                    <path fill="currentColor" d={siGithub.path} />
                  </svg>
                </a>
                <a href={linkedin} className="in" aria-label="LinkedIn">
                  in
                </a>
                <a href={'mailto:' + email} aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>
            <Stack vi={vi} />
          </div>
        </section>
        <div className="band">
          <div className="wrap brands">
            {brands.map((icon) => (
              <a key={icon.title} href="#skills">
                <svg viewBox="0 0 24 24">
                  <path d={icon.path} fill="currentColor" />
                </svg>
                {icon.title}
              </a>
            ))}
          </div>
        </div>
        <section id="projects" className="wrap block">
          <div className="heading">
            <h2>
              {vi
                ? 'Dự án nổi bật'
                : visibleProjects.length === 1
                  ? 'Featured project'
                  : 'Selected projects'}
              <span>.</span>
            </h2>
            {categories.length > 1 && (
              <div className="filters">
                {['all', ...categories].map((type) => (
                  <button
                    key={type}
                    aria-pressed={filter === type}
                    onClick={() => setFilter(type)}
                  >
                    {type === 'all' ? (vi ? 'Tất cả' : 'All') : projectCategory(type, vi)}
                  </button>
                ))}
              </div>
            )}
          </div>
          {projects.map((project, i) => {
            if (project.hidden) return null
            if (filter !== 'all' && filter !== project.type) return null
            const Icon = icons[i] ?? Server
            const [summary, ...details] = project[language]
            return (
              <details key={project.title} name="project">
                <summary>
                  <Icon />
                  <div>
                    <small>
                      {projectCategory(project.type, vi)} / {project.date}
                    </small>
                    <h3>{vi && project.titleVi ? project.titleVi : project.title}</h3>
                    <p>{summary}</p>
                  </div>
                  <Plus />
                </summary>
                <div className="detail">
                  <ul>
                    {details.map((line) => (
                      <li key={line}><p>{line}</p></li>
                    ))}
                  </ul>
                  <div className="tags">
                    {project.tech.split(', ').map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer">
                      {i === 1
                        ? 'GitHub'
                        : vi
                          ? 'Đọc bài viết'
                          : 'Read analysis'}{' '}
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </details>
            )
          })}
        </section>
        <section id="skills" className="wrap block split">
          <h2>
            {vi ? 'Kỹ năng' : 'Technical skills'}
            <span>.</span>
          </h2>
          <div>
            {skills.map(([title, items]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="wrap block split">
          <div>
            <h2>
              {vi ? 'Giới thiệu' : 'About me'}
              <span>.</span>
            </h2>
            <img
              loading="lazy"
              width="112"
              height="112"
              src="/avatar.png"
              alt={name}
            />
            <h3>{name}</h3>
            <p>{vi ? 'Hà Nội, Việt Nam' : 'Hanoi, Vietnam'}</p>
          </div>
          <div>
            <article id="education">
              <small>{vi ? 'Học vấn' : 'Education'} / 2023–2028</small>
              <h3>
                {vi
                  ? 'Học viện Công nghệ Bưu chính Viễn thông'
                  : 'Posts and Telecommunications Institute of Technology'}
              </h3>
              <p>
                {vi ? 'An toàn thông tin' : 'Information Security'} · GPA
                3.37/4.0
                <br />
                {vi
                  ? 'Học bổng khuyến khích học tập'
                  : 'Academic Encouragement Scholarship'}
              </p>
            </article>
            <article id="certifications">
              <small>{vi ? 'Chứng chỉ' : 'Certifications'}</small>
              {certificates.map(([issuer, title, url]) => (
                <p key={title}>
                  {url ? (
                    <a href={url}>
                      {title} <ArrowUpRight />
                    </a>
                  ) : (
                    title
                  )}
                  <br />
                  {issuer}
                </p>
              ))}
            </article>
            <article id="achievements">
              <small>{vi ? 'Thành tích' : 'Awards'}</small>
              {awards.map(([title, year, en, vn]) => (
                <p key={title}>
                  {title} {year} · {vi ? vn : en}
                </p>
              ))}
            </article>
          </div>
        </section>
        <section className="wrap block" id="contact">
          <h2>
            {vi ? 'Liên hệ' : 'Get in touch'}
            <span>.</span>
          </h2>
          <div className="mail">
            <a href={'mailto:' + email}>{email}</a>
            <button
              onClick={copy}
              aria-label={vi ? 'Sao chép email' : 'Copy email'}
            >
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <a href="tel:+84389433762">+84 389 433 762</a>
        </section>
      </main>
      <footer className="wrap">
        <a href={github}>
          GitHub <ArrowUpRight />
        </a>
        <a href={linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
        <a href="#home">
          {vi ? 'Đầu trang' : 'Back to top'} <ArrowUp />
        </a>
      </footer>
    </>
  )
}

export default App
