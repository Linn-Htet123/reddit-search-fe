const config = {
   extends: ["@commitlint/config-conventional"],
   rules: {
      "type-enum": [
         2,
         "always",
         [
            "feat",
            "fix",
            "hotfix",
            "update",
            "docs",
            "style",
            "refactor",
            "perf",
            "test",
            "chore",
            "build",
            "ci",
            "revert",
         ],
      ],
      "subject-case": [2, "never", ["start-case", "pascal-case"]],
      "subject-empty": [2, "never"],
      "header-max-length": [2, "always", 100],
   },
};
// ✅ feat: [auth] Add login functionality
// ✅ hotfix: [api] Fix timeout issue
// ✅ fix: [dashboard] Resolve rendering bug

// ❌ hotfix: [auth] (Missing subject)
// ❌ hotfix: Add login functionality (Missing [])
export default config;
