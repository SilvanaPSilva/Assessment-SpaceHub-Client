import { Component, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { HubService } from '../../services/hub.service';
import { HubCard } from '../../components/hub-card/hub-card';
import { withLoadState } from '../../../../shared/load-state';

@Component({
  imports: [HubCard],
  selector: 'app-hub-list',
  styleUrl: './hub-list.css',
  templateUrl: './hub-list.html',
})

export class HubList {
  private hubService = inject(HubService);

  readonly selectedHubId = input<string | null>(null);
  readonly stepperMode = input(false);
  hubSelected = output<string>();

  state = toSignal(withLoadState(this.hubService.getAllHubs()), { requireSync: true });
}
