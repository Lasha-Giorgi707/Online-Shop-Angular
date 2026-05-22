import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Xelsawyo } from './xelsawyo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('less12');

  constructor(public service:  Xelsawyo) {
    service.loaderManqana.subscribe( (data:any) => {
     this.chartuli.set(data)
    } )

  }

  chartuli = signal<boolean>(false)

}
