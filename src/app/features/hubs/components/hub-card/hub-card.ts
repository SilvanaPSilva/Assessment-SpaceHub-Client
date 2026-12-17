import { Component, input, output } from '@angular/core';
import { Hub } from '../../models/hub.model';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';


@Component({
  imports: [RouterLink, MatCardModule, MatButtonModule],
  selector: 'app-hub-card',
  styleUrl: './hub-card.css',
  templateUrl: './hub-card.html',
})

export class HubCard {
  hub = input.required<Hub>();
  readonly selected = input(false)
  readonly stepperMode = input(false)
  hubSelected = output<string>();
}
