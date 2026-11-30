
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
      label: '1. Introduction',
      href: `${PAPER}#introduction`,
    },
    {
      type: 'link',
      label: '2. Background Information and Context',
      href: `${PAPER}#background`,
    },
    {
      type: 'link',
      label: '3. Problem Statement',
      href: `${PAPER}#problem`,
    },
    {
      type: 'link',
      label: '4. Survey Methods and Results',
      href: `${PAPER}#survey`,
    },
    {
      type: 'link',
      label: '5. Ridership Data',
      href: `${PAPER}#ridership`,
    },
    {
      type: 'link',
      label: '6. Solutions',
      href: `${PAPER}#solutions`,
    },
    {
      type: 'link',
      label: '7. Case Studies',
      href: `${PAPER}#case-studies`,
    },
    {
      type: 'link',
      label: '8. Financial Logistics',
      href: `${PAPER}#financial`,
    },
    {
      type: 'link',
      label: '9. Conclusion',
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
