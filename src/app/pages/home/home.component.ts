import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('counter') counters!: QueryList<ElementRef>;
  private timeouts: any[] = [];

  stats = [
    { label: 'Annual Clients', value: 5000000, suffix: '+', icon: 'fa-users' },
    { label: 'Planned Beds', value: 4500, suffix: '+', icon: 'fa-bed-pulse' },
    { label: 'ICU Beds', value: 700, suffix: '', icon: 'fa-heart-pulse' },
    { label: 'ORs', value: 70, suffix: '', icon: 'fa-envelopes-bulk' },
    { label: 'Providers', value: 25000, suffix: '+', icon: 'fa-user-nurse' },
    { label: 'Specialties', value: 100, suffix: '+', icon: 'fa-stethoscope' }
  ];

  ngAfterViewInit() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-bar-section');
    if (statsSection) observer.observe(statsSection);
  }

  ngOnDestroy() {
    this.timeouts.forEach(t => clearTimeout(t));
  }

  animateCounters() {
    this.counters.forEach((counterElement, index) => {
      this.runCounter(counterElement.nativeElement, this.stats[index].value);
    });
  }

  runCounter(element: HTMLElement, target: number) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        element.innerText = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
      } else {
        element.innerText = target.toLocaleString();
        // Wait 3 seconds then restart
        const timeout = setTimeout(() => {
          this.runCounter(element, target);
        }, 3000);
        this.timeouts.push(timeout);
      }
    };
    update();
  }
}
