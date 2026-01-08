// Language translations for analysis results
export const translations = {
    English: {
        documentType: 'Privacy Policy / Terms & Conditions',
        summary: 'This document outlines data collection and usage policies but has significant gaps in regulatory compliance for startups and companies operating in India.',
        analysisComplete: 'Analysis completed in English. Detected multiple high-risk compliance gaps requiring immediate attention for startup and company operations in India.',
        risks: {
            dataProtection: {
                category: 'Data Protection & Privacy (DPDPA 2023)',
                description: 'No clear mechanism for user consent regarding data collection. Missing explicit opt-in for sensitive personal data processing.',
                location: 'Section 2.1 - Data Collection',
                recommendation: 'Implement clear consent mechanisms with granular opt-in options. Add consent withdrawal procedures as per DPDPA Section 6.'
            },
            financialSecurity: {
                category: 'Financial Data Security (RBI Guidelines)',
                description: 'Payment processing clauses lack encryption standards and PCI-DSS compliance mention for fintech operations.',
                location: 'Section 5 - Payment Terms',
                recommendation: 'Explicitly state adherence to RBI Master Direction on Digital Payment Security and ISO 27001 certification.'
            },
            consumerRights: {
                category: 'Consumer Rights (Consumer Protection Act 2019)',
                description: 'Limitation of liability clause attempts to waive consumer rights, which is prohibited under CPA 2019.',
                location: 'Section 8 - Limitation of Liability',
                recommendation: 'Revise liability clauses to comply with CPA 2019. Cannot waive consumer statutory rights or mislead users.'
            }
        }
    },
    Hindi: {
        documentType: 'गोपनीयता नीति / नियम एवं शर्तें',
        summary: 'यह दस्तावेज़ डेटा संग्रह और उपयोग नीतियों को रेखांकित करता है लेकिन भारत में काम करने वाले स्टार्टअप और कंपनियों के लिए नियामक अनुपालन में महत्वपूर्ण खामियां हैं।',
        analysisComplete: 'हिंदी में विश्लेषण पूर्ण। भारत में स्टार्टअप और कंपनी संचालन के लिए तत्काल ध्यान देने की आवश्यकता वाली कई उच्च-जोखिम अनुपालन खामियां पाई गईं।',
        risks: {
            dataProtection: {
                category: 'डेटा सुरक्षा और गोपनीयता (DPDPA 2023)',
                description: 'डेटा संग्रह के संबंध में उपयोगकर्ता सहमति के लिए कोई स्पष्ट तंत्र नहीं। संवेदनशील व्यक्तिगत डेटा प्रसंस्करण के लिए स्पष्ट ऑप्ट-इन गायब है।',
                location: 'धारा 2.1 - डेटा संग्रह',
                recommendation: 'विस्तृत ऑप्ट-इन विकल्पों के साथ स्पष्ट सहमति तंत्र लागू करें। DPDPA धारा 6 के अनुसार सहमति वापसी प्रक्रियाएं जोड़ें।'
            },
            financialSecurity: {
                category: 'वित्तीय डेटा सुरक्षा (RBI दिशानिर्देश)',
                description: 'भुगतान प्रसंस्करण खंडों में एन्क्रिप्शन मानक और फिनटेक संचालन के लिए PCI-DSS अनुपालन उल्लेख की कमी है।',
                location: 'धारा 5 - भुगतान शर्तें',
                recommendation: 'डिजिटल भुगतान सुरक्षा और ISO 27001 प्रमाणन पर RBI मास्टर निर्देश का पालन स्पष्ट रूप से बताएं।'
            },
            consumerRights: {
                category: 'उपभोक्ता अधिकार (उपभोक्ता संरक्षण अधिनियम 2019)',
                description: 'देयता सीमा खंड उपभोक्ता अधिकारों को माफ करने का प्रयास करता है, जो CPA 2019 के तहत निषिद्ध है।',
                location: 'धारा 8 - देयता की सीमा',
                recommendation: 'CPA 2019 का पालन करने के लिए देयता खंडों को संशोधित करें। उपभोक्ता वैधानिक अधिकारों को माफ नहीं कर सकते या उपयोगकर्ताओं को गुमराह नहीं कर सकते।'
            }
        }
    },
    'Tamil (தமிழ்)': {
        documentType: 'தனியுரிமை கொள்கை / விதிமுறைகள் மற்றும் நிபந்தனைகள்',
        summary: 'இந்த ஆவணம் தரவு சேகரிப்பு மற்றும் பயன்பாட்டு கொள்கைகளை கோடிட்டுக் காட்டுகிறது ஆனால் இந்தியாவில் செயல்படும் ஸ்டார்ட்அப்கள் மற்றும் நிறுவனங்களுக்கு ஒழுங்குமுறை இணக்கத்தில் குறிப்பிடத்தக்க இடைவெளிகள் உள்ளன.',
        analysisComplete: 'தமிழில் பகுப்பாய்வு முடிந்தது. இந்தியாவில் ஸ்டார்ட்அப் மற்றும் நிறுவன செயல்பாடுகளுக்கு உடனடி கவனம் தேவைப்படும் பல உயர் ஆபத்து இணக்க இடைவெளிகள் கண்டறியப்பட்டன.',
        risks: {
            dataProtection: {
                category: 'தரவு பாதுகாப்பு மற்றும் தனியுரிமை (DPDPA 2023)',
                description: 'தரவு சேகரிப்பு தொடர்பாக பயனர் ஒப்புதலுக்கான தெளிவான வழிமுறை இல்லை. முக்கிய தனிப்பட்ட தரவு செயலாக்கத்திற்கான வெளிப்படையான விருப்பத் தேர்வு இல்லை.',
                location: 'பிரிவு 2.1 - தரவு சேகரிப்பு',
                recommendation: 'விரிவான விருப்பத் தேர்வு விருப்பங்களுடன் தெளிவான ஒப்புதல் வழிமுறைகளை செயல்படுத்தவும். DPDPA பிரிவு 6 படி ஒப்புதல் திரும்பப் பெறும் நடைமுறைகளை சேர்க்கவும்.'
            },
            financialSecurity: {
                category: 'நிதித் தரவு பாதுகாப்பு (RBI வழிகாட்டுதல்கள்)',
                description: 'கட்டண செயலாக்க விதிகளில் குறியாக்க தரநிலைகள் மற்றும் ஃபின்டெக் செயல்பாடுகளுக்கான PCI-DSS இணக்க குறிப்பு இல்லை.',
                location: 'பிரிவு 5 - கட்டண விதிகள்',
                recommendation: 'டிஜிட்டல் கட்டணப் பாதுகாப்பு மற்றும் ISO 27001 சான்றிதழில் RBI முதன்மை வழிகாட்டுதலுக்கு இணங்குவதை வெளிப்படையாகக் குறிப்பிடவும்.'
            },
            consumerRights: {
                category: 'நுகர்வோர் உரிமைகள் (நுகர்வோர் பாதுகாப்புச் சட்டம் 2019)',
                description: 'பொறுப்பு வரம்பு விதி நுகர்வோர் உரிமைகளை விலக்க முயற்சிக்கிறது, இது CPA 2019 இன் கீழ் தடைசெய்யப்பட்டுள்ளது.',
                location: 'பிரிவு 8 - பொறுப்பு வரம்பு',
                recommendation: 'CPA 2019 க்கு இணங்க பொறுப்பு விதிகளை திருத்தவும். நுகர்வோர் சட்டப்பூர்வ உரிமைகளை விலக்க முடியாது அல்லது பயனர்களை தவறாக வழிநடத்த முடியாது.'
            }
        }
    }
};

export const getTranslatedRisks = (language: string) => {
    const lang = translations[language as keyof typeof translations] || translations.English;
    return [
        {
            severity: 'high' as const,
            ...lang.risks.dataProtection
        },
        {
            severity: 'high' as const,
            ...lang.risks.financialSecurity
        },
        {
            severity: 'high' as const,
            ...lang.risks.consumerRights
        }
    ];
};
