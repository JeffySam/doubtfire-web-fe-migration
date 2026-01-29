import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({ states: [] }),
  ],
})
export class ProjectsTutorialsStateModule {}
