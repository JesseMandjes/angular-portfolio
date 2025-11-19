import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErfgoedComponent } from './erfgoed.component';

describe('MenuComponent', () => {
  let component: ErfgoedComponent;
  let fixture: ComponentFixture<ErfgoedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ErfgoedComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ErfgoedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
