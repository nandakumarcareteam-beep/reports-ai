
export const medicalAbbreviations: Record<string, string> = {
  'SOB': 'Shortness of Breath',
  'NKA': 'No Known Allergies',
  'NKDA': 'No Known Drug Allergies',
  'BP': 'Blood Pressure',
  'HR': 'Heart Rate',
  'RR': 'Respiratory Rate',
  'T': 'Temperature',
  'O2': 'Oxygen',
  'STAT': 'Immediately',
  'PRN': 'As Needed',
  'PO': 'By Mouth',
  'NPO': 'Nothing By Mouth',
  'IM': 'Intramuscular',
  'IV': 'Intravenous',
  'SC': 'Subcutaneous',
  'HTN': 'Hypertension',
  'DM': 'Diabetes Mellitus',
  'CAD': 'Coronary Artery Disease',
  'MI': 'Myocardial Infarction',
  'CHF': 'Congestive Heart Failure',
  'COPD': 'Chronic Obstructive Pulmonary Disease',
  'CVA': 'Cerebrovascular Accident',
  'UTI': 'Urinary Tract Infection',
  'GERD': 'Gastroesophageal Reflux Disease',
  'EKG': 'Electrocardiogram',
  'CBC': 'Complete Blood Count',
  'BMP': 'Basic Metabolic Panel',
};

export function expandAbbreviations(text: string): string {
  const abbreviations = Object.keys(medicalAbbreviations);
  // Create a regex that matches any of the abbreviations as whole words, case-insensitively.
  // The \b ensures we match whole words only, preventing partial matches inside other words.
  const regex = new RegExp(`\\b(${abbreviations.join('|')})\\b`, 'gi');

  return text.replace(regex, (match) => {
    // Look up the full phrase in our map using the uppercase version of the match.
    return medicalAbbreviations[match.toUpperCase()] || match;
  });
}
