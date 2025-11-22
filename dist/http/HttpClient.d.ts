export interface HttpRequestConfig {
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    url: string;
    body?: any;
    headers?: Record<string, string>;
    retry?: number;
    retryDelay?: number;
    timeout?: number;
    signal?: AbortSignal;
}
export interface HttpResponse<T = any> {
    status: number;
    data: T;
    headers: Headers;
    raw: Response;
}
export interface TokenProvider {
    getToken(): Promise<string | null>;
    refreshToken?(): Promise<string | null>;
}
export interface HttpInterceptor {
    request?(cfg: HttpRequestConfig): Promise<HttpRequestConfig> | HttpRequestConfig;
    response?<T>(res: HttpResponse<T>): Promise<HttpResponse<T>> | HttpResponse<T>;
    error?(err: any): Promise<any> | any;
}
export declare class HttpClient {
    private baseUrl;
    private tokenProvider?;
    private interceptors;
    constructor(baseUrl: string, tokenProvider?: TokenProvider | undefined);
    addInterceptor(interceptor: HttpInterceptor): void;
    private applyRequestInterceptors;
    private applyResponseInterceptors;
    private applyErrorInterceptors;
    private fetchWithRetry;
    private doRequest;
    get<T>(url: string, cfg?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
    post<T>(url: string, body: any, cfg?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
    put<T>(url: string, body: any, cfg?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
    patch<T>(url: string, body: any, cfg?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
    delete<T>(url: string, cfg?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>;
}
//# sourceMappingURL=HttpClient.d.ts.map