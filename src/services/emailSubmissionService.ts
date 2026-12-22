import { StudentSubmission } from '../types';

export const TEACHER_EMAIL = 'ferrycugito@gmail.com';
export const SUBMISSION_SUBJECT_TAG = '[IGCSE Submission]';

export const formatSubmissionEmailText = (submission: StudentSubmission): string => {
  const lines: string[] = [
    "Mr. Ferry's IGCSE Combined Science (0653) — Student Submission",
    '================================================================',
    `Student Name: ${submission.studentName}`,
    `Grade Level:  Grade ${submission.grade}`,
    ...(submission.studentEmail ? [`Student Email: ${submission.studentEmail}`] : []),
    `Assignment:   ${submission.topicTitle}`,
    `Submitted At: ${submission.submittedAt}`,
    '',
    'SCORE BREAKDOWN',
    '---------------',
    `MCQ Score:         ${submission.scoreMcq ? `${submission.scoreMcq.score} / ${submission.scoreMcq.total}` : 'N/A'}`,
    `Fill-In Score:     ${submission.scoreFillIn ? `${submission.scoreFillIn.score} / ${submission.scoreFillIn.total}` : 'N/A'}`,
    `Crossword Score:   ${submission.scoreCrossword ? `${submission.scoreCrossword.score} / ${submission.scoreCrossword.total}` : 'N/A'}`,
    `Word Search Score: ${submission.scoreWordSearch ? `${submission.scoreWordSearch.score} / ${submission.scoreWordSearch.total}` : 'N/A'}`,
    ...(submission.totalScore
      ? [`Combined Total:    ${submission.totalScore.score} / ${submission.totalScore.total}`]
      : []),
    ''
  ];

  if (submission.teacherFeedback) {
    lines.push('STUDENT NOTES / COMMENTS', '------------------------', submission.teacherFeedback, '');
  }

  if (submission.structuredAnswers && Object.keys(submission.structuredAnswers).length > 0) {
    lines.push('STRUCTURED THEORY RESPONSES', '---------------------------');
    Object.entries(submission.structuredAnswers).forEach(([k, v]) => {
      lines.push(`[${k}]: ${v || '(No answer provided)'}`);
    });
    lines.push('');
  }

  return lines.join('\n');
};

export const buildMailtoHref = (submission: StudentSubmission): string => {
  const subject = `${SUBMISSION_SUBJECT_TAG} ${submission.topicTitle} - ${submission.studentName} (Grade ${submission.grade})`;
  const body = formatSubmissionEmailText(submission);
  return `mailto:${TEACHER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const buildFeedbackMailtoHref = (
  submission: StudentSubmission,
  recipientEmail: string,
  overrideGrade?: string,
  overrideFeedback?: string
): string => {
  const subject = `[IGCSE Graded Feedback] ${submission.topicTitle} - ${submission.studentName}`;
  const totalStr = submission.totalScore
    ? `${submission.totalScore.score} / ${submission.totalScore.total}`
    : 'N/A';

  const body = [
    `Hello ${submission.studentName},`,
    '',
    `Mr. Ferry has reviewed your IGCSE Combined Science submission for "${submission.topicTitle}".`,
    '',
    `Assigned Grade: ${overrideGrade ?? submission.teacherGrade ?? 'Reviewed'}`,
    `Recorded Score: ${totalStr}`,
    `Teacher Feedback: ${overrideFeedback ?? submission.teacherFeedback ?? 'Well done — keep up the good work!'}`,
    '',
    'Submitted Breakdown:',
    `- MCQ: ${submission.scoreMcq ? `${submission.scoreMcq.score}/${submission.scoreMcq.total}` : 'N/A'}`,
    `- Fill-In: ${submission.scoreFillIn ? `${submission.scoreFillIn.score}/${submission.scoreFillIn.total}` : 'N/A'}`,
    `- Crossword: ${submission.scoreCrossword ? `${submission.scoreCrossword.score}/${submission.scoreCrossword.total}` : 'N/A'}`,
    `- Word Search: ${submission.scoreWordSearch ? `${submission.scoreWordSearch.score}/${submission.scoreWordSearch.total}` : 'N/A'}`,
    '',
    'Regards,',
    `Mr. Ferry (${TEACHER_EMAIL})`
  ].join('\n');

  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
