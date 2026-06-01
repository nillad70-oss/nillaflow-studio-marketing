'use client'
import Image from 'next/image'

const tools = [
  { icon: '✍️', name: 'AI Content Studio', desc: 'Generate blogs, social posts, email sequences, and course content — in your voice, in minutes.', badge: 'Content' },
  { icon: '🎯', name: 'Webinar Funnel Builder', desc: 'End-to-end webinar automation: landing page copy, email sequences, follow-ups, and replay campaigns.', badge: 'Funnels' },
  { icon: '📦', name: 'Digital Product Launcher', desc: 'Create, price, and launch courses, templates, and coaching programs with AI-generated assets.', badge: 'Products' },
  { icon: '⚡', name: 'Automation Workflows', desc: 'Connect your tools. Automate lead nurturing, onboarding, and client delivery so you scale while you sleep.', badge: 'Automation' },
  { icon: '📊', name: 'Analytics & Optimization', desc: 'Track conversions, email opens, and revenue. AI suggests improvements based on your data.', badge: 'Analytics' },
  { icon: '🤖', name: 'AI Brand Voice', desc: 'Train your AI assistant on your brand tone, story, and audience — so every output sounds authentically you.', badge: 'Brand AI' },
]

const transformations = [
  { before: 'Drowning in admin tasks', after: 'Automated systems running 24/7', emoji: '⚡' },
  { before: 'Trading time for money', after: 'Scalable digital income', emoji: '💰' },
  { before: 'Creating content for hours', after: 'AI generates it in minutes', emoji: '✍️' },
  { before: 'No idea where to start', after: 'Clear systems and strategy', emoji: '🗺️' },
]

const marqueeItems = ['Digital Freedom','AI Leverage','Intelligent Income','Premium Transformation','Scalable Systems','Creator Economy','Legacy Building','Modern Entrepreneurship']
const navLinks = ['Solutions', 'About', 'Community', 'Login']

export default function Page() {
  return (
    <main style={{ fontFamily:'system-ui,sans-serif', background:'#FDFAF4' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@1,400;1,600&display=swap');
        .headline { font-family:'Playfair Display',Georgia,serif; }
        .accent-font { font-family:'Cormorant Garamond',Georgia,serif; }
        .tool-card { background:#FFFFFF; border-radius:20px; padding:32px; border:1px solid rgba(200,155,60,.18); transition:all .25s; cursor:default; box-shadow:0 2px 20px rgba(200,155,60,.06); }
        .tool-card:hover { border-color:#C89B3C; transform:translateY(-4px); box-shadow:0 12px 40px rgba(200,155,60,.12); }
        .nav-link { font-size:13px; color:#8A7A6A; text-decoration:none; font-weight:400; letter-spacing:.04em; }
        .nav-link:hover { color:#C89B3C; }
        .transform-card { background:#FFFFFF; border-radius:20px; padding:28px; border:1px solid rgba(200,155,60,.15); box-shadow:0 2px 16px rgba(200,155,60,.06); }
      `}</style>

      {/* NAV */}
      <nav style={{ background:'rgba(253,250,244,.96)', borderBottom:'1px solid rgba(200,155,60,.15)', padding:'0 5%', height:'68px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:50, backdropFilter:'blur(12px)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
          <div style={{ width:'36px', height:'36px', background:'linear-gradient(135deg,#C89B3C,#E8C26A)', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px', fontWeight:700, color:'#fff', fontFamily:'Playfair Display,serif' }}>N</div>
          <div style={{ fontFamily:'Playfair Display,serif', fontSize:'17px', fontWeight:700, color:'#1C1410', letterSpacing:'.02em' }}>NillaFlow <span style={{ color:'#C89B3C' }}>Studio™</span></div>
        </div>
        <div style={{ display:'flex', gap:'32px' }}>
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
        </div>
        <a href="https://nillaflowstudio.app" target="_blank" rel="noopener noreferrer" style={{ background:'linear-gradient(135deg,#C89B3C,#E8C26A)', color:'#fff', padding:'10px 24px', borderRadius:'8px', fontSize:'13px', fontWeight:600, textDecoration:'none', letterSpacing:'.04em', boxShadow:'0 4px 16px rgba(200,155,60,.3)' }}>
          Start Free →
        </a>
      </nav>

      {/* HERO */}
      <section style={{ background:'linear-gradient(160deg,#FDFAF4 0%,#F5EFE0 60%,#EDE0C4 100%)', minHeight:'90vh', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr 1.2fr))', alignItems:'stretch', overflow:'hidden' }}>
        {/* LEFT */}
        <div style={{ padding:'80px 4% 80px 5%', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(122,158,138,.12)', border:'1px solid rgba(122,158,138,.3)', borderRadius:'20px', padding:'6px 16px', fontSize:'11px', fontWeight:600, color:'#4A7A5A', textTransform:'uppercase', letterSpacing:'.12em', marginBottom:'32px', width:'fit-content' }}>
            <span style={{ width:'6px', height:'6px', background:'#7A9E8A', borderRadius:'50%', display:'inline-block' }} />
            AI-Powered Digital Income Platform
          </div>
          <h1 className="headline" style={{ fontSize:'clamp(38px,5.5vw,68px)', fontWeight:700, lineHeight:1.0, color:'#1C1410', marginBottom:'8px' }}>
            Build Your
          </h1>
          <h1 className="headline" style={{ fontSize:'clamp(38px,5.5vw,68px)', fontWeight:700, fontStyle:'italic', lineHeight:1.0, color:'#C89B3C', marginBottom:'8px' }}>
            Digital Income
          </h1>
          <h1 className="headline" style={{ fontSize:'clamp(38px,5.5vw,68px)', fontWeight:700, lineHeight:1.0, color:'#1C1410', marginBottom:'32px' }}>
            With AI.
          </h1>
          <p className="accent-font" style={{ fontSize:'22px', color:'#8A7A6A', fontStyle:'italic', lineHeight:1.5, marginBottom:'24px', fontWeight:400 }}>
            "Your future should feel expensive, not exhausting."
          </p>
          <p style={{ fontSize:'17px', color:'#4A3828', lineHeight:1.75, marginBottom:'40px', maxWidth:'460px', fontWeight:300 }}>
            AI-powered systems for nurses, coaches, and professionals ready to transition from burnout into freedom, creativity, and scalable digital income.
          </p>
          <div style={{ display:'flex', gap:'14px', flexWrap:'wrap', marginBottom:'40px' }}>
            <a href="https://nillaflowstudio.app" target="_blank" rel="noopener noreferrer" style={{ background:'linear-gradient(135deg,#C89B3C,#E8C26A)', color:'#fff', padding:'16px 36px', borderRadius:'10px', fontSize:'15px', fontWeight:600, textDecoration:'none', display:'inline-block', letterSpacing:'.03em', boxShadow:'0 6px 24px rgba(200,155,60,.3)' }}>
              Start Building Free
            </a>
            <a href="#solutions" style={{ background:'#fff', color:'#1C1410', border:'1.5px solid rgba(200,155,60,.4)', padding:'16px 36px', borderRadius:'10px', fontSize:'15px', fontWeight:500, textDecoration:'none', display:'inline-block' }}>
              See How It Works
            </a>
          </div>
          <div style={{ display:'flex', gap:'32px', flexWrap:'wrap', paddingTop:'32px', borderTop:'1px solid rgba(200,155,60,.2)' }}>
            {[['27+','Years Clinical Experience'],['6','AI-Powered Tools'],['∞','Income Potential']].map(([n,d]) => (
              <div key={n}>
                <div className="headline" style={{ fontSize:'30px', fontWeight:700, color:'#C89B3C', lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:'12px', color:'#8A7A6A', marginTop:'4px', fontWeight:400, letterSpacing:'.04em' }}>{d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PHOTO */}
        <div style={{ position:'relative', minHeight:'600px', overflow:'hidden' }}>
          <Image
            src="/images/hero.jpg"
            alt="Leonilla Addeh — NillaFlow Studio founder, digital income architect"
            fill
            style={{ objectFit:'cover', objectPosition:'center top' }}
            priority
          />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, #F5EFE0 0%, transparent 25%)' }} />
          <div style={{ position:'absolute', bottom:'40px', right:'40px', background:'rgba(253,250,244,.92)', backdropFilter:'blur(12px)', border:'1px solid rgba(200,155,60,.25)', borderRadius:'16px', padding:'18px 22px', boxShadow:'0 8px 32px rgba(200,155,60,.15)' }}>
            <div style={{ fontSize:'11px', fontWeight:600, color:'#8A7A6A', textTransform:'uppercase', letterSpacing:'.1em', marginBottom:'6px' }}>From burnout to</div>
            <div className="headline" style={{ fontSize:'22px', fontWeight:700, color:'#C89B3C', lineHeight:1 }}>Digital Freedom</div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background:'linear-gradient(135deg,#C89B3C,#E8C26A)', padding:'14px 0', overflow:'hidden' }}>
        <div className="marquee-track" style={{ display:'flex', whiteSpace:'nowrap' }}>
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} style={{ fontSize:'12px', fontWeight:600, color:'#fff', letterSpacing:'.1em', textTransform:'uppercase', padding:'0 32px', opacity:.9 }}>
              {t} <span style={{ color:'rgba(255,255,255,.4)' }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* TRANSFORMATION */}
      <section style={{ padding:'96px 5%', background:'#FFFFFF' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:'64px' }}>
            <p style={{ fontSize:'11px', fontWeight:600, color:'#7A9E8A', textTransform:'uppercase', letterSpacing:'.2em', marginBottom:'12px' }}>The Transformation</p>
            <h2 className="headline" style={{ fontSize:'clamp(28px,4vw,48px)', fontWeight:700, color:'#1C1410', marginBottom:'16px' }}>
              Escape survival mode.<br /><span style={{ color:'#C89B3C', fontStyle:'italic' }}>Build digital freedom intelligently.</span>
            </h2>
            <p style={{ fontSize:'17px', color:'#4A3828', maxWidth:'520px', margin:'0 auto', lineHeight:1.7, fontWeight:300 }}>
              You don't need more hustle. You need smarter systems.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'20px' }}>
            {transformations.map(t => (
              <div key={t.before} className="transform-card">
                <div style={{ fontSize:'32px', marginBottom:'16px' }}>{t.emoji}</div>
                <div style={{ fontSize:'13px', color:'#C4845A', textDecoration:'line-through', marginBottom:'8px', fontWeight:400 }}>{t.before}</div>
                <div style={{ fontSize:'16px', color:'#1C1410', fontWeight:600, fontFamily:'Playfair Display,serif' }}>{t.after}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="solutions" style={{ padding:'96px 5%', background:'#FDFAF4' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
          <p style={{ fontSize:'11px', fontWeight:600, color:'#7A9E8A', textTransform:'uppercase', letterSpacing:'.2em', marginBottom:'12px' }}>The Platform</p>
          <h2 className="headline" style={{ fontSize:'clamp(28px,4vw,48px)', fontWeight:700, color:'#1C1410', marginBottom:'12px' }}>
            Six tools. One ecosystem.<br /><span style={{ color:'#C89B3C', fontStyle:'italic' }}>Infinite leverage.</span>
          </h2>
          <p style={{ fontSize:'16px', color:'#4A3828', maxWidth:'520px', marginBottom:'56px', lineHeight:1.7, fontWeight:300 }}>
            Built for the professional who knows her expertise is worth more than a single salary.
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'20px' }}>
            {tools.map(t => (
              <div key={t.name} className="tool-card">
                <div style={{ fontSize:'28px', marginBottom:'16px' }}>{t.icon}</div>
                <h3 className="headline" style={{ fontSize:'20px', fontWeight:700, color:'#1C1410', marginBottom:'10px' }}>{t.name}</h3>
                <p style={{ fontSize:'14px', color:'#4A3828', lineHeight:1.7, marginBottom:'16px', fontWeight:300 }}>{t.desc}</p>
                <span style={{ fontSize:'11px', fontWeight:600, color:'#C89B3C', background:'rgba(200,155,60,.1)', padding:'5px 12px', borderRadius:'20px', letterSpacing:'.06em', textTransform:'uppercase' }}>{t.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding:'96px 5%', background:'linear-gradient(160deg,#F5EFE0,#EDE0C4)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(1fr 1.2fr))', gap:'72px', alignItems:'center', maxWidth:'1100px', margin:'0 auto' }}>
          <div style={{ position:'relative' }}>
            <div style={{ borderRadius:'24px', overflow:'hidden', aspectRatio:'4/5', position:'relative', background:'#EDE0C4', boxShadow:'0 20px 60px rgba(200,155,60,.2)' }}>
              <Image src="/images/founder.jpg" alt="Leonilla Addeh — NillaFlow founder" fill style={{ objectFit:'cover', objectPosition:'center 10%' }} />
            </div>
            <div style={{ position:'absolute', top:'24px', right:'-16px', background:'#fff', border:'1px solid rgba(200,155,60,.25)', borderRadius:'12px', padding:'12px 18px', fontSize:'13px', fontWeight:500, color:'#1C1410', boxShadow:'0 4px 20px rgba(200,155,60,.12)' }}>
              RN, MSN-Ed <span style={{ color:'#C89B3C' }}>· AI Architect</span>
            </div>
            <div style={{ position:'absolute', bottom:'-16px', left:'-16px', background:'linear-gradient(135deg,#C89B3C,#E8C26A)', color:'#fff', borderRadius:'14px', padding:'16px 22px', boxShadow:'0 8px 32px rgba(200,155,60,.3)' }}>
              <div style={{ fontSize:'11px', fontWeight:600, opacity:.8, marginBottom:'4px', letterSpacing:'.06em', textTransform:'uppercase' }}>Experience</div>
              <div className="headline" style={{ fontSize:'26px', fontWeight:700, lineHeight:1 }}>27 Years</div>
            </div>
          </div>
          <div>
            <p style={{ fontSize:'11px', fontWeight:600, color:'#7A9E8A', textTransform:'uppercase', letterSpacing:'.2em', marginBottom:'12px' }}>The Founder</p>
            <h2 className="headline" style={{ fontSize:'clamp(28px,3.5vw,44px)', fontWeight:700, color:'#1C1410', marginBottom:'24px', lineHeight:1.15 }}>
              Leonilla Addeh<br />
              <span style={{ color:'#C89B3C', fontStyle:'italic' }}>Nurse. Builder. Digital Architect.</span>
            </h2>
            <p className="accent-font" style={{ fontSize:'21px', color:'#8A7A6A', fontStyle:'italic', lineHeight:1.6, marginBottom:'20px' }}>
              "I spent 27 years as a nurse. I built the income systems I wished had existed."
            </p>
            <p style={{ fontSize:'16px', color:'#4A3828', lineHeight:1.8, marginBottom:'16px', fontWeight:300 }}>
              NillaFlow Studio is the platform I created to help nurses and professionals stop trading time for money and start building scalable digital leverage — with AI as their engine.
            </p>
            <p style={{ fontSize:'16px', color:'#4A3828', lineHeight:1.8, marginBottom:'36px', fontWeight:300 }}>
              Faith-aligned. Purpose-driven. Built for legacy.
            </p>
            <a href="https://nillaflowstudio.app" target="_blank" rel="noopener noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:'10px', background:'linear-gradient(135deg,#C89B3C,#E8C26A)', color:'#fff', padding:'14px 32px', borderRadius:'10px', fontSize:'14px', fontWeight:600, textDecoration:'none', letterSpacing:'.03em', boxShadow:'0 6px 24px rgba(200,155,60,.25)' }}>
              Start building today →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'#1C1410', padding:'96px 5%', textAlign:'center' }}>
        <p style={{ fontSize:'11px', fontWeight:600, color:'#7A9E8A', textTransform:'uppercase', letterSpacing:'.2em', marginBottom:'16px' }}>Your Next Chapter</p>
        <h2 className="headline" style={{ fontSize:'clamp(32px,5vw,60px)', fontWeight:700, color:'#F5EFE0', marginBottom:'20px', lineHeight:1.1 }}>
          Build once.<br /><span style={{ color:'#C89B3C', fontStyle:'italic' }}>Scale forever.</span>
        </h2>
        <p className="accent-font" style={{ fontSize:'22px', color:'#D9C6B0', fontStyle:'italic', maxWidth:'520px', margin:'0 auto 48px', lineHeight:1.7 }}>
          "The digital income system that works while you sleep."
        </p>
        <a href="https://nillaflowstudio.app" target="_blank" rel="noopener noreferrer" style={{ background:'linear-gradient(135deg,#C89B3C,#E8C26A)', color:'#fff', padding:'18px 52px', borderRadius:'10px', fontSize:'16px', fontWeight:600, textDecoration:'none', display:'inline-block', letterSpacing:'.04em', boxShadow:'0 8px 32px rgba(200,155,60,.35)' }}>
          Start Building Free →
        </a>
        <p style={{ fontSize:'13px', color:'rgba(245,239,224,.4)', marginTop:'20px', fontWeight:300 }}>No credit card required · Faith-aligned · Built for nurses & professionals</p>
      </section>

      <footer style={{ background:'#150F0A', padding:'36px 5%', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'16px', borderTop:'1px solid rgba(200,155,60,.12)' }}>
        <div className="headline" style={{ fontSize:'16px', fontWeight:700, color:'#F5EFE0' }}>NillaFlow Studio™</div>
        <div style={{ fontSize:'12px', color:'rgba(245,239,224,.25)', letterSpacing:'.04em' }}>A Limitless Intelligence Systems™ Platform · © 2026</div>
      </footer>
    </main>
  )
}
