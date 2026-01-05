import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { CommonModule, DatePipe, TitleCasePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, ReactiveFormsModule, DatePipe, TitleCasePipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  contacts: any[] = [];
  news: any[] = [];
  loading = true;
  submitting = false;
  activeTab: 'contacts' | 'news' = 'contacts';

  errorMessage: string = '';
  successMessage: string = '';

  newsForm: FormGroup;
  editingNewsId: string | null = null;
  showNewsForm = false;

  constructor() {
    this.newsForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      category: ['general', Validators.required],
      imageUrl: ['']
    });
  }

  ngOnInit() {
    this.fetchContacts();
    this.fetchNews();
  }

  fetchContacts() {
    this.loading = true;
    this.errorMessage = '';
    this.apiService.getContacts().subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching contacts:', error);
        this.errorMessage = 'Failed to load contacts. Please ensure the backend server is running.';
        this.loading = false;
      }
    });
  }

  fetchNews() {
    this.errorMessage = '';
    this.apiService.getNews().subscribe({
      next: (data) => this.news = data,
      error: (error) => {
        console.error('Error fetching news:', error);
        this.errorMessage = 'Failed to load news. Please ensure the backend server is running.';
      }
    });
  }

  setTab(tab: 'contacts' | 'news') {
    this.activeTab = tab;
  }

  onSubmitNews() {
    if (this.newsForm.invalid) return;

    this.submitting = true;
    this.errorMessage = '';
    this.successMessage = '';
    const newsData = this.newsForm.value;

    const request = this.editingNewsId
      ? this.apiService.updateNews(this.editingNewsId, newsData)
      : this.apiService.createNews(newsData);

    request.subscribe({
      next: () => {
        this.fetchNews();
        this.resetNewsForm();
        this.successMessage = this.editingNewsId ? 'News updated successfully!' : 'News published successfully!';
        this.submitting = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Error saving news:', err);
        this.errorMessage = 'Failed to save news. Please try again.';
        this.submitting = false;
      }
    });
  }

  editNews(item: any) {
    this.editingNewsId = item._id;
    this.newsForm.patchValue({
      title: item.title,
      content: item.content,
      category: item.category,
      imageUrl: item.imageUrl
    });
    this.showNewsForm = true;
  }

  deleteNews(id: string) {
    if (confirm('Are you sure you want to delete this news item?')) {
      this.apiService.deleteNews(id).subscribe({
        next: () => {
          this.fetchNews();
          this.successMessage = 'News deleted successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          console.error('Error deleting news:', err);
          this.errorMessage = 'Failed to delete news.';
        }
      });
    }
  }

  resetNewsForm() {
    this.newsForm.reset({ category: 'general' });
    this.editingNewsId = null;
    this.showNewsForm = false;
  }

  toggleNewsForm() {
    this.showNewsForm = !this.showNewsForm;
    if (!this.showNewsForm) this.resetNewsForm();
  }
}
