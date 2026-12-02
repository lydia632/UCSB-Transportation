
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
    {
      type: 'link',
      label: 'Phase 1: Retime Line 11',
      href: `${PAPER}#phase-1`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Phase 2: Pilot Campus Shuttle',
      href: `${PAPER}#phase-2`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: 'Phase 3: Build a Student-Run Shuttle System',
      href: `${PAPER}#phase-3`,
      className: 'sidebar-subheading',
    },

    // Case Studies
    {
      type: 'link',
      label: 'Case Studies',
      href: `${PAPER}#case-studies`,
    },
    {
      type: 'link',
      label: '1. UC Irvine',
      href: `${PAPER}#uc-irvine`,
      className: 'sidebar-subheading',
    },
    {
      type: 'link',
      label: '2. UC Davis',
      href: `${PAPER}#uc-davis`,
      className: 'sidebar-subheading',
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
