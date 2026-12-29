import { useState } from 'react'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [repo, setRepo] = useState(null)
  const [checks, setChecks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function analyzeRepository() {
    setRepo(null)
    setChecks([])
    setError('')

    let owner, name

    try {
      const parsed = new URL(url.trim())

      if (
        !['github.com', 'www.github.com'].includes(parsed.hostname) ||
        parsed.protocol !== 'https:'
      ) {
        throw new Error('Enter a valid GitHub repository URL.')
      }

      const parts = parsed.pathname.split('/').filter(Boolean)

      if (parts.length !== 2) {
        throw new Error('URL must contain an owner and repository name.')
      }

      owner = parts[0]
      name = parts[1].replace(/\.git$/, '')

      if (!owner || !name) {
        throw new Error('Invalid repository details.')
      }
    } catch (err) {
      setError(err.message || 'Invalid GitHub URL.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        `https://api.github.com/repos/${owner}/${name}`
      )

      if (response.status === 404) {
        throw new Error('Repository not found.')
      }

      if (response.status === 403 || response.status === 429) {
        throw new Error('GitHub API rate limit reached. Try again later.')
      }

      if (!response.ok) {
        throw new Error('Unable to fetch repository information.')
      }

      const data = await response.json()

      const contentsResponse = await fetch(
        `https://api.github.com/repos/${owner}/${name}/contents`
      )

      if (!contentsResponse.ok) {
        throw new Error('Unable to check repository files.')
      }

      const files = await contentsResponse.json()
      const fileNames = files.map(file => file.name.toLowerCase())

      const results = [
        {
          name: 'README',
          found: fileNames.some(file => file.startsWith('readme'))
        },
        {
          name: 'LICENSE',
          found: fileNames.some(
            file => file.startsWith('license') || file.startsWith('copying')
          )
        },
        {
          name: 'CONTRIBUTING',
          found: fileNames.some(file => file.startsWith('contributing'))
        }
      ]

      setRepo(data)
      setChecks(results)

    } catch (err) {
      setError(err.message || 'Network error.')
    } finally {
      setLoading(false)
    }
  }

  const score = checks.length
    ? Math.round(
        (checks.filter(check => check.found).length / checks.length) * 100
      )
    : 0

  const suggestions = [
    {
      name: 'README',
      title: 'Add a README file',
      description:
        'Explain what your project does, how to install it, and how beginners can use it.'
    },
    {
      name: 'LICENSE',
      title: 'Add an open-source license',
      description:
        'Choose an appropriate license to explain how others can use, modify and distribute your code.'
    },
    {
      name: 'CONTRIBUTING',
      title: 'Add contribution guidelines',
      description:
        'Explain how developers can report issues, make changes and submit pull requests.'
    }
  ]

  const missingSuggestions = suggestions.filter(
    suggestion => checks.some(
      check => check.name === suggestion.name && !check.found
    )
  )

  return (
    <main className="App">
      <h1>RepoReady AI</h1>
      <p>Make your GitHub repository ready for open source contributions.</p>

      <div className="search-box">
        <input
          type="text"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value)
            setError('')
            setRepo(null)
            setChecks([])
          }}
          placeholder="https://github.com/owner/repository"
        />

        <button onClick={analyzeRepository} disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Repository'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {repo && (
        <section className="repo-card">
          <h2>{repo.full_name}</h2>
          <p>{repo.description || 'No description available.'}</p>

          <div className="stats">
            <p>⭐ Stars: {repo.stargazers_count}</p>
            <p>🍴 Forks: {repo.forks_count}</p>
            <p>Issues: {repo.open_issues_count}</p>
            <p>Language: {repo.language || 'Not specified'}</p>
          </div>

          <h3>Open Source Readiness Check</h3>

          <div className="score-card">
            <h3>Repository Readiness Score</h3>
            <p>{score}/100</p>

            <div className="score-bar">
              <div style={{ width: `${score}%` }}></div>
            </div>
          </div>

          <div className="checks">
            {checks.map(check => (
              <p key={check.name}>
                {check.found ? '✅' : '❌'} {check.name}.md —{' '}
                {check.found ? 'Found' : 'Missing'}
              </p>
            ))}
          </div>

          <div className="suggestions">
            <h3>Improvement Suggestions</h3>

            {missingSuggestions.length === 0 ? (
              <p className="all-ready">
                🎉 Excellent! All required files are present. Your repository
                passed all three checks.
              </p>
            ) : (
              missingSuggestions.map(suggestion => (
                <div className="suggestion-card" key={suggestion.name}>
                  <h4>💡 {suggestion.title}</h4>
                  <p>{suggestion.description}</p>
                </div>
              ))
            )}
          </div>

          <a href={repo.html_url} target="_blank" rel="noreferrer">
            View GitHub Repository →
          </a>
        </section>
      )}
    </main>
  )
}

export default App