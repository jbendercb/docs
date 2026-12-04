export const SkillSource = ({ slug }) => {
  // The one place the served-skill URL pattern is defined. Skills are synced
  // into this site by scripts/sync-skills.py, so the host repo can change
  // without touching any page.
  const BASE = "https://docs.corestory.ai/.well-known/agent-skills";
  const url = BASE + "/" + slug + "/SKILL.md";

  return (
    <div>
      <p>
        This playbook is backed by one canonical skill file, <code>{slug}</code>. Download it
        from <a href={url}>{url}</a> instead of copying it from this page, so you always get the
        current version.
      </p>
      <p>
        To install it with a single command (Claude Code, Codex, or <code>gh skill install</code>),
        see the <a href="/skills/index">Skills tab</a>.
      </p>
    </div>
  );
};
