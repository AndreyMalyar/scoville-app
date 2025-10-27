import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalSpecificationsComponent } from './technical-specifications.component';

describe('TechnicalSpecificationsComponent', () => {
  let component: TechnicalSpecificationsComponent;
  let fixture: ComponentFixture<TechnicalSpecificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicalSpecificationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalSpecificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
