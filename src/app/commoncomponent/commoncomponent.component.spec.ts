import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommoncomponentComponent } from './commoncomponent.component';

describe('CommoncomponentComponent', () => {
  let component: CommoncomponentComponent;
  let fixture: ComponentFixture<CommoncomponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommoncomponentComponent]
    });
    fixture = TestBed.createComponent(CommoncomponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
