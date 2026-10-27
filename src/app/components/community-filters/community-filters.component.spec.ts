import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityFiltersComponent } from './community-filters.component';

describe('CommunityFiltersComponent', () => {
  let component: CommunityFiltersComponent;
  let fixture: ComponentFixture<CommunityFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityFiltersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityFiltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
