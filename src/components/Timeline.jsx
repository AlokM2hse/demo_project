import React from 'react';
import TimelineEntry from './TimelineEntry';

const timelineData = [
  {
    year: '2020',
    title: 'The Beginning of M2HSE',
    description:
      'M2HSE was founded in 2020 with a clear mission: make accredited qualifications more accessible and affordable. In response to the global shift to remote learning, we quickly adapted to offer flexible, online learning experiences. Our approach combined industry relevance with learner convenience, setting the foundation for future growth. From day one, our focus was on closing the skills gap in health, safety, and construction by offering guided, supported qualifications led by experts. Even in uncertain times, our team prioritized learner success, compliance, and empowerment—marking the start of a journey to transform professional development across the UK.',
  },
  {
    year: '2021',
    title: 'Expanding Our Expertise',
    description:
      'In 2021, M2HSE focused on scaling with quality and care. We expanded our team with highly qualified assessors, including MCIOB and CMIOSH professionals, to ensure every learner received expert guidance. As enrollments increased, we refined our internal quality assurance, streamlined learner onboarding, and added dedicated support specialists. These changes enhanced learner experiences and positioned us for sustained, scalable success. Our course offerings grew, and learners responded positively to our tailored, accessible training approach. By staying committed to our values of excellence and support, M2HSE took a major step toward becoming a trusted training partner in the vocational education sector.',
  },
  {
    year: '2022',
    title: 'Innovating for Scale',
    description:
      'With our learner base growing rapidly in 2022, M2HSE implemented major infrastructure improvements to maintain our high standards. We adopted automation tools to streamline enrollments, submissions, and feedback while launching new vocational qualifications tailored to real-world demands. Our learning management system became smarter, offering personalised learner journeys and faster assessor feedback. These innovations helped us manage greater volume without sacrificing quality. Our focus on human connection remained strong, with assessors continuing to provide direct, timely support. The result: a scalable, tech-enhanced system that made quality training more efficient and accessible to working professionals across the construction and HSE sectors.',
  },
  {
    year: '2023',
    title: 'Accreditation and Industry Recognition',
    description:
      'By 2023, M2HSE had earned national recognition as a credible, learner-focused training provider. We secured key partnerships with leading accreditation bodies and were endorsed by industry professionals who trusted our process and outcomes. Our learners experienced exceptional pass rates, and employers began seeking out M2HSE-qualified professionals. We enhanced our systems with more data-driven support, helping us track learner progress and adjust in real time. Feedback loops became essential, and our programs evolved with industry needs. This year solidified our reputation for quality, adaptability, and integrity—further positioning us as a preferred partner for both learners and construction-sector organisations alike.',
  },
  {
    year: '2024',
    title: 'Learner-Centric Revolution',
    description:
      '2024 was all about putting the learner first. M2HSE launched AI-driven support tools, live chat tutoring, and a mobile-first experience that allowed learners to study and submit from anywhere. We introduced CPD-certified micro-courses for quick upskilling and custom pathways for career transitions. Our commitment to accessibility extended to guided onboarding, flexible payments, and multilingual support. These changes gave learners more control and confidence. Employers took notice, often choosing M2HSE graduates for leadership roles. This year was a leap forward in making compliance-based learning not just mandatory—but meaningful, empowering, and integrated with each learner’s long-term professional development goals.',
  },
  {
    year: '2025',
    title: 'Driving Industry Change',
    description:
      'In 2025, M2HSE became more than a training provider—we became a catalyst for change in vocational education. We launched a career-matching platform that connects graduates with vetted employers. Our advisory board, now featuring voices from top construction and health and safety firms, keeps our curriculum current and future-ready. We’re actively shaping national training standards and collaborating with government and industry partners. With thousands of learners served and exceptional satisfaction rates, M2HSE is not just meeting industry demands—we’re influencing them. This year marks our transformation into a driver of progress across the professional qualification and compliance-based training landscape.',
  },
];


const Timeline = () => {
  return (
    <div className="bg-light-bg font-sans">
      <div className="timeline-wrapper w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        {timelineData.map((item, index) => (
          <TimelineEntry
            key={item.year}
            {...item}
            isLeft={index % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
};

export default Timeline;