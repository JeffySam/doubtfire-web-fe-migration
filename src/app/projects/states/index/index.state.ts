import { StateDeclaration } from '@uirouter/core';
import { ProjectsIndexStateComponent } from './index.component';

export const projectsIndexState: StateDeclaration = {
  name: 'projects.index',
  url: '/projects/:projectId',
  abstract: true,
  component: ProjectsIndexStateComponent,
  data: {
    pageTitle: '_Home_',
    roleWhitelist: ['Student', 'Tutor', 'Convenor', 'Admin', 'Auditor'],
  },
};
