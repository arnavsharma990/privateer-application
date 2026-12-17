/*
 * Every claim in the letter, with the link that proves it.
 * Add or edit an entry here and the trail section renders it.
 */

const GH = "https://github.com";

const issue = (repo, n) => ({
  label: `#${n}`,
  href: `${GH}/${repo}/issues/${n}`,
});

const pr = (repo, n) => ({
  label: `PR ${n}`,
  href: `${GH}/${repo}/pull/${n}`,
});

const PVTR = "privateerproj/pvtr";
const SDK = "privateerproj/privateer-sdk";

export const trail = [
  {
    repo: "pvtr",
    repoName: "pvtr",
    repoHref: `${GH}/${PVTR}`,
    stack: "Go, Cobra, Viper",
    blurb: "a smoother first run",
    items: [
      {
        status: "Merged",
        text: "install.sh handles an unset HOME, with a regression test.",
        note: "A fresh machine can install pvtr even when HOME is not set, and the test keeps it that way.",
        issue: issue(PVTR, 543),
        pr: pr(PVTR, 553),
      },
      {
        status: "Merged",
        text: "The supply-chain guide installs catalogs before the binary and pins signers per catalog.",
        note: "Following the guide no longer leaves you with an unverified plugin: the catalog lands first and each signer is pinned.",
        issue: issue(PVTR, 542),
        pr: pr(PVTR, 552),
      },
      {
        status: "Merged",
        text: "Search hub tests, plus docs for exit code 4 on a removed binary.",
        note: "The search hub is tested, and the docs now explain exit code 4 instead of leaving you to guess.",
        issue: issue(PVTR, 544),
        pr: pr(PVTR, 545),
      },
      {
        status: "Merged",
        text: "pvtr now has the conventional --version flag.",
        note: "One less surprise: --version behaves the way every other CLI you use already does.",
        issue: issue(PVTR, 554),
        pr: pr(PVTR, 555),
      },
      {
        status: "Merged",
        text: "env resolves an empty binaries-path to the home default.",
        note: "An empty path is treated as “use the default” rather than as a broken install.",
        issue: issue(PVTR, 625),
        pr: pr(PVTR, 626),
      },
      {
        status: "Open",
        text: "Fix for control characters in init.",
        note: "init should not write raw control characters into a generated config.",
        issue: issue(PVTR, 671),
        pr: pr(PVTR, 672),
      },
      {
        status: "Reported",
        text: "Unescaped install path in the shell startup file.",
        note: "A path with shell metacharacters was written unescaped into the startup file. Reported with a reproduction.",
        issue: issue(PVTR, 569),
      },
      {
        status: "Root-caused",
        text: "validate/autoinstall mismatch under require-signed-plugins.",
        note: "Explained why validation and autoinstall disagree when signed plugins are required.",
        issue: issue(PVTR, 541),
      },
    ],
  },
  {
    repo: "sdk",
    repoName: "privateer-sdk",
    repoHref: `${GH}/${SDK}`,
    stack: "Go, plugins, Gemara",
    blurb: "failing loudly and honestly",
    items: [
      {
        status: "Merged",
        text: "uninstall, benchmark, publish and hub commands refuse a config that did not load instead of acting on empty defaults.",
        note: "Four commands now fail loudly when the config did not load, instead of quietly doing the wrong thing on empty defaults.",
        issues: [issue(SDK, 599), issue(SDK, 603), issue(SDK, 655)],
        prs: [pr(SDK, 600), pr(SDK, 604), pr(SDK, 656)],
      },
      {
        status: "Merged",
        text: "publish uses the --dist directory it was given, not a stale sibling.",
        note: "Publishing reads the directory you named, so an old sibling folder cannot be shipped by accident.",
        issue: issue(SDK, 653),
        pr: pr(SDK, 654),
      },
      {
        status: "Merged",
        text: "Local installs whose names differ only in case keep one manifest entry per file.",
        note: "Case-only name collisions no longer collapse two plugins into one manifest entry.",
        issue: issue(SDK, 651),
        pr: pr(SDK, 652),
      },
      {
        status: "Merged",
        text: "A target’s plugin@version pin is rejected, pointing to the version key.",
        note: "The error names the key you actually meant, so the fix is obvious from the message.",
        issue: issue(SDK, 503),
        pr: pr(SDK, 504),
      },
      {
        status: "Merged",
        text: "Published evaluates entries use the grc.store catalog slug.",
        note: "What is published matches what grc.store expects to find.",
        issue: issue(SDK, 505),
        pr: pr(SDK, 506),
      },
      {
        status: "Open",
        text: "Report an unreadable plugins.json instead of “plugin not installed”.",
        note: "An unreadable file is a different failure from a missing plugin, and should say so.",
        issue: issue(SDK, 667),
        pr: pr(SDK, 668),
      },
      {
        status: "Open",
        text: "Bound catalog YAML parsing against memory exhaustion.",
        note: "A hostile or broken catalog cannot make the parser allocate without limit.",
        issue: issue(SDK, 670),
        pr: pr(SDK, 672),
      },
      {
        status: "Open",
        text: "Bound catalog YAML parsing against CPU exhaustion.",
        note: "The same bound, for CPU time rather than memory.",
        issue: issue(SDK, 669),
        pr: pr(SDK, 673),
      },
    ],
  },
  {
    repo: "security",
    repoName: "Security",
    repoHref: `${GH}/privateerproj`,
    stack: "pluginkit, disclosure",
    blurb: "found privately, fixed with a test",
    items: [
      {
        status: "Reported",
        text: "Found a security issue in pluginkit and wrote the fix, with a regression test that fails on the old code and a green pluginkit suite.",
        note: "Reported privately through the advisory process. The regression test fails on the old code and the pluginkit suite is green with the fix.",
        advisory: { label: "GHSA-v6hx-73x6-rg32", private: true },
        pr: { label: "private fork, PR 1", private: true },
      },
      {
        status: "Audit",
        text: "Audit of v1.36.0: each finding with a reproduction and a proposed fix.",
        note: "Three findings from the SDK audit, each with a reproduction and a proposed fix.",
        findings: [
          {
            status: "Reported",
            text: "Document the plugin-side config keys missing from docs/configuration.md.",
            href: `${GH}/${SDK}/issues/486`,
            label: "sdk #486",
          },
          {
            status: "Reported",
            text: "install --from-config should exit non-zero when the config cannot be read, not silently exit 0.",
            href: `${GH}/${PVTR}/issues/484`,
            label: "pvtr #484",
          },
          {
            status: "Reported",
            text: "update --prune should not uninstall same-name plugins that did not come from grc.store.",
            href: `${GH}/${PVTR}/issues/482`,
            label: "pvtr #482",
          },
        ],
      },
    ],
  },
  {
    repo: "site",
    repoName: "Privateer site",
    repoHref: `${GH}/privateerproj/site`,
    stack: "Hugo, accessibility, performance",
    blurb: "the same identity, a better page",
    items: [
      {
        status: "Open",
        text: "A redesign of the Hugo site that keeps the navy/sea-teal identity and every existing class: restructured home page, skip link, main landmarks, real title and meta description, light/dark and mobile verified.",
        note: "Lighthouse accessibility, best practices and SEO went from 98/83/83 to 100/100/100.",
        pr: pr("privateerproj/site", 39),
      },
    ],
  },
];

export const steps = [
  {
    track: "Track 01 · Run plugins with the CLI",
    short: "Run",
    items: [
      ["mental-model", "Three nouns and a result file"],
      ["install-cli", "Install pvtr and look around"],
      ["discover-plugins", "Find a plugin you trust"],
      ["install-plugin", "Install a signed plugin"],
      ["write-config", "Write a config that says what to assess"],
      ["validate-config", "Catch mistakes before the run"],
      ["run", "Run it, then read the exit code"],
      ["read-results", "Read the result file"],
    ],
  },
  {
    track: "Track 02 · Build plugins with the SDK",
    short: "Build",
    items: [
      ["plugin-anatomy", "What a plugin actually is"],
      ["generate", "Generate a plugin from a catalog"],
      ["payload", "Load a payload your steps can trust"],
      ["write-a-step", "Write one real evaluation step"],
      ["register", "Register the suite and describe the target"],
      ["run-locally", "Run your plugin like a user"],
      ["test", "Test the step, not the framework"],
      ["publish", "Publish it, then prove it"],
    ],
  },
];

export const links = {
  portfolio: "https://arnavsharma4work.netlify.app",
  github: "https://github.com/arnavsharma990",
  email: "mailto:2006arnavsharma@gmail.com",
  live: "https://tour-of-privateer.vercel.app/",
  code: "https://github.com/arnavsharma990/tour-of-privateer",
  demoPlugin: "https://github.com/arnavsharma990/tour-of-privateer/tree/main/examples/demo-plugin",
  harness: "https://github.com/arnavsharma990/tour-of-privateer/tree/main/cmd/tourctl",
  pvtr: `${GH}/${PVTR}`,
  sdk: `${GH}/${SDK}`,
  pvtrReleases: `${GH}/${PVTR}/releases/tag/v0.25.0`,
  sdkReleases: `${GH}/${SDK}/releases/tag/v1.36.0`,
  go: "https://go.dev/dl/",
  grcstore: "https://grc.store",
  gemara: "https://gemara.openssf.org",
  openssf: "https://openssf.org",
  lfx: "https://mentorship.lfx.linuxfoundation.org/",
  privateer: "https://privateerproj.com",
  intoto: "https://in-toto.io",
  attestation: `${GH}/${SDK}/issues/657`,
  nuttx20166: "https://github.com/apache/nuttx/issues/20166",
  nuttx20145: "https://github.com/apache/nuttx/issues/20145",
  nuttx21390: "https://github.com/apache/nuttx/issues/21390",
  nuttx23406: "https://github.com/apache/nuttx/issues/23406",
  llm4s680: "https://github.com/llm4s/llm4s/issues/680",
  llm4s577: "https://github.com/llm4s/llm4s/issues/577",
  llm4s581: "https://github.com/llm4s/llm4s/issues/581",
  pdf: "assets/arnav-sharma-privateer-application.pdf",
};

export const stepHref = (id) => `${links.live}#/step/${id}`;
