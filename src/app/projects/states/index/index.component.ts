import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { ProjectService } from '../../../api/services/project.service';
import { GlobalStateService } from '../projects/states/index/global-state.service';
import { AlertService } from '../../../common/services/alert.service';

@Component({
  selector: 'app-projects-index-state',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss'],
})
export class ProjectsIndexStateComponent implements OnInit, OnDestroy {
  project: any;
  unit: any;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService,
    private globalStateService: GlobalStateService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    // Get projectId from route parameters
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const projectId = +params['projectId'];

      if (!projectId) {
        this.router.navigate(['/home']);
        return;
      }

      this.loadProject(projectId);
    });
  }

  private loadProject(projectId: number): void {
    this.globalStateService.onLoad(() => {
      // Load in project with cache query behavior
      this.projectService
        .get(projectId, {
          // Ensure that we cache queries here... so that we get any projects we are in
          // even when we are also teaching that unit
          cacheBehaviourOnGet: 'cacheQuery',
          mappingCompleteCallback: (project: any) => {
            // Wait for the project mapping to complete - ensuring unit details are loaded
            this.unit = project.unit;
          },
        })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (project) => {
            // Broadcast change in project
            this.project = project;

            // Set unit if tasks are fully loaded
            if (
              project.unit.taskDefinitions.length > 0 &&
              project.tasks.length === project.unit.taskDefinitions.length
            ) {
              this.unit = project.unit;
            }

            this.globalStateService.setView('PROJECT', this.project);
          },
          error: (failure) => {
            this.alertService.error('Error loading project: ' + failure, 8000);
            this.router.navigate(['/home']);
          },
        });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
