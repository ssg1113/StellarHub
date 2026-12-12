module.exports = {
  '*.{ts,tsx}': [
    'npx prettier --write',
    'npx eslint --max-warnings=0',
    () => 'npm run typecheck',
  ],
  '*.{js,jsx,json,md}': ['npx prettier --write'],
};
