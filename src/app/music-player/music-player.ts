


import { Component } from '@angular/core';

@Component({
  selector: 'app-music-player',
  standalone: true,
  imports: [],
  templateUrl: './music-player.html',
  styleUrl: './music-player.css'
})
export class MusicPlayer {

  isPlaying = false;

  toggleMusic() {
    this.isPlaying = !this.isPlaying;
  }

}
