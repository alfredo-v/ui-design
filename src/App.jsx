import { useState } from 'react'

const themes = {
  Studio: { primary: '#586f59', background: '#f3f2ee', surface: '#ffffff', text: '#272a25', style: 'Clean', radius: 14 },
  Coastal: { primary: '#287d82', background: '#edf5f3', surface: '#ffffff', text: '#193438', style: 'Soft', radius: 20 },
  'After hours': { primary: '#ba91ff', background: '#191820', surface: '#25232d', text: '#f5f1fa', style: 'Bold', radius: 12 },
}

function App() {
  const [theme, setTheme] = useState({ ...themes.Studio })
  const [selected, setSelected] = useState('Studio')
  const [copied, setCopied] = useState(false)
  const update = (key, value) => {
    setTheme((current) => ({ ...current, [key]: value }))
    setSelected('Custom')
  }
  const choose = (name) => {
    setTheme({ ...themes[name] })
    setSelected(name)
  }
  const css = `:root {\n  --color-primary: ${theme.primary};\n  --color-background: ${theme.background};\n  --color-surface: ${theme.surface};\n  --color-text: ${theme.text};\n  --radius-card: ${theme.radius}px;\n}`
  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text)
        return true
      } catch {
        // Fall back for browsers or origins that block the Clipboard API.
      }
    }

    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    try {
      textarea.focus()
      textarea.select()
      textarea.setSelectionRange(0, textarea.value.length)
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      document.body.removeChild(textarea)
    }
  }
  const copyCss = async () => {
    const success = await copyText(css)
    if (success) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } else {
      setCopied(false)
      window.alert('Could not copy CSS. Please select and copy it manually.')
    }
  }
  const previewStyle = {
    '--primary': theme.primary,
    '--canvas': theme.background,
    '--surface': theme.surface,
    '--ink': theme.text,
    '--radius': `${theme.radius}px`,
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Forma home"><span className="mark">f</span> forma<span className="period">.</span></a>
        <div className="project-name"><span className="pulse" /> THEME PLAYGROUND <i>/</i> UNTITLED PROJECT</div>
        <button className="copy-button" type="button" onClick={copyCss}>{copied ? 'Copied ✓' : 'Copy CSS'} <span>↗</span></button>
      </header>

      <main className="layout">
        <section className="preview-area" aria-label="Live theme preview">
          <div className="hero-row">
            <div><p className="eyebrow">YOUR CANVAS <span>01 — 01</span></p><h1>Find your<br /><em>feel.</em></h1><p className="hero-copy">A little space to try things on.<br />Make it yours, one detail at a time.</p></div>
            <div className="live-label"><span>✳</span> LIVE PREVIEW</div>
          </div>

          <div className={`preview-app personality-${theme.style.toLowerCase()}`} style={previewStyle}>
            <div className="app-nav"><div className="demo-brand"><span>n</span> northstar</div><nav><a href="#overview">Overview</a><a href="#projects">Projects</a><a href="#team">Team</a></nav><button className="user-avatar" aria-label="Jordan's profile">JD</button></div>
            <div className="demo-main">
              <div className="date-line"><span>MONDAY, OCTOBER 21, 2024</span><span className="weather">☼ &nbsp; 68° IN BROOKLYN</span></div>
              <h2>Good morning,<br />Jordan <span className="greeting-star">✳</span></h2>
              <p className="demo-intro">Here’s what’s happening with your workspace today.</p>
              <div className="stats-grid">
                <article className="stat-card"><div className="stat-label">ACTIVE PROJECTS <span>↗</span></div><div className="stat-number">08 <small>↑ 12%</small></div><div className="stat-note">Compared to last month</div></article>
                <article className="stat-card"><div className="stat-label">TASKS COMPLETED <span>✓</span></div><div className="stat-number">124 <small>↑ 8%</small></div><div className="stat-note">You’re on a great pace</div></article>
                <article className="stat-card focus-card"><div className="stat-label">YOUR FOCUS <span>✳</span></div><p>Make room<br />for good work.</p><a href="#week">View your week ↗</a></article>
              </div>
              <div className="activity">
                <div className="activity-head"><div><div className="eyebrow">IN PROGRESS</div><h3>Recent activity</h3></div><button>View all <span>→</span></button></div>
                <div className="activity-item"><span className="person person-one">AL</span><p><strong>Alex Lee</strong> updated <b>Brand refresh</b><small>Design · 12 minutes ago</small></p><span className="status">In review</span></div>
                <div className="activity-item"><span className="person person-two">MK</span><p><strong>Morgan Kim</strong> completed <b>Homepage wireframes</b><small>Product · 1 hour ago</small></p><span className="status complete">Completed</span></div>
              </div>
            </div>
          </div>
          <div className="preview-foot"><span>COMPONENT PREVIEW</span><span>Changes update instantly <i>✳</i></span></div>
        </section>

        <aside className="panel" aria-label="Theme settings">
          <div className="panel-heading"><div><p className="eyebrow">DESIGN SYSTEM</p><h2>Make it yours<span className="period">.</span></h2></div><button className="more" aria-label="More settings">···</button></div>
          <section className="setting-block"><h3><span>01</span> START WITH A MOOD</h3><div className="presets">{Object.keys(themes).map((name) => <button key={name} onClick={() => choose(name)} className={`preset ${selected === name ? 'chosen' : ''}`}><span className={`swatch swatch-${name.toLowerCase().replace(' ', '-')}`}><i /><i /><i /></span><span>{name}</span>{selected === name && <span className="check">✓</span>}</button>)}</div></section>
          <section className="setting-block colors-block"><h3><span>02</span> COLOR PALETTE <button onClick={() => choose('Studio')}>Reset</button></h3><div className="color-list"><ColorInput label="Primary" value={theme.primary} onChange={(value) => update('primary', value)} /><ColorInput label="Background" value={theme.background} onChange={(value) => update('background', value)} /><ColorInput label="Surface" value={theme.surface} onChange={(value) => update('surface', value)} /><ColorInput label="Text" value={theme.text} onChange={(value) => update('text', value)} /></div></section>
          <section className="setting-block style-block"><h3><span>03</span> UI PERSONALITY</h3><div className="style-list">{['Clean', 'Soft', 'Bold'].map((style) => <button key={style} onClick={() => update('style', style)} className={`style-choice ${theme.style === style ? 'style-active' : ''}`}><span className={`style-glyph glyph-${style.toLowerCase()}`}><i /></span>{style}</button>)}</div><label className="radius-title">Corner roundness <span>{theme.radius}px</span></label><input className="slider" aria-label="Corner roundness" type="range" min="4" max="28" value={theme.radius} onChange={(event) => update('radius', Number(event.target.value))} /></section>
          <div className="tip"><span>✳</span><p><strong>Small details, big feeling.</strong><br />Your palette and style show up in the preview as you explore.</p></div>
          <div className="panel-foot"><span>FORMA PLAYGROUND</span><span>BUILT FOR GOOD IDEAS ↗</span></div>
        </aside>
      </main>
      <footer className="mobile-foot"><span>FORMA · THEME PLAYGROUND</span><span>01 — 01</span></footer>
    </div>
  )
}

function ColorInput({ label, value, onChange }) {
  return <label className="color-row"><span>{label}</span><span className="color-fields"><input aria-label={`${label} color picker`} type="color" value={value} onChange={(event) => onChange(event.target.value)} /><input aria-label={`${label} hex code`} value={value.toUpperCase()} maxLength="7" onChange={(event) => { if (/^#[\da-f]{0,6}$/i.test(event.target.value)) onChange(event.target.value) }} /></span></label>
}

export default App
