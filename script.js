const GITHUB_USER = "illan";
const API_BASE = `https://api.github.com/users/${GITHUB_USER}/repos`;

const repoList = document.querySelector("#repo-list");
const repoStatus = document.querySelector("#repo-status");
document.querySelector("#year").textContent = new Date().getFullYear();

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-ES", {
    year: "numeric", month: "short", day: "numeric"
  }).format(date);
}

function createRepoCard(repo) {
  const card = makeElement("article", "repo-card");
  const top = makeElement("div", "repo-top");
  const heading = makeElement("h3", "repo-name");
  const link = makeElement("a", "", repo.name);
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  heading.append(link);
  top.append(heading);

  if (repo.fork) {
    top.append(makeElement("span", "repo-badge", "Fork"));
  }
  card.append(top);

  card.append(makeElement("p", "repo-description",
    repo.description || "Sin descripción disponible."));

  const meta = makeElement("div", "repo-meta");
  if (repo.language) {
    const language = makeElement("span");
    language.append(makeElement("span", "language-dot"));
    language.append(document.createTextNode(repo.language));
    meta.append(language);
  }
  if (typeof repo.stargazers_count === "number") {
    meta.append(makeElement("span", "", `★ ${repo.stargazers_count}`));
  }
  if (repo.pushed_at) {
    meta.append(makeElement("span", "", `Actualizado ${formatDate(repo.pushed_at)}`));
  }
  card.append(meta);
  return card;
}

async function fetchAllRepos() {
  const allRepos = [];
  let page = 1;

  while (true) {
    const url = `${API_BASE}?type=owner&sort=updated&per_page=100&page=${page}`;
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (!response.ok) {
      if (response.status === 404) throw new Error("No se encontró el perfil de GitHub.");
      if (response.status === 403) throw new Error("GitHub ha limitado temporalmente las consultas. Inténtalo más tarde.");
      throw new Error(`GitHub respondió con el estado ${response.status}.`);
    }

    const repos = await response.json();
    allRepos.push(...repos);
    if (repos.length < 100) break;
    page += 1;
  }

  // La API solo devuelve repositorios públicos. Se excluyen los archivados.
  return allRepos
    .filter(repo => !repo.archived&&!repo.fork)
    .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at));
}

async function renderRepos() {
  try {
    const repos = await fetchAllRepos();
    repoList.replaceChildren();

    if (repos.length === 0) {
      repoStatus.textContent = "No hay repositorios públicos activos que mostrar.";
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const repo of repos) fragment.append(createRepoCard(repo));
    repoList.append(fragment);
    repoStatus.textContent = `${repos.length} repositorio${repos.length === 1 ? "" : "s"} público${repos.length === 1 ? "" : "s"}`;
  } catch (error) {
    repoStatus.textContent = `${error.message} También puedes consultar los repositorios directamente en GitHub.`;
    const link = makeElement("a", "text-link", "Abrir repositorios de GitHub ↗");
    link.href = `https://github.com/${GITHUB_USER}?tab=repositories`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    repoStatus.append(" ", link);
  }
}

renderRepos();
