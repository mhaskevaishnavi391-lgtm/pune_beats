import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Artists } from './artist';

describe('Artists', () => {
  let component: Artists;
  let fixture: ComponentFixture<Artists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Artists],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Artists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
