import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HubDetails } from './hub-details';

describe('HubDetails', () => {
  let component: HubDetails;
  let fixture: ComponentFixture<HubDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HubDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(HubDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
