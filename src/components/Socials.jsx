import { FaLinkedin, FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa6'
import { SiLeetcode, SiGmail } from 'react-icons/si'
import { socials } from '../data/content'
// Official brand colours (GitHub is white so it stays visible on the dark scenes).
const icons = { linkedin:[FaLinkedin,'#0A66C2'], github:[FaGithub,'#FFFFFF'], leetcode:[SiLeetcode,'#FFA116'], youtube:[FaYoutube,'#FF0000'], instagram:[FaInstagram,'#E4405F'], email:[SiGmail,'#EA4335'] }
export default function Socials() {
  return (<ul className="socials">{socials.filter(s => s.url).map(s => { const [I, c] = icons[s.key]; const ext = !s.url.startsWith('mailto')
    return <li key={s.key}><a href={s.url} aria-label={s.label} title={s.label} style={{ '--c': c }} {...(ext ? { target:'_blank', rel:'noopener noreferrer' } : {})}><I color={c} /></a></li> })}</ul>)
}
