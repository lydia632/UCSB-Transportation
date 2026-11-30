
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
    {
      type: 'link',
      label: 'Survey Methods and Results',
      href: `${PAPER}#survey`,
    },
    {
      type: 'link',
      label: 'Ridership Data',
      href: `${PAPER}#ridership`,
    },
    {
      type: 'link',
      label: 'Solutions',
      href: `${PAPER}#solutions`,
    },
    {
      type: 'link',
      label: 'Case Studies',
      href: `${PAPER}#case-studies`,
    },
    {
      type: 'link',
      label: 'Financial Logistics',
      href: `${PAPER}#financial`,
    },
    {
      type: 'link',
      label: 'Conclusion',
      href: `${PAPER}#conclusion`,
    },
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
