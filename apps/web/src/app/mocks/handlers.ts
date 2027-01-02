import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/model/post/findMany', () => {
    return HttpResponse.json({ data: [{ id: '1', title: 'Mock Post' }] });
  }),
];
