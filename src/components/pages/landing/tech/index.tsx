'use client'
import { motion, useAnimation, useInView } from 'framer-motion'
import { useRef } from 'react'
import './styles.sass'

const techGroups = [
  {
    category: 'Frontend',
    techs: [
      { name: 'HTML5', icon: '/assets/html.svg', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { name: 'CSS3', icon: '/assets/css.svg', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { name: 'Sass', icon: '/assets/sass.svg', url: 'https://sass-lang.com/' },
      { name: 'Tailwind CSS', icon: '/assets/tailwind.svg', url: 'https://tailwindcss.com/' },
      { name: 'TypeScript', icon: '/assets/typescript.svg', url: 'https://www.typescriptlang.org/' },
      { name: 'React', icon: '/assets/react.svg', url: 'https://reactjs.org/' },
      { name: 'Next.js', icon: '/assets/nextjs.svg', url: 'https://nextjs.org/' },
      { name: 'Framer Motion', icon: '/assets/framer-motion.svg', url: 'https://www.framer.com/motion/' },
    ]
  },
  {
    category: 'Backend',
    techs: [
      { name: 'Node.js', icon: '/assets/nodejs.svg', url: 'https://nodejs.org/' },
      { name: 'Express', icon: '/assets/express.svg', url: 'https://expressjs.com/' },
      { name: 'GraphQL', icon: '/assets/graphql.svg', url: 'https://graphql.org/' },
      { name: 'BetterAuth', icon: '/assets/betterauth.svg', url: 'https://www.better-auth.com/' },
      { name: 'Drizzle ORM', icon: '/assets/drizzle.svg', url: 'https://orm.drizzle.team/' },
      { name: 'PostgreSQL', icon: '/assets/postgresql.svg', url: 'https://www.postgresql.org/' },
    ]
  },
  {
    category: 'DevOps & Infrastructure',
    techs: [
      { name: 'Docker', icon: '/assets/docker.svg', url: 'https://www.docker.com/' },
      { name: 'GitHub Actions', icon: '/assets/githubactions.svg', url: 'https://github.com/features/actions' },
      { name: 'Vercel', icon: '/assets/vercel.svg', url: 'https://vercel.com/' },
      { name: 'Cloudflare', icon: '/assets/cloudflare.svg', url: 'https://www.cloudflare.com/' },
      { name: 'AWS', icon: '/assets/aws.svg', url: 'https://aws.amazon.com/' },
      { name: 'Nginx', icon: '/assets/nginx.svg', url: 'https://nginx.org/' }
    ]
  },
  {
    category: 'Tools & Utilities',
    techs: [
      { name: 'GitHub', icon: '/assets/github.svg', url: 'https://github.com/' },
      { name: 'NPM', icon: '/assets/npm.svg', url: 'https://www.npmjs.com/' },
      { name: 'Postman', icon: '/assets/postman.svg', url: 'https://www.postman.com/' },
    ]
  }
]

export default function Tech() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const mainControls = useAnimation()
  if (isInView) mainControls.start('visible')

  return (
    <section id='tech' className='section-tech no-select' ref={ref}>
      <motion.div
        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
        initial='hidden'
        animate={mainControls}
        transition={{ duration: 0.5, delay: 0.1 }}
        className='section__header'
      >
        <span>My Tech Stack</span>
        <div className='section__header-decoration' />
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
        }}
        initial='hidden'
        animate={mainControls}
        className='section-tech__group'
      >
        {techGroups.map(({ category, techs }) => (
          <div key={category} className='section-tech__subgroup'>
            <h3 className='section-tech__group-title'><span>{category}</span></h3>
            <div className='section-tech__icons no-select'>
              {techs.map((tech, index) => (
                <motion.a
                  key={tech.name + index}
                  href={tech.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1 }}
                  whileHover={{ y: -5 }}
                  className='section-tech__icons-item'
                >
                  <div className='tech-icon-wrapper'>
                    <img src={tech.icon} alt={tech.name} draggable={false} className='tech-icon' />
                  </div>
                  <span className='tech-name'>{tech.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}