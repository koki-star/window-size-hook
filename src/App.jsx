import './App.css'
import { useWindowSize } from './hooks/useWindowSize'

const featuredShows = [
  { title: 'City Lights', genre: 'Drama', time: '42 min' },
  { title: 'Signal Run', genre: 'Sci-Fi', time: '55 min' },
  { title: 'Ocean File', genre: 'Documentary', time: '38 min' },
  { title: 'Late Replay', genre: 'Comedy', time: '29 min' },
]

const testCases = [
  { label: '1200px desktop', description: 'Desktop layout appears', match: (width) => width >= 1100 },
  { label: '900px tablet', description: 'Desktop layout still appears', match: (width) => width >= 850 && width <= 950 },
  { label: '390px mobile', description: 'Mobile layout appears', match: (width) => width >= 360 && width <= 420 },
  { label: '768px boundary', description: 'Boundary reached: desktop layout', match: (width) => width === 768 },
  { label: '767px below boundary', description: 'Mobile layout appears', match: (width) => width === 767 },
  { label: '320px small screen', description: 'Small screen mobile layout active', match: (width) => width <= 320 },
]

function App() {
  const { width, height } = useWindowSize()
  const isDesktop = width >= 768
  const layoutMode = isDesktop ? 'Desktop Layout' : 'Mobile Layout'

  return (
    <div className={`app-shell ${isDesktop ? 'desktop' : 'mobile'}`}>
      <main className="dashboard">
        <section className="hero">
          <p className="eyebrow">Custom Hook Demo</p>
          <div className="hero-copy">
            <div>
              <h1>StreamLine Preview</h1>
              <p className="summary">
                This layout uses the <code>useWindowSize</code> hook to track the browser width and
                height, then switches between mobile and desktop views at 768px.
              </p>
            </div>
            <div className="size-panel">
              <div>
                <span className="label">Width</span>
                <strong>{width}px</strong>
              </div>
              <div>
                <span className="label">Height</span>
                <strong>{height}px</strong>
              </div>
              <div>
                <span className="label">Mode</span>
                <strong>{layoutMode}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="content-grid">
          <article className="player-card">
            <div className="player-screen">
              <span className="live-pill">Now Playing</span>
              <div className="screen-overlay">
                <h2>Weekend Watchlist</h2>
                <p>{isDesktop ? 'Desktop layout active' : 'Mobile layout active'}</p>
              </div>
            </div>
            <div className="player-meta">
              <div>
                <span className="label">Breakpoint</span>
                <strong>{isDesktop ? '768px and above' : 'Below 768px'}</strong>
              </div>
              <div>
                <span className="label">Hook status</span>
                <strong>Resize listener active</strong>
              </div>
            </div>
          </article>

          <aside className="queue-card">
            <div className="section-heading">
              <h3>Featured Shows</h3>
              <span>{isDesktop ? 'Desktop grid overview' : 'Stacked mobile list'}</span>
            </div>
            <div className="show-grid">
              {featuredShows.map((show) => (
                <article key={show.title} className="show-card">
                  <div className="show-art" />
                  <h4>{show.title}</h4>
                  <p>{show.genre}</p>
                  <span>{show.time}</span>
                </article>
              ))}
            </div>
          </aside>
        </section>

        <section className="tests-card">
          <div className="section-heading">
            <h3>Resize Test Feedback</h3>
            <span>Use browser resize or responsive mode to match these widths.</span>
          </div>
          <div className="test-grid">
            {testCases.map((test) => {
              const active = test.match(width)

              return (
                <article key={test.label} className={`test-item ${active ? 'active' : ''}`}>
                  <p>{test.label}</p>
                  <strong>{active ? 'Current width matches' : 'Resize to test'}</strong>
                  <span>{test.description}</span>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
