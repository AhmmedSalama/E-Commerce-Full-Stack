import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverviewService } from '../../core/services/overview-service';
import { IOverview } from '../../core/model/overview.model';

@Component({
  selector: 'app-overview-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview-list.html',
  styleUrl: './overview-list.css'
})
export class OverviewList implements OnInit {
  overviews: IOverview[] = [];
  isLoading = true;

  constructor(private overviewService: OverviewService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadOverviews(); }

  loadOverviews() {
    this.isLoading = true;
    this.overviewService.getAllOverviews().subscribe({
      next: (res) => { this.overviews = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  approve(id: string, isApproved: boolean) {
    this.overviewService.approveOverview(id, isApproved).subscribe({
      next: () => { this.loadOverviews(); }
    });
  }

  deleteOverview(id: string) {
    if (!confirm('Are you sure?')) return;
    this.overviewService.deleteOverview(id).subscribe({
      next: () => { this.loadOverviews(); }
    });
  }
}
