import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [".open-next/**", "dist/**", ".wrangler/**"],
  },
];

export default eslintConfig;
