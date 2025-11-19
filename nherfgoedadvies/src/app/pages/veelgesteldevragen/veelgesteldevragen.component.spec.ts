import { ComponentFixture, TestBed } from '@angular/core/testing';

import { veelgesteldevragenComponent } from './veelgesteldevragen.component';

describe('MenuComponent', () => {
  let component: veelgesteldevragenComponent;
  let fixture: ComponentFixture<veelgesteldevragenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [veelgesteldevragenComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(veelgesteldevragenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
