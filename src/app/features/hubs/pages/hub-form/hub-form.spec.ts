import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HubForm } from './hub-form';

describe('HubForm', () => {
  let component: HubForm;
  let fixture: ComponentFixture<HubForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HubForm],
    }).compileComponents();

    fixture = TestBed.createComponent(HubForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
