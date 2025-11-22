export class HttpClient {
    baseUrl;
    tokenProvider;
    interceptors = [];
    constructor(baseUrl, tokenProvider) {
        this.baseUrl = baseUrl;
        this.tokenProvider = tokenProvider;
    }
    addInterceptor(interceptor) {
        this.interceptors.push(interceptor);
    }
    async applyRequestInterceptors(cfg) {
        for (const it of this.interceptors) {
            if (it.request)
                cfg = await it.request(cfg);
        }
        return cfg;
    }
    async applyResponseInterceptors(res) {
        for (const it of this.interceptors) {
            if (it.response)
                res = await it.response(res);
        }
        return res;
    }
    async applyErrorInterceptors(err) {
        for (const it of this.interceptors) {
            if (it.error)
                err = await it.error(err);
        }
        throw err;
    }
    async fetchWithRetry(cfg) {
        let attempts = cfg.retry ?? 0;
        let delay = cfg.retryDelay ?? 300;
        while (true) {
            try {
                const controller = new AbortController();
                if (cfg.timeout)
                    setTimeout(() => controller.abort(), cfg.timeout);
                const res = await fetch(this.baseUrl + cfg.url, {
                    method: cfg.method,
                    body: cfg.body ? JSON.stringify(cfg.body) : undefined,
                    headers: {
                        "Content-Type": "application/json",
                        ...(cfg.headers || {}),
                    },
                    signal: cfg.signal ?? controller.signal,
                });
                if (!res.ok && attempts > 0) {
                    attempts--;
                    await new Promise((r) => setTimeout(r, delay));
                    delay *= 2;
                    continue;
                }
                return res;
            }
            catch (err) {
                if (attempts > 0) {
                    attempts--;
                    await new Promise((r) => setTimeout(r, delay));
                    delay *= 2;
                    continue;
                }
                throw err;
            }
        }
    }
    async doRequest(cfg) {
        try {
            cfg = await this.applyRequestInterceptors(cfg);
            if (this.tokenProvider) {
                const token = await this.tokenProvider.getToken();
                if (token) {
                    cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${token}` };
                }
            }
            let response = await this.fetchWithRetry(cfg);
            if (response.status === 401 && this.tokenProvider?.refreshToken) {
                const newToken = await this.tokenProvider.refreshToken();
                if (newToken) {
                    cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${newToken}` };
                    response = await this.fetchWithRetry(cfg);
                }
            }
            let data = null;
            const text = await response.text();
            try {
                data = text ? JSON.parse(text) : null;
            }
            catch {
                data = text;
            }
            let result = {
                status: response.status,
                data,
                headers: response.headers,
                raw: response
            };
            return await this.applyResponseInterceptors(result);
        }
        catch (err) {
            return this.applyErrorInterceptors(err);
        }
    }
    get(url, cfg = {}) {
        return this.doRequest({ ...cfg, url, method: "GET" });
    }
    post(url, body, cfg = {}) {
        return this.doRequest({ ...cfg, url, body, method: "POST" });
    }
    put(url, body, cfg = {}) {
        return this.doRequest({ ...cfg, url, body, method: "PUT" });
    }
    patch(url, body, cfg = {}) {
        return this.doRequest({ ...cfg, url, body, method: "PATCH" });
    }
    delete(url, cfg = {}) {
        return this.doRequest({ ...cfg, url, method: "DELETE" });
    }
}
// </auto-generated>
// <custom-code>
// Your manual code here
// </custom-code>
//# sourceMappingURL=HttpClient.js.map