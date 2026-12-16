import { Component, inject } from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';

import { HubService } from '../../services/hub.service';
import { HubCard } from '../../components/hub-card/hub-card';
import { withLoadState } from '../../../../shared/load-state';

import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [HubCard, RouterLink, MatButtonModule],
  selector: 'app-hub-list',
  styleUrl: './hub-list.css',
  templateUrl: './hub-list.html',
})

export class HubList {
  private hubService = inject(HubService);
  
  state = toSignal(withLoadState(this.hubService.getAllHubs()), { requireSync: true });
}
