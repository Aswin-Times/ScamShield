const HIGH_RISK = [
  'account blocked', 'urgent', 'suspended', 'verify now', 'irs penalty', 
  'tax refund', 'crypto liquidation', 'wire transfer', 'gift card', 
  'click here immediately', 'your account has been', 'unusual activity', 
  'confirm your identity'
];

const MEDIUM_RISK = [
  'password reset', 'login attempt', 'otp', 'verification code', 
  'update your details', 'prize winner', 'congratulations you have won'
];

export function scanMessage(messageText) {
  const lowerText = messageText.toLowerCase();
  let highMatches = [];
  let mediumMatches = [];

  HIGH_RISK.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      highMatches.push(keyword);
    }
  });

  MEDIUM_RISK.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      mediumMatches.push(keyword);
    }
  });

  const allMatches = [...highMatches, ...mediumMatches];
  let riskLevel = 'low';
  let explanation = 'No significant risk detected.';

  if (highMatches.length >= 2) {
    riskLevel = 'high';
    explanation = 'Multiple high-risk keywords detected. High probability of scam.';
  } else if (highMatches.length === 1 || mediumMatches.length >= 2) {
    riskLevel = 'medium';
    explanation = 'Suspicious keywords detected. Please proceed with caution.';
  }

  return {
    riskLevel,
    matchedKeywords: allMatches,
    explanation
  };
}

export function extractLinks(text) {
  const urlRegex = /(https?:\/\/[^\s]+|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/ig;
  const links = text.match(urlRegex) || [];
  return links;
}
