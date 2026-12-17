export const contactData = {
  eyebrow: 'Contact',
  title: 'Get in Touch',
  subtitle:
    'Reach out for software developer or Python full stack developer opportunities.',
  name: 'Aphriam C Benoraj',
  email: 'aphriam07@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aphriam/',
  github: 'https://github.com/aphriamcbenoraj',
  detailsTitle: 'Contact Details',
  detailsDescription:
    'Connect directly via email or professional profiles, or send a message using the form.',
  labels: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    notConfigured: 'Placeholder — update in src/data/contact.js',
  },
  form: {
    fields: {
      name: 'Your Name',
      email: 'Email Address',
      subject: 'Subject',
      message: 'Message',
    },
    submitLabel: 'Send Message',
    sendingLabel: 'Sending...',
    successMessage:
      'Thank you for reaching out. Your message has been sent successfully.',
    missingEndpointError:
      'Contact form endpoint is not configured yet. Set VITE_FORM_ENDPOINT in your .env file.',
    networkError:
      'Unable to send message right now. Please try again later or reach out directly via email.',
  },
};
