import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor() { }

  getNews(): Observable<any[]> {
    // Mock data
    return of([]);
  }

  createNews(newsData: any): Observable<any> {
    return of({ message: 'Mock success: News created', data: newsData });
  }

  updateNews(id: string, newsData: any): Observable<any> {
    return of({ message: 'Mock success: News updated', data: newsData });
  }

  deleteNews(id: string): Observable<any> {
    return of({ message: 'Mock success: News deleted' });
  }

  submitContact(contactData: any): Observable<any> {
    return of({ message: 'Mock success: Contact submitted', data: contactData });
  }

  getContacts(): Observable<any[]> {
    return of([]);
  }
}
