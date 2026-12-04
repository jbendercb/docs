export const SkillSource = ({ slug }) => {
  // The one place the served-skill URL pattern is defined. Skills are synced
  // into this site by scripts/sync-skills.py, so the host repo can change
  // without touching any page.
  const BASE = "https://docs.corestory.ai/.well-known/agent-skills";
  const url = BASE + "/" + slug + "/SKILL.md";

  return (
    <div>
      <p>
        Skill file: <code>{slug}</code>. Download the current version from{" "}
        <a href={url}>{url}</a>. It is the one canonical copy, so it never drifts from what the
        installer ships.
      </p>
      <p>
        To install it with a single command (Claude Code, Codex, or <code>gh skill install</code>),
        see the <a href="/skills/index">Skills tab</a>.
      </p>
    </div>
  );
};
