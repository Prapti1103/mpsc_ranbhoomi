// NOTE for the academy team: the source posters only mention "Mock Test Series"
// in passing. The structure below is a reasonable starting plan — please review
// the test counts, subjects and pricing and edit freely before launch.

export const testSeriesPlans = [
  {
    id: 't1',
    name: 'विषयनिहाय टेस्ट सिरीज',
    description: 'प्रत्येक विषयासाठी स्वतंत्र सराव चाचण्या — संकल्पना पक्क्या करण्यासाठी.',
    testsCount: '७ विषय × ४ चाचण्या',
    includes: ['इंग्रजी', 'मराठी', 'इतिहास', 'भूगोल व अर्थशास्त्र', 'राज्यशास्त्र', 'गणित', 'सामान्य ज्ञान'],
    price: 'महासंग्राम बॅचसह समाविष्ट',
  },
  {
    id: 't2',
    name: 'पूर्ण परीक्षा सराव चाचण्या (Full-length)',
    description: 'प्रत्यक्ष परीक्षेसारख्या वेळेत सोडवायच्या पूर्ण लांबीच्या चाचण्या.',
    testsCount: '१० Full-length Mock Tests',
    includes: ['वेळेचे व्यवस्थापन सराव', 'तपशीलवार गुण विश्लेषण', 'अखिल भारतीय तुलनात्मक रँकिंग'],
    price: 'महासंग्राम बॅचसह समाविष्ट',
  },
  {
    id: 't3',
    name: 'साप्ताहिक सराव चाचण्या',
    description: 'दर आठवड्याला नवीन चाचणी — नियमित सरावाची सवय लावण्यासाठी.',
    testsCount: 'दर आठवड्याला १ चाचणी',
    includes: ['चालू घडामोडींवर आधारित प्रश्न', 'त्वरित निकाल व स्पष्टीकरण'],
    price: 'सर्व बॅचसह समाविष्ट',
  },
]
