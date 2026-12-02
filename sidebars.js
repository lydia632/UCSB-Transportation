
// @ts-check

const PAPER = '/paper/ucsb-transportation';

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'ucsb-transportation',
      label: 'UCSB Transportation White Paper',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {
      type: 'link',
      label: 'Introduction',
      href: `${PAPER}#introduction`,
    },
    {
      type: 'link',
      label: 'Background Information and Context',
      href: `${PAPER}#background`,
    },
    {
      type: 'link',
      label: 'Problem Statement',
      href: `${PAPER}#problem`,
    },

    // Survey Methods and Results
    {
      type: 'link',
      label: 'Survey Methods and Results',
      href: `${PAPER}#survey`,
    },
    {
      type: 'link',
      label: 'Methods',
      href: `${PAPER}#methods`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Responders’ demographic',
      href: `${PAPER}#responders-demographic`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Problems riders face',
      href: `${PAPER}#problems-riders-face`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Improvements students demand',
      href: `${PAPER}#improvements-students-demand`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Willingness to support',
      href: `${PAPER}#willingness-to-support`,
      className: 'sidebar-subheading',
    },

    // Ridership Data
    {
      type: 'link',
      label: 'Ridership Data',
      href: `${PAPER}#ridership`,
    },

    // Solutions
    {
      type: 'link',
      label: 'Solutions',
      href: `${PAPER}#solutions`,
    },

    // Phase 1
    {
      type: 'link',
      label: 'Phase 1: Retime Line 11',
      href: `${PAPER}#phase-1`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Aligning Bus Arrivals with UCSB Class Schedules',
      href: `${PAPER}#aligning-bus-arrivals`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Proposed Schedule Adjustment',
      href: `${PAPER}#proposed-schedule-adjustment`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Importance of the Arrival Time',
      href: `${PAPER}#importance-of-arrival-time`,
      className: 'sidebar-sub-subheading',
    },

    // Phase 2
    {
      type: 'link',
      label: 'Phase 2: Pilot Campus Shuttle',
      href: `${PAPER}#phase-2`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Pilot Shuttle Program',
      href: `${PAPER}#pilot-shuttle-program`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: "Route Planning Based on Class Schedules and Students' Demand",
      href: `${PAPER}#route-planning`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Performance Evaluation and Future Adjustments',
      href: `${PAPER}#performance-evaluation`,
      className: 'sidebar-sub-subheading',
    },

    // Phase 3
    {
      type: 'link',
      label: 'Phase 3: Build a Student-Run Shuttle System',
      href: `${PAPER}#phase-3`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Campus Shuttle Routes and Connectivity',
      href: `${PAPER}#shuttle-routes`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Real-Time Shuttle Tracking and Information',
      href: `${PAPER}#real-time-tracking`,
      className: 'sidebar-sub-subheading',
    },

    // Case Studies
    {
      type: 'link',
      label: 'Case Studies',
      href: `${PAPER}#case-studies`,
    },

    // UC Irvine
    {
      type: 'link',
      label: '1. UC Irvine',
      href: `${PAPER}#uc-irvine`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Student run shuttle operations (Anteater Express model)',
      href: `${PAPER}#student-run-operations`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Student Employment and Direct Feedback',
      href: `${PAPER}#student-employment`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Addressing Behavioral Barriers',
      href: `${PAPER}#behavioral-barriers`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Integrated Real-time Feedback',
      href: `${PAPER}#integrated-feedback`,
      className: 'sidebar-sub-subheading',
    },

    // UC Davis
    {
      type: 'link',
      label: '2. UC Davis',
      href: `${PAPER}#uc-davis`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Long Term Student Operation is Possible',
      href: `${PAPER}#long-term-operation`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'Capacity Solutions for Crowded Lines',
      href: `${PAPER}#capacity-solutions`,
      className: 'sidebar-sub-subheading',
    },
    {
      type: 'link',
      label: 'City Partnerships',
      href: `${PAPER}#city-partnerships`,
      className: 'sidebar-sub-subheading',
    },

    // Financial Logistics
    {
      type: 'link',
      label: 'Financial Logistics',
      href: `${PAPER}#financial`,
    },
    {
      type: 'link',
      label: 'Potential Solutions to Budget Constraints',
      href: `${PAPER}#budget-constraints`,
      className: 'sidebar-subheading',
    },

    // Conclusion
    {
      type: 'link',
      label: 'Conclusion',
      href: `${PAPER}#conclusion`,
    },

    // Appendices
    {
      type: 'link',
      label: 'Appendix A: References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
    {
      type: 'link',
      label: 'Appendix B: Survey Questionnaire',
      href: `${PAPER}#appendix-b`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
