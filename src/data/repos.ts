export interface Repo {
  name: string;
  description: string;
  url: string;
  language: string;
  topics: string[];
  pushedAt: string;
}

const OWNER = 'vivainio';

/** Public, non-fork, non-archived repos, fetched at build time (newest first). */
export async function getRepos(): Promise<Repo[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const repos: Repo[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(
      `https://api.github.com/users/${OWNER}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
      { headers },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status} while listing repos`);
    const batch: any[] = await res.json();
    for (const r of batch) {
      if (r.fork || r.archived) continue;
      repos.push({
        name: r.name,
        description: r.description ?? '',
        url: r.html_url,
        language: r.language ?? '',
        topics: r.topics ?? [],
        pushedAt: r.pushed_at,
      });
    }
    if (batch.length < 100) break;
  }
  return repos;
}
