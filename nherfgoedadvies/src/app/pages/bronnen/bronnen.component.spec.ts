import { ComponentFixture, TestBed } from '@angular/core/testing';

import { bronnenComponent } from './bronnen.component';

describe('MenuComponent', () => {
  let component: bronnenComponent;
  let fixture: ComponentFixture<bronnenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [bronnenComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(bronnenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
