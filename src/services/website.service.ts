import http from '@shared/api/request'
import type {
  PaginatedData, WebsiteSite, WebsiteSiteForm, WebsiteTheme,
  WebsiteArticle, WebsiteArticleForm, WebsitePage,
} from '@shared/types'

export function fetchWebsiteSites(page: number, size: number = 10) {
  return http.get(`/api/website/site/page?page=${page}&size=${size}`) as Promise<PaginatedData<WebsiteSite>>
}

export function createWebsiteSite(data: WebsiteSiteForm) {
  return http.post('/api/website/site', data) as Promise<unknown>
}

export function deleteWebsiteSite(id: number) {
  return http.delete(`/api/website/site/${id}`) as Promise<unknown>
}

export function fetchWebsiteThemes() {
  return http.get('/api/website/theme/list') as Promise<WebsiteTheme[]>
}

export function fetchWebsiteArticles(page: number, size: number = 10) {
  return http.get(`/api/website/article/page?page=${page}&size=${size}`) as Promise<PaginatedData<WebsiteArticle>>
}

export function createWebsiteArticle(data: WebsiteArticleForm) {
  return http.post('/api/website/article', data) as Promise<unknown>
}

export function deleteWebsiteArticle(id: number) {
  return http.delete(`/api/website/article/${id}`) as Promise<unknown>
}

export function fetchWebsiteSitesAll() {
  return http.get('/api/website/site/page?page=1&size=100') as Promise<PaginatedData<WebsiteSite>>
}

export function fetchWebsitePages(siteId: number | string) {
  return http.get(`/api/website/site/${siteId}/pages`) as Promise<WebsitePage[]>
}

export function deleteWebsitePage(id: number) {
  return http.delete(`/api/website/page/${id}`) as Promise<unknown>
}
