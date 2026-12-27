function isSafeUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function renderInline(text, keyPrefix) {
  const nodes = []
  const pattern =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)<>\]]+|\*[^*\s](?:[^*\n]*[^*\s])?\*)/g

  let lastIndex = 0
  let match
  let idx = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    const token = match[0]
    const key = `${keyPrefix}-${idx++}`

    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
      if (linkMatch && isSafeUrl(linkMatch[2])) {
        nodes.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-100 underline decoration-white/35 underline-offset-2 transition-colors hover:text-white hover:decoration-white/75"
          >
            {linkMatch[1]}
          </a>
        )
      } else {
        nodes.push(token)
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-white">
          {renderInline(token.slice(2, -2), `${key}-b`)}
        </strong>
      )
    } else if (token.length > 2 && token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key} className="italic text-[var(--text-secondary)]">
          {renderInline(token.slice(1, -1), `${key}-em`)}
        </em>
      )
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded-md border border-white/10 bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.82em] text-zinc-100"
        >
          {token.slice(1, -1)}
        </code>
      )
    } else if (isSafeUrl(token)) {
      const cleanUrl = token.replace(/[.,;:!?]+$/, '')
      const trailing = token.slice(cleanUrl.length)
      nodes.push(
        <a
          key={key}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-stone-100 underline decoration-white/35 underline-offset-2 transition-colors hover:text-white hover:decoration-white/75"
        >
          {cleanUrl}
        </a>
      )
      if (trailing) nodes.push(trailing)
    } else {
      nodes.push(token)
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}

export function renderReleaseMarkdown(markdown) {
  if (!markdown || typeof markdown !== 'string') return null

  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let listItems = []
  let blockIdx = 0

  const flushList = () => {
    if (listItems.length === 0) return
    blocks.push(
      <ul
        key={`ul-${blockIdx++}`}
        className="my-2.5 space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-300"
      >
        {listItems.map((item, itemIdx) => (
          <li key={`li-${blockIdx}-${itemIdx}`} className="relative pl-3">
            <span
              aria-hidden="true"
              className="absolute top-[0.62em] left-0 h-1.5 w-1.5 rounded-full bg-white/35"
            />
            {renderInline(item, `li-in-${blockIdx}-${itemIdx}`)}
          </li>
        ))}
      </ul>
    )
    listItems = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()

    if (!line) {
      flushList()
      continue
    }

    if (line.startsWith('### ')) {
      flushList()
      blocks.push(
        <h4
          key={`h3-${blockIdx++}`}
          className="mt-4 mb-1.5 text-sm font-semibold tracking-tight text-white first:mt-0"
        >
          {renderInline(line.slice(4), `h3-in-${blockIdx}`)}
        </h4>
      )
      continue
    }

    if (line.startsWith('## ')) {
      flushList()
      blocks.push(
        <h3
          key={`h2-${blockIdx++}`}
          className="mt-4 mb-2 text-base font-semibold tracking-tight text-white first:mt-0"
        >
          {renderInline(line.slice(3), `h2-in-${blockIdx}`)}
        </h3>
      )
      continue
    }

    if (line.startsWith('# ')) {
      flushList()
      blocks.push(
        <h3
          key={`h1-${blockIdx++}`}
          className="mt-4 mb-2 text-base font-bold tracking-tight text-white first:mt-0"
        >
          {renderInline(line.slice(2), `h1-in-${blockIdx}`)}
        </h3>
      )
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      listItems.push(line.replace(/^[-*]\s+/, ''))
      continue
    }

    if (line.startsWith('> ')) {
      flushList()
      blocks.push(
        <blockquote
          key={`bq-${blockIdx++}`}
          className="my-2.5 rounded-r-lg border-l-2 border-white/25 bg-white/[0.04] px-3 py-2 text-sm leading-relaxed text-zinc-300"
        >
          {renderInline(line.slice(2), `bq-in-${blockIdx}`)}
        </blockquote>
      )
      continue
    }

    flushList()
    blocks.push(
      <p key={`p-${blockIdx++}`} className="my-2 text-sm leading-relaxed text-zinc-300">
        {renderInline(line, `p-in-${blockIdx}`)}
      </p>
    )
  }

  flushList()
  return blocks
}
