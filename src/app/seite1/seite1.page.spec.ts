import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Seite1Page } from './seite1.page';

describe('Seite1Page', () => {
  let component: Seite1Page;
  let fixture: ComponentFixture<Seite1Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Seite1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
