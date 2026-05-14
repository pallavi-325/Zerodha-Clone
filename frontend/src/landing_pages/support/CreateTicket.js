import React, { useState } from 'react';

const accordionSections = [
  {
    id: 'account-opening',
    title: 'Account Opening',
    icon: 'fa fa-plus',
    content: [
      'How do I open a Zerodha account?',
      'What documents are required to open an account?',
      'How long does it take to open an account?',
      'Can I open an account online?',
      'What is the minimum balance required?',
    ],
  },
  {
    id: 'zerodha-account',
    title: 'Your Zerodha Account',
    icon: 'fa fa-user',
    content: [
      'How do I update my personal details?',
      'How do I change my password?',
      'How do I view my account statement?',
      'How do I update my bank account details?',
      'How do I activate segments (F&O, Commodity, Currency)?',
    ],
  },
  {
    id: 'kite',
    title: 'Kite',
    icon: 'fa fa-line-chart',
    content: [
      'How do I place an order on Kite?',
      'How do I view my positions?',
      'How do I access charts and market data?',
      'How do I set up alerts?',
      'How do I use the Kite mobile app?',
    ],
  },
  {
    id: 'funds',
    title: 'Funds',
    icon: 'fa fa-inr',
    content: [
      'How do I add funds to my account?',
      'How do I withdraw funds?',
      'What are the fund transfer timings?',
      'How long does it take for funds to reflect?',
      'What payment methods are available?',
    ],
  },
  {
    id: 'console',
    title: 'Console',
    icon: 'fa fa-dashboard',
    content: [
      'How do I access Console?',
      'What reports are available on Console?',
      'How do I view my P&L statement?',
      'How do I download tax reports?',
      'How do I view my holdings?',
    ],
  },
  {
    id: 'coin',
    title: 'Coin',
    icon: 'fa fa-refresh',
    content: [
      'How do I invest in mutual funds through Coin?',
      'What are the charges for investing in mutual funds?',
      'How do I view my mutual fund portfolio?',
      'How do I redeem mutual funds?',
      'What is the minimum investment amount?',
    ],
  },
];

const highlightedLinks = [
  {
    text: 'Open Pending Orders on Kite [Resolved]',
    href: '#',
  },
  {
    text: 'Latest Intraday leverages and Square-off timings',
    href: '#',
  },
];

const quickLinks = [
  'Track account opening',
  'Track segment activation',
  'Intraday margins',
  'Kite user manual',
  'Learn how to create a ticket',
];

function CreateTicket() {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="container mt-4 mb-5" style={{ maxWidth: '1200px', paddingLeft: '15px', paddingRight: '15px' }}>
      <div className="row g-4">
        {/* Left Column - Accordion Sections */}
        <div className="col-lg-8 col-md-12">
          <div className="accordion" id="supportAccordion">
            {accordionSections.map((section, index) => (
              <div
                key={section.id}
                className="accordion-item border rounded mb-2"
                style={{
                  backgroundColor: '#f8f9fa',
                  borderColor: '#dee2e6',
                }}
              >
                <button
                  className="d-flex align-items-center w-100"
                  type="button"
                  onClick={() => toggleAccordion(section.id)}
                  aria-expanded={openAccordion === section.id}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    boxShadow: 'none',
                    cursor: 'pointer',
                    padding: '14px 16px',
                  }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '36px',
                      height: '36px',
                      backgroundColor: '#1f7ae0',
                      color: 'white',
                      flexShrink: 0,
                      marginRight: '12px',
                    }}
                  >
                    <i className={section.icon} style={{ fontSize: '14px' }}></i>
                  </div>
                  <span className="flex-grow-1 text-start fw-medium" style={{ fontSize: '15px' }}>
                    {section.title}
                  </span>
                  <i
                    className="fa fa-chevron-down"
                    style={{
                      transform: openAccordion === section.id ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      fontSize: '12px',
                      marginLeft: '8px',
                    }}
                  ></i>
                </button>
                {openAccordion === section.id && (
                  <div
                    className="accordion-collapse collapse show"
                    style={{ backgroundColor: 'white' }}
                  >
                    <div className="accordion-body" style={{ padding: '16px 16px 16px 64px' }}>
                      <ul className="list-unstyled mb-0">
                        {section.content.map((item, idx) => (
                          <li key={idx} style={{ marginBottom: '8px' }}>
                            <a
                              href="#"
                              className="text-decoration-none text-primary"
                              style={{ fontSize: '14px' }}
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="col-lg-4 col-md-12">
          {/* Highlighted Information Section */}
          <div
            className="rounded mb-3"
            style={{
              backgroundColor: '#fff3cd',
              border: '1px solid #ffc107',
              padding: '16px',
            }}
          >
            <ul className="list-unstyled mb-0">
              {highlightedLinks.map((link, idx) => (
                <li key={idx} style={{ marginBottom: idx === 0 ? '8px' : '0' }}>
                  <a
                    href={link.href}
                    className="text-decoration-none text-primary fw-medium"
                    style={{ fontSize: '14px' }}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Section */}
          <div className="bg-white rounded border" style={{ padding: '16px' }}>
            <h6 className="fw-bold mb-3" style={{ fontSize: '15px', marginBottom: '12px' }}>Quick links</h6>
            <ol className="mb-0" style={{ paddingLeft: '20px', marginBottom: '0' }}>
              {quickLinks.map((link, idx) => (
                <li key={idx} style={{ marginBottom: '8px', fontSize: '14px' }}>
                  <a
                    href="#"
                    className="text-decoration-none text-primary"
                    style={{ fontSize: '14px' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
