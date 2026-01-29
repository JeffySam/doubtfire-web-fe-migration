import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';

import { ProjectsIndexStateComponent } from './index.component';
import { projectsIndexState } from './index.state';

@NgModule({
  declarations: [ProjectsIndexStateComponent],
  imports: [
    CommonModule,
    UIRouterModule.forChild({ states: [projectsIndexState] }),
  ],
})
export class ProjectsIndexStateModule {}
