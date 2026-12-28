import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Jenith } from './jenith';

describe('Jenith', () => {
  let component: Jenith;
  let fixture: ComponentFixture<Jenith>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jenith]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Jenith);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
