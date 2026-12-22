import { TopicModule } from '../types';
import { GRADE_9_BIOLOGY_TOPICS } from './grade9Biology';
import { GRADE_9_CHEMISTRY_TOPICS } from './grade9Chemistry';
import { GRADE_9_PHYSICS_TOPICS } from './grade9Physics';

export const GRADE_9_TOPICS: TopicModule[] = [
  ...GRADE_9_BIOLOGY_TOPICS,
  ...GRADE_9_CHEMISTRY_TOPICS,
  ...GRADE_9_PHYSICS_TOPICS,
];
