import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigatorcomponentComponent } from './navigatorcomponent.component';

describe('NavigatorcomponentComponent', () => {
  let component: NavigatorcomponentComponent;
  let fixture: ComponentFixture<NavigatorcomponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavigatorcomponentComponent]
    });
    fixture = TestBed.createComponent(NavigatorcomponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
