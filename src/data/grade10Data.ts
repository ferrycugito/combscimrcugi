import { TopicModule } from '../types';
import { GRADE_10_BIOLOGY_TOPICS } from './grade10Biology';
import { GRADE_10_CHEMISTRY_TOPICS } from './grade10Chemistry';
import { GRADE_10_PHYSICS_TOPICS } from './grade10Physics';

export const GRADE_10_TOPICS: TopicModule[] = [
  ...GRADE_10_BIOLOGY_TOPICS,
  ...GRADE_10_CHEMISTRY_TOPICS,
  ...GRADE_10_PHYSICS_TOPICS,
];
