import SectionReveal from './SectionReveal.jsx'
import { githubUsername } from '../data/portfolioData.js'

export default function GithubStats() {
  return (
    <section className="section">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:github&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">GitHub activity</h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          <div className="card overflow-hidden">
            <img
              loading="lazy"
              className="w-full rounded-lg"
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=dark&hide_border=true&bg_color=0F151B&title_color=49E8D2&icon_color=49E8D2&text_color=8B96A3`}
              alt="GitHub stats"
            />
          </div>
          <div className="card overflow-hidden">
            <img
              loading="lazy"
              className="w-full rounded-lg"
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=dark&hide_border=true&bg_color=0F151B&title_color=49E8D2&text_color=8B96A3`}
              alt="Top languages"
            />
          </div>
        </div>

        <div className="card overflow-hidden">
          <img
            loading="lazy"
            className="w-full rounded-lg"
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=dark&hide_border=true&background=0F151B&ring=49E8D2&fire=F5A524&currStreakLabel=49E8D2`}
            alt="GitHub streak"
          />
        </div>
      </div>
    </section>
  )
}
