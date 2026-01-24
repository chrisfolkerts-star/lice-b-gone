import type { ReviewConfig, AggregateReviewConfig } from '../types';

export const aggregateReview: AggregateReviewConfig = {
  ratingValue: 4.9,
  reviewCount: 1250,
};

export const reviews: ReviewConfig[] = [
  {
    name: 'Dr. Sarah Jenkins',
    title: 'Pediatrician',
    rating: 5,
    text: 'Lice B Gone is the gold standard for my clinic. Parents are often terrified of harsh chemicals, and being able to recommend a 100% non-toxic enzymatic solution that actually works in one go is invaluable. I\'ve recommended it for over 15 years.',
    date: '2025-12-15',
  },
  {
    name: 'Mike Thompson',
    title: 'School Nurse, Lincoln Heights District',
    rating: 5,
    text: 'The institutional gallons have transformed how we handle outbreaks. It\'s cost-effective and, most importantly, safe for all the kids in our care. We\'ve seen a massive reduction in recurring cases since switching from pesticide treatments.',
    date: '2025-11-28',
  },
  {
    name: 'Jennifer L.',
    title: 'Verified Parent',
    rating: 5,
    text: 'After 3 rounds of drugstore chemical shampoos failed, I was desperate. Lice B Gone worked in 30 minutes. The enzymes really do dissolve the nit glue. Truly a miraculous product! I wish I had found this sooner.',
    date: '2025-10-10',
  },
  {
    name: 'Robert H.',
    title: 'Father of Three',
    rating: 4,
    text: 'Extremely effective. We used the Family Size for our three kids and it cleared everything up. The spray pump is very precise. Much better value than the expensive prescription options our doctor initially recommended.',
    date: '2025-09-22',
  },
  {
    name: 'Maria Rodriguez',
    title: 'Director of Nursing, Senior Care Facility',
    rating: 5,
    text: 'Safety is our priority in elderly care. This enzymatic formula is the only treatment we authorize. It\'s gentle on sensitive skin while being incredibly tough on lice. 25 years of proven results speak for themselves.',
    date: '2025-08-14',
  },
];
