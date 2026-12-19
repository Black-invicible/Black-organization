export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cleanRoutes = {
      "/": "/index.html",
      "/about": "/about.html",
      "/programs": "/programs.html",
      "/contact": "/contact.html",
      "/register": "/register.html",
      "/admin": "/admin.html"
    };
    if (cleanRoutes[url.pathname]) url.pathname = cleanRoutes[url.pathname];
    return env.ASSETS.fetch(new Request(url.toString(), request));
  }
};
