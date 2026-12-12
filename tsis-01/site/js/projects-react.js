/* <ProjectsBoard>: the projects section as a small React 18 "island". No JSX and no build: h = React.createElement.
   RENDERING: 1) index.html already contains the four project cards as static HTML from the server;
   2) React mounts here, in the browser, and replaces them: client-side rendering, not hydration;
   3) a click on a filter or a new language changes the state, and React updates only what differs in the DOM;
   4) without JavaScript, or if vendor/ does not load, the static cards stay: progressive enhancement. */
(function () {
  "use strict";
  var mount = document.getElementById("projects-board");
  if (!mount || !window.React || !window.ReactDOM || !window.i18n) return;
  var h = window.React.createElement;
  var useState = window.React.useState;
  var useEffect = window.React.useEffect;

  /* Texts are i18n keys; a title without a key is a repository name and is the same in every language. */
  var PROJECTS = [
    { id: "p1", band: "band-1", badge: "badge.repo", title: "postgresql-systemd", groups: ["containers"],
      tags: ["PostgreSQL", "systemd", "Ubuntu Server"],
      url: "https://gitlab.com/Kazbekio/postgresql-systemd", link: "link.gitlab" },
    { id: "p2", band: "band-2", badge: "badge.repo", title: "ApiCICD", groups: ["cicd"],
      tags: ["GitLab CI/CD", "blue-green"],
      url: "https://gitlab.com/Kazbekio/apicicd", link: "link.gitlab" },
    { id: "p3", band: "band-3", badge: "badge.course", titleKey: "p3.title", groups: ["iac", "cicd"],
      tags: ["Terraform", "GitLab Runner"] },
    { id: "p4", band: "band-4", badge: "badge.live", titleKey: "p4.title", groups: ["web"],
      tags: ["HTML", "CSS", "JavaScript", "React", "InfinityFree"],
      url: "https://github.com/Kazbekio/se-practice/tree/tsis-01/tsis-01/site", link: "link.github" }
  ];
  var FILTERS = ["all", "cicd", "iac", "containers", "web"];

  function ProjectCard(props) {
    var p = props.project, t = props.t;
    return h("li", { className: "project" },
      h("div", { className: "band " + p.band }, h("span", { className: "pill" }, t(p.badge))),
      h("div", { className: "project-body" },
        h("h3", null, p.titleKey ? t(p.titleKey) : p.title),
        h("p", null, t(p.id + ".desc")),
        h("p", { className: "learn" }, t(p.id + ".learn")),
        h("ul", { className: "tags" }, p.tags.map(function (tag) { return h("li", { key: tag }, tag); })),
        p.url ? h("a", { className: "more ulink", href: p.url },
          h("span", null, t(p.link)), h("span", { className: "icon i-out", "aria-hidden": "true" })) : null));
  }

  function ProjectsBoard() {
    var filterState = useState("all");
    var filter = filterState[0], setFilter = filterState[1];
    var setLang = useState(window.i18n.lang)[1];
    var t = window.i18n.t;

    /* RENDERING: i18n.js fires "i18n:change"; the new state makes React render again with the new texts. */
    useEffect(function () {
      function onLang() { setLang(window.i18n.lang); }
      document.addEventListener("i18n:change", onLang);
      return function () { document.removeEventListener("i18n:change", onLang); };
    }, []);

    var shown = PROJECTS.filter(function (p) { return filter === "all" || p.groups.indexOf(filter) >= 0; });
    return h(window.React.Fragment, null,
      h("div", { className: "board-bar" },
        h("div", { className: "filters", role: "group", "aria-label": t("board.filter") },
          FILTERS.map(function (f) {
            return h("button", { key: f, type: "button", className: "filter", "aria-pressed": filter === f,
              onClick: function () { setFilter(f); } }, t("board." + f));
          })),
        h("p", { className: "board-count", role: "status" },
          t("board.count").replace("{n}", shown.length).replace("{total}", PROJECTS.length)),
        h("span", { className: "react-badge" }, t("board.badge"))),
      h("ul", { className: "projects" },
        shown.map(function (p) { return h(ProjectCard, { key: p.id, project: p, t: t }); })));
  }

  window.ReactDOM.createRoot(mount).render(h(ProjectsBoard));
})();
