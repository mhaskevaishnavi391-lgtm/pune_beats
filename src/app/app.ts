import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly router = inject(Router);

  ngOnInit() {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname &&
      window.location.pathname !== '/' &&
      !window.location.hash
    ) {
      void this.router.navigateByUrl(
        window.location.pathname + window.location.search,
        { replaceUrl: true }
      );
    }
  }
}
