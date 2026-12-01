
import { Component } from '@angular/core';

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [],
  templateUrl: './performance.html',
  styleUrl: './performance.css'
})
export class Performance {

  performances = [
    {
      name: 'SOLO GUITARIST',
      icon: '🎸',
      description: 'Enjoy beautiful melodies and soulful acoustic guitar performances for your special occasions.'
    },
    {
      name: 'DUO BAND',
      icon: '🎤',
      description: 'A perfect combination of two talented musicians creating a wonderful musical experience.'
    },
    {
      name: '3 PIECE BAND',
      icon: '🥁',
      description: 'Enjoy live music with vocals, guitar and drums for an energetic celebration.'
    },
    {
      name: 'CONCERT BAND',
      icon: '🎶',
      description: 'Experience powerful live performances with a complete band and unforgettable energy.'
    }
  ];

}


