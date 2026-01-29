import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';

import { ProjectsDashboardStateModule } from './dashboard/dashboard.module';
import { ProjectsTutorialsStateModule } from './tutorials/tutorials.module';
import { ProjectsPortfolioStateModule } from './portfolio/portfolio.module';
import { ProjectsGroupsStateModule } from './groups/groups.module';
import { ProjectsOutcomesStateModule } from './outcomes/outcomes.module';
import { ProjectsIndexStateModule } from './index/index.module';

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule,
    ProjectsIndexStateModule,
    ProjectsDashboardStateModule,
    ProjectsTutorialsStateModule,
    ProjectsPortfolioStateModule,
    ProjectsGroupsStateModule,
    ProjectsOutcomesStateModule,
  ],
})
export class ProjectsStatesModule {}
