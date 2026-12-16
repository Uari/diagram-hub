import type React from 'react';
import type { CourseManifest, CourseModule, ReferenceItem } from '@diagram-hub/shared';

export interface CoursePlugin {
  manifest: CourseManifest;
  modules: CourseModule[];
  references: ReferenceItem[];
  LabComponent?: React.FC;
}
