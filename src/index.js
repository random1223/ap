export default {
  async fetch(request, env) {
    // Serve static assets; fall through to ASSETS binding for all requests
    return env.ASSETS.fetch(request);
  },
};
