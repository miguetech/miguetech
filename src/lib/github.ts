import { site } from "../config";
import { curatedProjects, type Project } from "../data/projects";

interface GitHubRepo {
  name: string;
  homepage: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
}

const API_URL = `https://api.github.com/users/${site.githubUsername}/repos?type=owner&sort=pushed&per_page=100`;

/**
 * Enriches the curated project list with GitHub metadata (stars and live demo
 * URLs). The curated list stays the source of truth, so a failed or rate-limited
 * API call never changes which projects are shown.
 * Set GITHUB_TOKEN in the environment to raise the API rate limit in CI.
 */
export async function getProjects(): Promise<Project[]> {
  const token = import.meta.env.GITHUB_TOKEN;

  try {
    const response = await fetch(API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": `${site.name}-portfolio`,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const repos = (await response.json()) as GitHubRepo[];
    const byName = new Map(
      repos.filter((repo) => !repo.fork && !repo.archived).map((repo) => [repo.name, repo]),
    );

    return curatedProjects.map((project) => {
      const repo = byName.get(project.repo);
      if (!repo) return project;

      return {
        ...project,
        stars: repo.stargazers_count,
        demo: project.demo ?? repo.homepage ?? null,
      };
    });
  } catch (error) {
    console.warn(
      `[projects] GitHub metadata unavailable, keeping curated data: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return curatedProjects;
  }
}
