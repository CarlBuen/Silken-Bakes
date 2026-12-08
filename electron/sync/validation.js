function validateConfiguration(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Sync service settings are required.');
  }
  if (typeof input.projectUrl !== 'string' || input.projectUrl.length > 300) {
    throw new Error('Enter a valid Supabase project URL.');
  }
  let projectUrl;
  try {
    projectUrl = new URL(input.projectUrl.trim());
  } catch {
    throw new Error('Enter a valid Supabase project URL.');
  }
  if (
    !['https:', 'http:'].includes(projectUrl.protocol) ||
    (projectUrl.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(projectUrl.hostname)) ||
    (projectUrl.hostname !== 'localhost' &&
      projectUrl.hostname !== '127.0.0.1' &&
      !projectUrl.hostname.endsWith('.supabase.co')) ||
    projectUrl.username ||
    projectUrl.password ||
    projectUrl.search ||
    projectUrl.hash
  ) {
    throw new Error('Use a valid Supabase HTTPS project URL.');
  }
  if (typeof input.publishableKey !== 'string' || input.publishableKey.trim().length < 20 || input.publishableKey.length > 512) {
    throw new Error('Enter a valid Supabase publishable key.');
  }
  return {
    projectUrl: projectUrl.origin,
    publishableKey: input.publishableKey.trim()
  };
}

function validateLogin(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Sign-in details are required.');
  }
  if (
    typeof input.email !== 'string' ||
    input.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())
  ) {
    throw new Error('Enter a valid account email.');
  }
  if (typeof input.password !== 'string' || input.password.length < 1 || input.password.length > 1024) {
    throw new Error('Enter your account password.');
  }
  return { email: input.email.trim(), password: input.password };
}

module.exports = { validateConfiguration, validateLogin };
