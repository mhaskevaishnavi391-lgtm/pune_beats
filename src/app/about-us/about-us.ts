
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class About {
  title = 'ABOUT BEATS BAND';
  subtitle = 'MUSIC THAT CONNECTS HEARTS';

  description = 'Beats Band is a music and entertainment group based in Pune, Maharashtra. We believe music connects people, creates memories and brings celebrations to life.';

  musicDescription = 'From soulful melodies to energetic live performances, our talented musicians bring a unique musical experience to every event.';

  location = 'LIVE MUSIC IN PUNE';
}


