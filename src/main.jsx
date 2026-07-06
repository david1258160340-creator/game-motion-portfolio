import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  Code2,
  Film,
  Gamepad2,
  Mail,
  MapPin,
  MessageCircle,
  MousePointer2,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react'
import './styles.css'

const profile = {
  name: '你的名字',
  title: '游戏开发者 / AE 动效制作者 / MG 动画创作者',
  intro:
    '我专注于游戏玩法原型、实时视觉系统、AE 动效包装和 MG 动画叙事，将交互体验、镜头节奏和视觉表达整合到同一条创作流程中。',
  location: '上海 / 可远程合作',
  email: 'hello@yourmail.com',
  wechat: 'your-wechat-id',
}

const stats = [
  { value: '36+', label: '可玩原型' },
  { value: '18', label: '动效包装项目' },
  { value: '7 年', label: '创作与制作经验' },
  { value: '4K', label: '实时视觉 / 视频输出' },
]

const projectGroups = [
  {
    id: 'game',
    label: '游戏开发',
    projects: [
      {
        title: '霓虹裂隙竞技场',
        type: '玩法原型',
        desc: '一个快节奏战斗原型，重点打磨打击反馈、关卡节奏和技能组合。',
        image:
          'linear-gradient(135deg, rgba(40,245,255,.24), rgba(14,18,28,.48)), radial-gradient(circle at 68% 35%, rgba(174,255,75,.7), transparent 22%), linear-gradient(140deg, #111827, #07090f)',
      },
      {
        title: '信号奔跑者',
        type: '关卡 / 交互',
        desc: '围绕信号链路构建的解谜跑酷概念，包含交互装置和动态障碍。',
        image:
          'linear-gradient(135deg, rgba(255,80,150,.2), rgba(13,17,26,.56)), radial-gradient(circle at 28% 34%, rgba(56,189,248,.8), transparent 20%), linear-gradient(140deg, #101522, #05060a)',
      },
    ],
  },
  {
    id: 'ae',
    label: 'AE 动效',
    projects: [
      {
        title: '界面冲击动效包',
        type: 'AE / HUD 动效',
        desc: '面向游戏化界面的 HUD 转场、故障扫描、能量反馈和冲击动效。',
        image:
          'linear-gradient(135deg, rgba(183,255,0,.22), rgba(7,10,15,.6)), repeating-linear-gradient(90deg, rgba(255,255,255,.1) 0 1px, transparent 1px 36px), linear-gradient(145deg, #0c1117, #05070a)',
      },
      {
        title: '预告片节奏包装',
        type: '宣传片动效',
        desc: '用于游戏预告片和发布视频的标题节奏、镜头冲击与片尾品牌演绎。',
        image:
          'linear-gradient(135deg, rgba(118,92,255,.26), rgba(4,8,12,.56)), radial-gradient(circle at 72% 44%, rgba(255,255,255,.54), transparent 18%), linear-gradient(145deg, #0d111a, #050507)',
      },
    ],
  },
  {
    id: 'mg',
    label: 'MG 动画',
    projects: [
      {
        title: '系统说明动画',
        type: 'MG 动画',
        desc: '用克制的动态图形语言，把复杂系统拆解成清晰、可读的视觉叙事。',
        image:
          'linear-gradient(135deg, rgba(18,214,159,.2), rgba(9,11,17,.6)), radial-gradient(circle at 52% 35%, rgba(255,214,102,.76), transparent 18%), linear-gradient(145deg, #0e1514, #050606)',
      },
      {
        title: '品牌动态图形网格',
        type: '视觉系统',
        desc: '可复用的动态图形模板体系，统一文字、图标、转场和内容发布语言。',
        image:
          'linear-gradient(135deg, rgba(242,95,76,.22), rgba(8,10,14,.6)), repeating-linear-gradient(135deg, rgba(255,255,255,.08) 0 1px, transparent 1px 24px), linear-gradient(145deg, #101015, #050506)',
      },
    ],
  },
]

const strengths = [
  {
    icon: Gamepad2,
    title: '可玩优先',
    text: '从核心循环出发，快速验证手感、节奏和玩家反馈。',
  },
  {
    icon: Film,
    title: '系统化动效',
    text: '将 UI、转场、镜头节奏和品牌包装整理成统一的视觉语言。',
  },
  {
    icon: Code2,
    title: '技术美术意识',
    text: '理解引擎实现、性能限制和视觉冲击之间的平衡。',
  },
  {
    icon: Sparkles,
    title: '叙事清晰度',
    text: '用 MG 动画把复杂概念讲清楚，让信息更有结构、节奏和记忆点。',
  },
]

function App() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Strengths />
      <Contact />
    </main>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <video className="heroVideo" autoPlay muted loop playsInline poster="/assets/hero-poster.svg">
        <source src="/assets/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="heroFallback" />
      <nav className="nav">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span />
          作品集
        </a>
        <div className="navLinks">
          <a href="#experience">个人经历</a>
          <a href="#projects">精选项目</a>
          <a href="#strengths">个人优势</a>
        </div>
        <a className="contactButton" href="#contact">
          <Mail size={18} />
          联系我
        </a>
      </nav>

      <div className="heroInner">
        <div className="eyebrow">
          <Zap size={15} />
          实时交互与动态图形作品集
        </div>
        <h1>
          构建有手感的游戏系统，
          <br />
          有节奏的动效与清晰的视觉叙事。
        </h1>
        <p>
          我是游戏开发者、AE 动效制作者、MG 动画创作者。这里会持续整理我的玩法原型、宣传片包装、视觉系统和交互作品。
        </p>
        <div className="heroActions">
          <a href="#projects" className="primaryAction">
            <Play size={18} />
            查看作品
          </a>
          <a href="#experience" className="ghostAction">
            <MousePointer2 size={18} />
            了解我
          </a>
        </div>
      </div>
      <div className="scrollHint">向下滚动</div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section profileSection" id="experience">
      <div className="sectionHead">
        <span>01 / 个人经历</span>
        <h2>一个横跨玩法、动效与视觉叙事的创作者。</h2>
      </div>

      <div className="profileGrid">
        <div className="portraitPanel">
          <div className="portrait">
            <div className="portraitCore">YN</div>
          </div>
          <div className="statusLine">
            <span />
            开放精选项目合作
          </div>
        </div>
        <div className="bioPanel">
          <p>{profile.intro}</p>
          <div className="identityTags">
            <span>游戏开发者</span>
            <span>AE 动效制作者</span>
            <span>MG 动画创作者</span>
          </div>
          <div className="contactRows">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </a>
            <span>
              <MessageCircle size={18} />
              {profile.wechat}
            </span>
            <span>
              <MapPin size={18} />
              {profile.location}
            </span>
          </div>
        </div>
        <div className="statsGrid">
          {stats.map((item) => (
            <div className="statCard" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="sectionHead wide">
        <span>02 / 精选项目</span>
        <h2>按不同创作身份分组，让作品集更清晰地展示能力结构。</h2>
      </div>

      <div className="projectGroups">
        {projectGroups.map((group) => (
          <div className="projectGroup" key={group.id}>
            <div className="groupLabel">{group.label}</div>
            <div className="projectCards">
              {group.projects.map((project) => (
                <article className="projectCard" key={project.title}>
                  <div className="projectImage" style={{ background: project.image }}>
                    <span>{project.type}</span>
                  </div>
                  <div className="projectInfo">
                    <div>
                      <p>{project.type}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <ArrowUpRight size={22} />
                  </div>
                  <p className="projectDesc">{project.desc}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="section" id="strengths">
      <div className="sectionHead">
        <span>03 / 个人优势</span>
        <h2>把创意判断、动效制作和技术实现放在同一条制作线上。</h2>
      </div>
      <div className="strengthGrid">
        {strengths.map((item) => {
          const Icon = item.icon
          return (
            <article className="strengthCard" key={item.title}>
              <div className="iconBox">
                <Icon size={24} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contactSection" id="contact">
      <div className="contactInner">
        <span>04 / 联系方式</span>
        <h2>一起做一些可玩、有节奏、并且让人记得住的作品。</h2>
        <p>
          你可以把项目方向、参考网站、真实作品素材或合作需求发给我。这个基础版本会继续迭代成完整的个人作品集。
        </p>
        <div className="contactActions">
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {profile.email}
          </a>
          <span>
            <MessageCircle size={18} />
            {profile.wechat}
          </span>
        </div>
      </div>
    </section>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
