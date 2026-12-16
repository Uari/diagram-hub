import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import modulesData from './modules.json';
import referencesData from './references.json';
import { QuantLab } from './QuantLab';

export const quantCourse: CoursePlugin = {
  manifest: getCourseManifest('quant')!,
  modules: modulesData as CourseModule[],
  references: referencesData as ReferenceItem[],
  LabComponent: QuantLab
};
