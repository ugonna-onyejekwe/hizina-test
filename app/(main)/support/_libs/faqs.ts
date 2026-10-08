export type FaqItem = { question: string; answer: string };

export type FaqGroup = { title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "General",
    items: [
      {
        question: "How can I get help with an issue?",
        answer:
          "If you can't find the answer you're looking for, fill out the support form below and tell us what you need help with. The more details you provide, the easier it is for our team to assist you.",
      },
      {
        question: "What information should I include when contacting support?",
        answer:
          "Please include a clear description of the issue, what you were trying to do, and any relevant details that may help us understand what happened. If applicable, include the email address associated with your account.",
      },
      {
        question: "How long does it take to receive a response?",
        answer:
          "Our team reviews support requests as soon as possible. Response times may vary depending on the nature and complexity of your request.",
      },
    ],
  },

  {
    title: "Account & privacy",
    items: [
      {
        question: "How can I update my account information?",
        answer:
          "If you need help updating information associated with your account, use the support form below and let us know what you'd like to change. We'll guide you through the appropriate next steps.",
      },
      {
        question: "How can I request access to or deletion of my information?",
        answer:
          "If you'd like to make a request regarding your personal information, submit a request using the support form below. Please provide enough information for us to understand and process your request.",
      },
      {
        question: "How is my information handled?",
        answer:
          "We take privacy and the security of personal information seriously. For more information about how information is collected, used, and protected, please refer to our Privacy Policy.",
      },
    ],
  },

  {
    title: "Safety & reporting",
    items: [
      {
        question: "How can I report something that concerns me?",
        answer:
          "If you come across content, behaviour, or activity that you believe should be reviewed, use the support form below to submit a report. Please include as much relevant information as possible so our team can properly assess the situation.",
      },
      {
        question: "What should I do if I have a safety concern?",
        answer:
          "If you have a safety concern, please contact us through the support form below and clearly describe what happened. If possible, include relevant usernames, links, screenshots, or other details that can help us investigate.",
      },
      {
        question: "What happens after I submit a report?",
        answer:
          "Our team reviews reports and takes appropriate action based on the circumstances. We may request additional information if needed to properly assess the issue.",
      },
    ],
  },

  {
    title: "Policies & terms",
    items: [
      {
        question: "Where can I find the terms and policies?",
        answer:
          "You can find our Terms and Conditions, Privacy Policy, Cookie Policy, and Child Safety Policy through the relevant links on our website.",
      },
      {
        question: "How can I ask a question that isn't answered here?",
        answer:
          "We're happy to help. Fill out the support form below with your question or concern, and our team will review your request and get back to you.",
      },
    ],
  },
];
