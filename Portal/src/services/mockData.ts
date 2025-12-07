import { Survey } from '@/types/survey';

export const mockSurvey: Survey = {
  id: 'survey-1',
  title: 'Customer Satisfaction Survey',
  description: 'Help us improve our products and services by sharing your feedback.',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  questions: [
    {
      id: 'q1',
      type: 'single_choice',
      title: 'How did you hear about us?',
      required: true,
      options: [
        { id: 'o1', label: 'Search Engine', value: 'search' },
        { id: 'o2', label: 'Social Media', value: 'social' },
        { id: 'o3', label: 'Friend Referral', value: 'referral' },
        { id: 'o4', label: 'Advertisement', value: 'ad' },
        { id: 'o5', label: 'Other', value: 'other' },
      ],
    },
    {
      id: 'q2',
      type: 'multiple_choice',
      title: 'Which of our products have you used? (Select all that apply)',
      required: true,
      options: [
        { id: 'p1', label: 'Product A', value: 'product_a' },
        { id: 'p2', label: 'Product B', value: 'product_b' },
        { id: 'p3', label: 'Product C', value: 'product_c' },
        { id: 'p4', label: 'Product D', value: 'product_d' },
      ],
    },
    {
      id: 'q3',
      type: 'rating',
      title: 'How would you rate our overall service?',
      required: true,
      minValue: 1,
      maxValue: 5,
    },
    {
      id: 'q4',
      type: 'nps',
      title: 'How likely are you to recommend us to a friend or colleague?',
      required: true,
      minValue: 0,
      maxValue: 10,
      minLabel: 'Not at all likely',
      maxLabel: 'Extremely likely',
    },
    {
      id: 'q5',
      type: 'matrix',
      title: 'Please rate the following aspects of our service:',
      required: true,
      matrixRows: [
        { id: 'r1', label: 'Product Quality' },
        { id: 'r2', label: 'Customer Support' },
        { id: 'r3', label: 'Value for Money' },
        { id: 'r4', label: 'Delivery Speed' },
      ],
      matrixColumns: [
        { id: 'c1', label: 'Poor', value: '1' },
        { id: 'c2', label: 'Fair', value: '2' },
        { id: 'c3', label: 'Good', value: '3' },
        { id: 'c4', label: 'Very Good', value: '4' },
        { id: 'c5', label: 'Excellent', value: '5' },
      ],
    },
    {
      id: 'q6',
      type: 'ranking',
      title: 'Please rank these features by importance (drag to reorder):',
      required: true,
      options: [
        { id: 'f1', label: 'Price', value: 'price' },
        { id: 'f2', label: 'Quality', value: 'quality' },
        { id: 'f3', label: 'Speed', value: 'speed' },
        { id: 'f4', label: 'Support', value: 'support' },
      ],
    },
    {
      id: 'q7',
      type: 'slider',
      title: 'How satisfied are you with our pricing?',
      required: false,
      minValue: 0,
      maxValue: 100,
      step: 1,
      minLabel: 'Very Unsatisfied',
      maxLabel: 'Very Satisfied',
    },
    {
      id: 'q8',
      type: 'date',
      title: 'When did you first start using our product?',
      required: false,
    },
    {
      id: 'q9',
      type: 'text',
      title: 'What is your company name?',
      required: false,
      placeholder: 'Enter your company name',
    },
    {
      id: 'q10',
      type: 'textarea',
      title: 'Any additional comments or suggestions?',
      required: false,
      placeholder: 'Share your thoughts with us...',
    },
    {
      id: 'q11',
      type: 'file_upload',
      title: 'Upload any relevant documents (optional)',
      required: false,
      maxFiles: 3,
      acceptedFileTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    },
  ],
};

export const fetchSurvey = async (surveyId: string): Promise<Survey> => {
  // Mock API call - replace with actual backend call
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockSurvey;
};

export const submitSurveyResponse = async (
  surveyId: string,
  answers: Record<string, unknown>
): Promise<void> => {
  // Mock API call - replace with actual backend call
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('Survey submitted:', { surveyId, answers });
};
