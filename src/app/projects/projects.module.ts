import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectsStatesModule } from './states/states';
import { ProjectOutcomeAlignmentModule } from './project-outcome-alignment/project-outcome-alignment.module';
import { ProjectProgressDashboardModule } from './project-progress-dashboard/project-progress-dashboard.module';

@NgModule({
  imports: [
    CommonModule,
    ProjectsStatesModule,
    ProjectOutcomeAlignmentModule,
    ProjectProgressDashboardModule,
  ],
})
export class ProjectsModule {}
