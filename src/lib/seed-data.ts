import bcrypt from "bcryptjs";
import type { UyconStore } from "@/types/cms";

export function createInitialSeedData(): UyconStore {
  const bootstrapEmail =
    process.env.ADMIN_BOOTSTRAP_EMAIL || "admin@uycon.org.np";
  const bootstrapPassword =
    process.env.ADMIN_BOOTSTRAP_PASSWORD || "ChangeMeUYCON2026!";
  const passwordHash = bcrypt.hashSync(bootstrapPassword, 10);

  return {
    site_settings: {
      org_name: {
        en: "United Youth Crew of Nepal (UYCON)",
        ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON)",
      },
      tagline: {
        en: "Together for Youth, Community & a Better Future.",
        ne: "युवा, समुदाय र उज्ज्वल भविष्यका लागि सँगै।",
      },
      hero_heading: {
        en: "Empowering Youth. Transforming Communities. Building a Better Future.",
        ne: "युवा सशक्तीकरण। समुदाय रूपान्तरण। उज्ज्वल भविष्यको निर्माण।",
      },
      hero_description: {
        en: "United Youth Crew of Nepal is committed to empowering young people, strengthening communities, and creating meaningful social change through education, awareness, healthcare, and environmental action.",
        ne: "युनाइटेड युथ क्रु अफ नेपाल शिक्षा, सचेतना, स्वास्थ्य सेवा र वातावरणीय कार्यमार्फत युवाहरूलाई सशक्त बनाउन, समुदायलाई सुदृढ पार्न र सार्थक सामाजिक परिवर्तन ल्याउन प्रतिबद्ध छ।",
      },
      hero_image: "/images/hero-slide-1.jpg",
      hero_images: [
        "/images/hero-slide-1.jpg",
        "/images/hero-slide-2.jpg",
        "/images/hero-slide-3.jpg",
      ],
      about_preview_title: {
        en: "Youth-Led Action Grounded in Transparency & Accountability",
        ne: "पारदर्शिता र जवाफदेहितामा आधारित युवा-नेतृत्व अभियान",
      },
      about_preview_text: {
        en: "United Youth Crew of Nepal (UYCON) is a youth-led non-governmental organization committed to building an educated, healthy, aware, and environmentally sustainable society. We work to empower underprivileged communities through educational support, public awareness campaigns, healthcare initiatives, and environmental protection activities.\n\nOur initiatives focus on improving access to education through scholarships and learning materials, promoting awareness against child marriage, dowry practices, and drug abuse, organizing free health camps and blood donation programs, and encouraging environmental conservation through tree plantation, waste management, and biodiversity protection.\n\nThrough youth leadership, community participation, and collective action, UYCON strives to create meaningful and lasting positive change across Nepal.",
        ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) शिक्षित, स्वस्थ, सचेत र वातावरणीय रूपमा दिगो समाज निर्माण गर्न प्रतिबद्ध युवा-नेतृत्वको गैर-सरकारी संस्था हो। हामी शैक्षिक सहयोग, जनचेतनामूलक अभियान, स्वास्थ्य सेवा पहल र वातावरण संरक्षण गतिविधिहरूमार्फत वञ्चित समुदायहरूलाई सशक्त बनाउन काम गर्दछौँ।\n\nहाम्रा पहलहरूले छात्रवृत्ति र सिकाइ सामग्रीमार्फत शिक्षामा पहुँच सुधार गर्न, बालविवाह, दाइजो प्रथा र लागूऔषध दुर्व्यसनविरुद्ध सचेतना फैलाउन, निःशुल्क स्वास्थ्य शिविर तथा रक्तदान कार्यक्रम आयोजना गर्न, र वृक्षारोपण, फोहोर व्यवस्थापन तथा जैविक विविधता संरक्षणमार्फत वातावरण संरक्षणलाई प्रोत्साहन गर्न केन्द्रित छन्।\n\nयुवा नेतृत्व, सामुदायिक सहभागिता र सामूहिक कार्यमार्फत UYCON ले नेपालभरि अर्थपूर्ण र दिगो सकारात्मक परिवर्तन ल्याउन प्रयास गरिरहेको छ।",
      },
      about_preview_image: "/images/about-uycon.jpg",
      overview_intro: {
        en: "United Youth Crew of Nepal (UYCON) is a youth-led, non-profit, non-governmental, and non-political social organization established in Koshi Province, Nepal. The organization is dedicated to bringing positive social transformation by uniting the energy, skills, creativity, and potential of young people.\n\nUYCON works to empower communities and promote sustainable development through initiatives in education, public awareness, healthcare, youth leadership, and environmental conservation.",
        ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) कोशी प्रदेश, नेपालमा स्थापित युवा-नेतृत्वको गैर-नाफामूलक, गैर-सरकारी तथा गैर-राजनीतिक सामाजिक संस्था हो। युवाहरूको ऊर्जा, सीप, सिर्जनशीलता र क्षमतालाई एकताबद्ध गरी सकारात्मक सामाजिक रूपान्तरण ल्याउन संस्था समर्पित छ।\n\nUYCON ले शिक्षा, जनचेतना, स्वास्थ्य सेवा, युवा नेतृत्व र वातावरण संरक्षणका पहलमार्फत समुदायलाई सशक्त बनाउन र दिगो विकास प्रवर्द्धन गर्न कार्य गर्दछ।",
      },
      overview_history: {
        en: "The organization focuses on addressing social issues such as child marriage, dowry practices, drug abuse, educational inequality, and environmental degradation while promoting awareness, social responsibility, and community development.\n\nThrough unity, service, and dedication, UYCON aims to contribute to a better and more prosperous society.",
        ne: "संस्थाले बालविवाह, दाइजो प्रथा, लागूऔषध दुर्व्यसन, शैक्षिक असमानता र वातावरणीय ह्रासजस्ता सामाजिक समस्याहरू समाधान गर्दै सचेतना, सामाजिक उत्तरदायित्व र सामुदायिक विकास प्रवर्द्धन गर्नमा केन्द्रित छ।\n\nएकता, सेवा र समर्पणमार्फत UYCON ले अझ राम्रो र समृद्ध समाज निर्माणमा योगदान पुर्‍याउने लक्ष्य राख्दछ।",
      },
      overview_background: {
        en: "United Youth Crew of Nepal (UYCON) was established with a vision of bringing young people together to build a responsible, educated, healthy, and environmentally conscious society.\n\nRecognizing the importance of youth participation in addressing social challenges, UYCON was founded to encourage collective action, volunteerism, leadership, and community service.",
        ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) जिम्मेवार, शिक्षित, स्वस्थ र वातावरण सचेत समाज निर्माण गर्न युवाहरूलाई एकजुट बनाउने दृष्टिकोणका साथ स्थापना गरिएको हो।\n\nसामाजिक चुनौतीहरू समाधान गर्न युवा सहभागिताको महत्त्वलाई मनन गर्दै सामूहिक कार्य, स्वयंसेवा, नेतृत्व र सामुदायिक सेवालाई प्रोत्साहन गर्न UYCON को स्थापना भएको हो।",
      },
      overview_establishment: {
        en: "Official Name: United Youth Crew of Nepal (UYCON) | Established Date: 2083/08/09 B.S. | Organization Type: Non-Profit, Non-Governmental and Non-Political Social Organization | Registration Authority: District Administration Office (DAO), Sunsari, Nepal | DAO Reg. No.: 3756/083/84 | PAN No.: 625363841 | Head Office: Koshi Rural Municipality, Ward No. 2, Sunsari, Koshi Province, Nepal | Primary Working Area: Koshi Province, Nepal | Extended Working Area: Across Nepal, as required. | Organizational Status: Registered Organization | Registration Year: 2083 B.S.",
        ne: "आधिकारिक नाम: युनाइटेड युथ क्रु अफ नेपाल (UYCON) | स्थापना मिति: २०८३/०८/०९ वि.सं. | संस्थाको प्रकार: गैर-नाफामूलक, गैर-सरकारी तथा गैर-राजनीतिक सामाजिक संस्था | दर्ता निकाय: जिल्ला प्रशासन कार्यालय (DAO), सुनसरी, नेपाल | जि.प्र.का. दर्ता नं.: ३७५६/०८३/८४ | प्यान नं.: ६२५३६३८४१ | मुख्य कार्यालय: कोशी गाउँपालिका, वडा नं. २, सुनसरी, कोशी प्रदेश, नेपाल | मुख्य कार्यक्षेत्र: कोशी प्रदेश, नेपाल | विस्तारित कार्यक्षेत्र: आवश्यकता अनुसार नेपालभरि | संस्थाको स्थिति: दर्ता भएको संस्था | दर्ता वर्ष: २०८३ वि.सं.",
      },
      overview_purpose: {
        en: "Our primary purpose is to bridge youth potential with community needs through transparent, inclusive, and community-centered programs that create meaningful and lasting social impact.",
        ne: "हाम्रो मुख्य उद्देश्य पारदर्शी, समावेशी र समुदाय-केन्द्रित कार्यक्रमहरूमार्फत युवा क्षमतालाई समुदायको आवश्यकतासँग जोड्दै अर्थपूर्ण र दिगो सामाजिक प्रभाव सिर्जना गर्नु हो।",
      },
      vision: {
        en: "A just, educated, healthy, socially aware, and environmentally sustainable Nepal where every individual has equal opportunities and young people actively contribute to positive social transformation.",
        ne: "प्रत्येक व्यक्तिले समान अवसर पाउने र युवाहरूले सकारात्मक सामाजिक रूपान्तरणमा सक्रिय योगदान पुर्‍याउने न्यायपूर्ण, शिक्षित, स्वस्थ, सामाजिक रूपमा सचेत र वातावरणीय रूपमा दिगो नेपाल।",
      },
      mission: {
        en: "To empower young people and communities through education, awareness, healthcare initiatives, and environmental conservation while promoting equality, social responsibility, youth leadership, and sustainable community development.",
        ne: "समानता, सामाजिक उत्तरदायित्व, युवा नेतृत्व र दिगो सामुदायिक विकासको प्रवर्द्धन गर्दै शिक्षा, सचेतना, स्वास्थ्य पहल र वातावरण संरक्षणमार्फत युवा र समुदायलाई सशक्त बनाउनु।",
      },
      registration_number: "3756/083/84",
      swc_affiliation: "",
      pan_number: "625363841",
      registration_status_note: {
        en: "Officially registered at District Administration Office (DAO), Sunsari, Nepal.",
        ne: "जिल्ला प्रशासन कार्यालय (DAO), सुनसरी, नेपालमा आधिकारिक रूपमा दर्ता भएको संस्था।",
      },
      email: "unitedyouthcrewofnepal@gmail.com",
      phone: "+9779762949392",
      office_address: {
        en: "Sunsari Nepal, Koshi Rural Municipality-2",
        ne: "कोशी गाउँपालिका-२, सुनसरी, नेपाल",
      },
      whatsapp_number: "+9779762949392",
      google_maps_embed_url:
        "https://www.openstreetmap.org/export/embed.html?bbox=86.98,26.52,87.16,26.64&layer=mapnik",
      google_maps_link:
        "https://maps.google.com/?q=Koshi+Rural+Municipality-2,Sunsari,Nepal",
      facebook_url:
        "https://www.facebook.com/share/1JQ8oMtjfF/?mibextid=wwXIfr",
      instagram_url:
        "https://www.instagram.com/uyc_on?cnvx=eHV4dzQ2djc3dDh3",
      tiktok_url:
        "https://www.tiktok.com/@uycon62?_r=1&_t=ZS-9C8ja5ccAr6",
      youtube_url:
        "https://youtube.com/@unitedyouthcrewofnepal?si=4cx5u_XPdIz1E-jT",
      donation_bank_name: "Agriculture Development Bank",
      donation_bank_branch: "Laukhi Branch",
      donation_account_number: "0602902546365012",
      donation_account_holder: "United Youth Crew of Nepal",
      donation_qr_image: "/images/uycon-bank-qr.svg",
      donation_bank_info: {
        en: "Bank Name: Agriculture Development Bank | Branch: Laukhi Branch | Account Holder: United Youth Crew of Nepal | Account Number: 0602902546365012",
        ne: "बैंकको नाम: कृषि विकास बैंक (Agriculture Development Bank) | शाखा: लौकी शाखा (Laukhi Branch) | खातावालाको नाम: United Youth Crew of Nepal | खाता नम्बर: 0602902546365012",
      },
      donation_note: {
        en: "UYCON maintains strict financial transparency. All financial and in-kind contributions are documented and audited annually.",
        ne: "UYCON ले कडा वित्तीय पारदर्शिता कायम राख्दछ। सबै आर्थिक तथा सामग्री सहयोगहरू अभिलेखित र वार्षिक लेखापरीक्षण गरिन्छन्।",
      },
    },
    impact_stats: {
      total_programs: 3,
      communities_reached: 1,
      volunteers_engaged: 10,
      people_benefited: 40,
      people_benefited_suffix: "+",
      partnerships_established: 0,
      total_projects: 3,
      is_verified: true,
      verification_note: {
        en: "Verified organizational figures updated via Admin CMS.",
        ne: "प्रशासक पोर्टलबाट अद्यावधिक गरिएको प्रमाणित तथ्याङ्क।",
      },
      updated_at: new Date().toISOString(),
    },
    focus_areas: [
      {
        slug: "education",
        title: { en: "Education", ne: "शिक्षा" },
        short_description: {
          en: "Expanding equitable learning opportunities, academic mentorship, literacy support, and practical youth skill development.",
          ne: "समतामूलक सिकाइ अवसर, शैक्षिक मार्गदर्शन, साक्षरता सहयोग र युवा सीप विकासको विस्तार।",
        },
        introduction: {
          en: "UYCON's Education pillar focuses on strengthening foundational learning, supporting under-resourced schools, and equipping students and youth with life and career skills.",
          ne: "UYCON को शिक्षा स्तम्भले आधारभूत सिकाइ सुदृढ गर्न, स्रोत-साधन कम भएका विद्यालयहरूलाई सहयोग गर्न र विद्यार्थी तथा युवाहरूलाई जीवन र करियर सीप प्रदान गर्न केन्द्रित छ।",
        },
        objectives: [
          {
            en: "Provide structured educational support and mentorship for school-going children and youth.",
            ne: "विद्यालय जाने बालबालिका र युवाहरूका लागि व्यवस्थित शैक्षिक सहयोग र मार्गदर्शन प्रदान गर्नु।",
          },
          {
            en: "Facilitate student development workshops, digital literacy, and leadership training.",
            ne: "विद्यार्थी विकास कार्यशाला, डिजिटल साक्षरता र नेतृत्व तालिम सञ्चालन गर्नु।",
          },
          {
            en: "Conduct community educational awareness campaigns prioritizing retention and inclusion.",
            ne: "निरन्तरता र समावेशीतालाई प्राथमिकता दिँदै सामुदायिक शैक्षिक सचेतना अभियान सञ्चालन गर्नु।",
          },
        ],
        activities: [
          { en: "Educational Support & Learning Kit Drives", ne: "शैक्षिक सहयोग तथा सिकाइ सामग्री अभियान" },
          { en: "Student Development & Career Mentorship", ne: "विद्यार्थी विकास र करियर मार्गदर्शन" },
          { en: "Youth Skill Development Bootcamps", ne: "युवा सीप विकास कार्यशाला" },
          { en: "Community Educational Awareness Dialogues", ne: "सामुदायिक शैक्षिक सचेतना संवाद" },
        ],
        impact_summary: {
          en: "[Pending Verified Figures] Update verified education program outcomes and beneficiary reports in the Admin CMS.",
          ne: "[प्रमाणित तथ्याङ्क प्रविष्टिको प्रतीक्षामा] प्रशासक पोर्टलबाट शिक्षा कार्यक्रमका प्रमाणित नतिजाहरू अद्यावधिक गर्नुहोस्।",
        },
        banner_image: "/images/focus-education.jpg",
      },
      {
        slug: "awareness",
        title: { en: "Awareness", ne: "सचेतना" },
        short_description: {
          en: "Advancing social awareness campaigns, youth empowerment, gender equality, human rights, and civic education.",
          ne: "सामाजिक सचेतना अभियान, युवा सशक्तीकरण, लैङ्गिक समानता, मानव अधिकार र नागरिक शिक्षा प्रवर्द्धन।",
        },
        introduction: {
          en: "Through participatory community dialogues and youth-led campaigns, UYCON promotes informed, inclusive, and rights-respecting communities across Nepal.",
          ne: "सहभागितामूलक सामुदायिक संवाद र युवा-नेतृत्वका अभियानहरूमार्फत UYCON ले नेपालभरि सचेत, समावेशी र अधिकारमुखी समाज निर्माणमा योगदान पुर्‍याउँछ।",
        },
        objectives: [
          {
            en: "Empower young people as ethical civic leaders and community advocates.",
            ne: "युवाहरूलाई नैतिक नागरिक नेता र सामुदायिक अभियन्ताका रूपमा सशक्त बनाउनु।",
          },
          {
            en: "Promote gender equality, dignity, and human rights awareness at the grassroots.",
            ne: "आधारभूत तहमा लैङ्गिक समानता, मर्यादा र मानव अधिकार सचेतना प्रवर्द्धन गर्नु।",
          },
          {
            en: "Strengthen community education on civic responsibility, anti-discrimination, and youth wellbeing.",
            ne: "नागरिक जिम्मेवारी, विभेदविरुद्ध र युवा कल्याणसम्बन्धी सामुदायिक शिक्षा सुदृढ पार्नु।",
          },
        ],
        activities: [
          { en: "Youth Empowerment & Leadership Forums", ne: "युवा सशक्तीकरण र नेतृत्व मञ्च" },
          { en: "Gender Equality & Inclusiveness Workshops", ne: "लैङ्गिक समानता र समावेशिता कार्यशाला" },
          { en: "Human Rights & Civic Literacy Campaigns", ne: "मानव अधिकार र नागरिक साक्षरता अभियान" },
          { en: "Interactive Community Education Dialogues", ne: "अन्तरक्रियात्मक सामुदायिक शिक्षा संवाद" },
        ],
        impact_summary: {
          en: "[Pending Verified Figures] Update verified awareness outreach metrics and reports in the Admin CMS.",
          ne: "[प्रमाणित तथ्याङ्क प्रविष्टिको प्रतीक्षामा] प्रशासक पोर्टलबाट सचेतना कार्यक्रमका नतिजाहरू अद्यावधिक गर्नुहोस्।",
        },
        banner_image: "/images/focus-awareness.jpg",
      },
      {
        slug: "health",
        title: { en: "Health", ne: "स्वास्थ्य" },
        short_description: {
          en: "Delivering health awareness campaigns, community health camps, hygiene and sanitation drives, and public health education.",
          ne: "स्वास्थ्य सचेतना अभियान, सामुदायिक स्वास्थ्य शिविर, सरसफाइ तथा स्वच्छता र जनस्वास्थ्य शिक्षा।",
        },
        introduction: {
          en: "UYCON collaborates with healthcare professionals, hospitals, and local municipalities to expand preventive health knowledge, sanitation practices, and community wellness.",
          ne: "निवारक स्वास्थ्य ज्ञान, सरसफाइ अभ्यास र सामुदायिक कल्याण विस्तार गर्न UYCON ले स्वास्थ्यकर्मी, अस्पताल र स्थानीय तहहरूसँग सहकार्य गर्दछ।",
        },
        objectives: [
          {
            en: "Organize preventive health awareness sessions in schools and underserved communities.",
            ne: "विद्यालय र सेवाबाट वञ्चित समुदायहरूमा निवारक स्वास्थ्य सचेतना सत्रहरू आयोजना गर्नु।",
          },
          {
            en: "Coordinate community health camps in partnership with licensed healthcare institutions.",
            ne: "मान्यताप्राप्त स्वास्थ्य संस्थाहरूसँगको सहकार्यमा सामुदायिक स्वास्थ्य शिविर सञ्चालन गर्नु।",
          },
          {
            en: "Promote sustainable hygiene, menstrual health, and WASH (Water, Sanitation & Hygiene) education.",
            ne: "दिगो स्वच्छता, महिनावारी स्वास्थ्य र खानेपानी तथा सरसफाइ (WASH) शिक्षा प्रवर्द्धन गर्नु।",
          },
        ],
        activities: [
          { en: "Community Health & Screening Camps", ne: "सामुदायिक स्वास्थ्य तथा परीक्षण शिविर" },
          { en: "Hygiene, Sanitation & WASH Campaigns", ne: "स्वच्छता, सरसफाइ र WASH अभियान" },
          { en: "Public Health & Preventive Education", ne: "जनस्वास्थ्य र निवारक शिक्षा" },
          { en: "Youth Mental & Community Wellness Circles", ne: "युवा मानसिक र सामुदायिक कल्याण कार्यक्रम" },
        ],
        impact_summary: {
          en: "[Pending Verified Figures] Update verified health camp and wellness outreach statistics in the Admin CMS.",
          ne: "[प्रमाणित तथ्याङ्क प्रविष्टिको प्रतीक्षामा] प्रशासक पोर्टलबाट स्वास्थ्य शिविरका प्रमाणित तथ्याङ्क अद्यावधिक गर्नुहोस्।",
        },
        banner_image: "/images/focus-health.jpg",
      },
      {
        slug: "environment",
        title: { en: "Environment", ne: "वातावरण" },
        short_description: {
          en: "Leading tree plantation drives, waste management, cleanliness campaigns, climate action, and sustainability initiatives.",
          ne: "वृक्षारोपण अभियान, फोहोर व्यवस्थापन, सरसफाइ अभियान, जलवायु कार्य र दिगोपन पहलहरू।",
        },
        introduction: {
          en: "Committed to Nepal's ecological resilience, UYCON mobilizes youth volunteers for grassroots environmental conservation, waste reduction, and climate education.",
          ne: "नेपालको पारिस्थितिकीय उत्थानशीलताप्रति प्रतिबद्ध रही UYCON ले युवा स्वयंसेवकहरूलाई वातावरण संरक्षण, फोहोर न्यूनीकरण र जलवायु शिक्षामा परिचालन गर्दछ।",
        },
        objectives: [
          {
            en: "Restore local ecosystems through community-monitored tree plantation campaigns.",
            ne: "समुदायको निगरानीमा वृक्षारोपण अभियानमार्फत स्थानीय पारिस्थितिक प्रणाली पुनर्स्थापना गर्नु।",
          },
          {
            en: "Implement community waste management, plastic reduction, and neighborhood cleanliness drives.",
            ne: "सामुदायिक फोहोर व्यवस्थापन, प्लास्टिक न्यूनीकरण र टोल सरसफाइ अभियान सञ्चालन गर्नु।",
          },
          {
            en: "Cultivate climate action and sustainability leadership among students and youth.",
            ne: "विद्यार्थी र युवाहरूमा जलवायु कार्य र दिगोपन नेतृत्व विकास गर्नु।",
          },
        ],
        activities: [
          { en: "Native Tree Plantation & Sapling Care", ne: "स्थानीय वृक्षारोपण र बिरुवा संरक्षण" },
          { en: "Waste Management & Cleanliness Drives", ne: "फोहोर व्यवस्थापन र सरसफाइ अभियान" },
          { en: "Climate Action & Eco-Club Workshops", ne: "जलवायु कार्य र इको-क्लब कार्यशाला" },
          { en: "Sustainable Community Living Initiatives", ne: "दिगो सामुदायिक जीवनयापन पहल" },
        ],
        impact_summary: {
          en: "[Pending Verified Figures] Update verified environmental campaign outcomes in the Admin CMS.",
          ne: "[प्रमाणित तथ्याङ्क प्रविष्टिको प्रतीक्षामा] प्रशासक पोर्टलबाट वातावरणीय अभियानका नतिजाहरू अद्यावधिक गर्नुहोस्।",
        },
        banner_image: "/images/focus-environment.jpg",
      },
    ],
    programs: [
      {
        id: "prog-edu-purbanchal",
        slug: "distribution-of-educational-materials",
        title: {
          en: "Distribution of Educational Materials",
          ne: "शैक्षिक सामग्री वितरण कार्यक्रम",
        },
        category: "education",
        summary: {
          en: "Education improves quality of life by nurturing confidence, literacy, and equal opportunity. UYCON volunteers personally handed notebooks and study supplies to students at Purbanchal Baal Ashram.",
          ne: "शिक्षाले आत्मविश्वास, साक्षरता र समान अवसरमार्फत जीवनस्तर सुधार्दछ। UYCON का स्वयंसेवकहरूले पूर्वाञ्चल बाल आश्रमका विद्यार्थीहरूलाई शैक्षिक सामग्री हस्तान्तरण गरेका छन्।",
        },
        description: {
          en: "Quality education transforms quality of life—it empowers children with knowledge, strengthens self-belief, opens future career pathways, and uplifts entire communities.\n\nIn this field initiative captured on 2083 Mangsir 13 at Purbanchal Baal Ashram in Biratnagar, Morang, United Youth Crew of Nepal (UYCON) volunteers personally distributed notebooks, stationery, and learning essentials to smiling young students to support their everyday schooling.",
          ne: "गुणस्तरीय शिक्षाले बालबालिकामा ज्ञान, आत्मविश्वास र उज्ज्वल भविष्यको आधार निर्माण गरी जीवनस्तरमा सकारात्मक परिवर्तन ल्याउँछ। २०८३ मङ्सिर १३ गते पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा आयोजित यस कार्यक्रममा UYCON का स्वयंसेवकहरूले विद्यार्थीहरूलाई कापी तथा शैक्षिक सामग्री वितरण गरेका छन्।",
        },
        outcomes: {
          en: "Delivered essential notebooks and educational materials directly to students at Purbanchal Baal Ashram, Biratnagar, Morang to support continuous learning.",
          ne: "पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङका विद्यार्थीहरूलाई निरन्तर अध्ययनका लागि आवश्यक कापी तथा शैक्षिक सामग्री वितरण सम्पन्न।",
        },
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        district: "Morang",
        start_date: "2083 Mangsir 13",
        end_date: "2083 Mangsir 13",
        status: "completed",
        beneficiaries_count: 40,
        is_verified: true,
        is_featured: true,
        is_placeholder: false,
        image_url: "/images/program-purbanchal-education.jpg",
      },
      {
        id: "prog-health-sunsari",
        slug: "health-awareness-sunsari",
        title: {
          en: "Health Awareness",
          ne: "स्वास्थ्य सचेतना कार्यक्रम",
        },
        category: "health",
        summary: {
          en: "An upcoming community health awareness initiative in Sunsari District focused on preventive healthcare, hygiene, sanitation, and family wellness.",
          ne: "सुनसरी जिल्लामा निवारक स्वास्थ्य सेवा, स्वच्छता, सरसफाइ र पारिवारिक कल्याणमा केन्द्रित आगामी सामुदायिक स्वास्थ्य सचेतना पहल।",
        },
        description: {
          en: "Preventive health knowledge empowers individuals and families to lead healthier lives. UYCON is organizing an upcoming Health Awareness program in Sunsari District covering personal hygiene, sanitation, nutrition, and community wellness.\n\nExact dates and venue details are not fixed yet and will be announced once finalized with local health partners.",
          ne: "निवारक स्वास्थ्य शिक्षाले व्यक्ति र समुदायलाई स्वस्थ जीवनयापन गर्न सक्षम बनाउँछ। UYCON ले सुनसरी जिल्लामा स्वच्छता, सरसफाइ, पोषण र सामुदायिक कल्याणसम्बन्धी आगामी स्वास्थ्य सचेतना कार्यक्रम आयोजना गर्दैछ। मिति अझै तय हुन बाँकी छ।",
        },
        outcomes: {
          en: "Upcoming program in Sunsari District — date to be announced.",
          ne: "सुनसरी जिल्लामा आगामी कार्यक्रम — मिति तय हुन बाँकी।",
        },
        location: "Sunsari District",
        district: "Sunsari",
        start_date: "Date not fixed yet",
        end_date: "Date not fixed yet",
        status: "upcoming",
        beneficiaries_count: 0,
        is_verified: false,
        is_featured: true,
        is_placeholder: false,
        image_url: "/images/focus-health.jpg",
      },
      {
        id: "prog-food-purbanchal",
        slug: "food-relief-initiative-biratnagar-morang",
        title: {
          en: "Food Relief Initiative",
          ne: "खाद्य राहत पहल",
        },
        category: "awareness",
        badge_label: {
          en: "Food Relief",
          ne: "खाद्य राहत",
        },
        summary: {
          en: "Food security and proper nutrition are foundational to children's health and education. UYCON volunteers delivered rice and essential food supplies to Purbanchal Baal Ashram.",
          ne: "खाद्य सुरक्षा र पोषण बालबालिकाको स्वास्थ्य र शिक्षाको आधार हो। UYCON का स्वयंसेवकहरूले पूर्वाञ्चल बाल आश्रममा चामल तथा खाद्य सामग्री वितरण गरेका छन्।",
        },
        description: {
          en: "Access to nutritious food supports healthy physical growth, strengthens immunity, and allows children to learn without hunger.\n\nOn 2083 Mangsir 13 at Purbanchal Baal Ashram in Biratnagar, Morang, United Youth Crew of Nepal (UYCON) volunteers distributed sacks of rice and essential food provisions directly to the ashram caretakers.",
          ne: "पोषणयुक्त खानाले बालबालिकाको शारीरिक विकास, रोग प्रतिरोधात्मक क्षमता र सिकाइमा महत्त्वपूर्ण भूमिका खेल्दछ। २०८३ मङ्सिर १३ गते पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा UYCON का स्वयंसेवकहरूले चामल र आवश्यक खाद्य सामग्री हस्तान्तरण गरेका छन्।",
        },
        outcomes: {
          en: "Provided rice sacks and essential food rations to support daily nutrition for children at Purbanchal Baal Ashram, Biratnagar, Morang.",
          ne: "पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङका बालबालिकाको दैनिक पोषणका लागि चामल र खाद्य सामग्री उपलब्ध गराइएको।",
        },
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        district: "Morang",
        start_date: "2083 Mangsir 13",
        end_date: "2083 Mangsir 13",
        status: "completed",
        beneficiaries_count: 40,
        is_verified: true,
        is_featured: true,
        is_placeholder: false,
        image_url: "/images/program-purbanchal-food.jpg",
        image_position: "object-[50%_75%]",
      },
      {
        id: "prog-env-purbanchal",
        slug: "tree-plantation-biratnagar-morang",
        title: {
          en: "Tree Plantation",
          ne: "वृक्षारोपण कार्यक्रम",
        },
        category: "environment",
        summary: {
          en: "Tree plantation strengthens ecological balance, cleaner air, and climate resilience. In this initiative, UYCON volunteers and community members planted saplings together at Purbanchal Baal Ashram.",
          ne: "वृक्षारोपणले स्वच्छ हावा, जैविक विविधता र वातावरणीय दिगोपन प्रवर्द्धन गर्दछ। यस अभियानमा UYCON का स्वयंसेवक र समुदायले पूर्वाञ्चल बाल आश्रममा बिरुवा रोपेका छन्।",
        },
        description: {
          en: "Healthy green spaces improve community wellbeing, shade local campuses, enrich biodiversity, and help build climate-resilient neighborhoods for future generations.\n\nCaptured on 2083 Mangsir 13 at Purbanchal Baal Ashram in Biratnagar, Morang, United Youth Crew of Nepal (UYCON) volunteers gathered alongside local guardians and residents to plant and nurture young tree saplings under the banner 'Green Nepal, Healthy Nepal'.",
          ne: "हरियाली र वृक्षारोपणले स्वच्छ वातावरण, जैविक विविधता संरक्षण र स्वस्थ समुदाय निर्माणमा प्रत्यक्ष योगदान पुर्‍याउँछ। २०८३ मङ्सिर १३ गते पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा UYCON का स्वयंसेवकहरूले स्थानीय अभिभावक र समुदायसँग मिलेर बिरुवा रोपण तथा संरक्षण कार्य सम्पन्न गरेका छन्।",
        },
        outcomes: {
          en: "Planted and safeguarded young saplings at Purbanchal Baal Ashram, Biratnagar, Morang in partnership with local caretakers.",
          ne: "पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा स्थानीय संरक्षकहरूको सहकार्यमा बिरुवा रोपण तथा हेरचाह सम्पन्न।",
        },
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        district: "Morang",
        start_date: "2083 Mangsir 13",
        end_date: "2083 Mangsir 13",
        status: "completed",
        beneficiaries_count: 40,
        is_verified: true,
        is_featured: true,
        is_placeholder: false,
        image_url: "/images/program-purbanchal-environment.jpg",
      },
    ],
    milestones: [
      {
        id: "ms-1",
        year: "Phase 1 – Foundation",
        title: {
          en: "Official Establishment of UYCON",
          ne: "UYCON को आधिकारिक स्थापना",
        },
        description: {
          en: "United Youth Crew of Nepal (UYCON) was officially established on 2083/08/09 B.S. with a vision of empowering youth, promoting community development, protecting the environment, and creating a positive social impact.",
          ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) २०८३/०८/०९ वि.सं. मा युवा सशक्तीकरण, सामुदायिक विकास, वातावरण संरक्षण र सकारात्मक सामाजिक प्रभाव सिर्जना गर्ने दृष्टिकोणका साथ आधिकारिक रूपमा स्थापना भएको हो।",
        },
        category: "Foundation",
        date_label: "2083/08/09 B.S.",
        status: "Established",
        is_placeholder: false,
        sort_order: 1,
      },
      {
        id: "ms-2",
        year: "Phase 2 – Community Engagement",
        title: {
          en: "Beginning of Social Initiatives",
          ne: "सामाजिक पहलहरूको सुरुवात",
        },
        description: {
          en: "UYCON began its journey of community service through social initiatives focused on children's welfare, education, environmental awareness, and community support.",
          ne: "UYCON ले बाल कल्याण, शिक्षा, वातावरणीय सचेतना र सामुदायिक सहयोगमा केन्द्रित सामाजिक पहलहरूमार्फत सामुदायिक सेवाको यात्रा सुरु गरेको छ।",
        },
        category: "Community Engagement",
        status: "Ongoing",
        is_placeholder: false,
        sort_order: 2,
      },
      {
        id: "ms-3",
        year: "Phase 3 – Organizational Development",
        title: {
          en: "Building Partnerships & Transparency",
          ne: "साझेदारी र पारदर्शिताको निर्माण",
        },
        description: {
          en: "UYCON is working towards strengthening organizational development, building meaningful partnerships, encouraging youth participation, and maintaining transparency and accountability.",
          ne: "UYCON ले संस्थागत विकास सुदृढ गर्न, अर्थपूर्ण साझेदारी निर्माण गर्न, युवा सहभागिता प्रोत्साहन गर्न तथा पारदर्शिता र जवाफदेहिता कायम राख्न निरन्तर कार्य गरिरहेको छ।",
        },
        category: "Organizational Development",
        status: "In Progress",
        is_placeholder: false,
        sort_order: 3,
      },
    ],
    awards: [],
    team_members: [
      {
        id: "tm-1",
        name: "Gopal Sah",
        position: {
          en: "Founder, President & Executive Member",
          ne: "संस्थापक, अध्यक्ष तथा कार्यसमिति सदस्य",
        },
        category: "founder",
        categories: ["founder", "executive"],
        bio: {
          en: "Gopal Sah is the Founder, President, and Executive Committee Member of United Youth Crew of Nepal (UYCON). Driven by a commitment to youth leadership and grassroots empowerment, he leads the organization's vision and strategic initiatives across education, public awareness, healthcare, and environmental conservation in Nepal.",
          ne: "गोपाल साह युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का संस्थापक, अध्यक्ष तथा कार्यसमिति सदस्य हुनुहुन्छ। युवा नेतृत्व र समुदाय सशक्तीकरणप्रति समर्पित रहँदै उहाँले शिक्षा, जनचेतना, स्वास्थ्य तथा वातावरण संरक्षणका क्षेत्रमा संस्थाको दूरदृष्टि र पहलहरूको नेतृत्व गर्नुहुन्छ।",
        },
        photo_url: "/images/team-founder-president.png",
        linkedin_url: "",
        email: "",
        sort_order: 1,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-vice-president",
        name: "Shital Kumari Pandit",
        position: {
          en: "Co-Founder & Vice-President",
          ne: "सह-संस्थापक तथा उपाध्यक्ष",
        },
        category: "founder",
        categories: ["founder", "executive"],
        bio: {
          en: "As the Vice-President of United Youth Crew of Nepal (UYCON), I am passionate about youth leadership, social responsibility, and community development. I believe in turning ideas into action and creating meaningful change through collective efforts. My vision is to inspire young people to take initiative and contribute towards a better, healthier, and more sustainable society.",
          ne: "युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) को उपाध्यक्षका रूपमा म युवा नेतृत्व, सामाजिक उत्तरदायित्व र समुदाय विकासप्रति समर्पित छु। विचारलाई कार्यमा रूपान्तरण गरी सामूहिक प्रयासबाट सार्थक परिवर्तन ल्याउन सकिन्छ भन्ने मेरो विश्वास छ। मेरो लक्ष्य युवाहरूलाई पहल लिन र अझ राम्रो, स्वस्थ तथा दिगो समाज निर्माणमा योगदान पुर्‍याउन प्रेरित गर्नु हो।",
        },
        photo_url: "/images/team-vice-president.png",
        linkedin_url: "",
        email: "",
        sort_order: 2,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-treasurer",
        name: "Dipesh Sah",
        position: { en: "Founder & Treasurer", ne: "संस्थापक तथा कोषाध्यक्ष" },
        category: "founder",
        categories: ["founder", "executive"],
        bio: {
          en: "Dipesh Sah is a passionate, ambitious, and socially responsible young individual who believes in leadership, teamwork, and positive change. As the Treasurer of United Youth Crew Of Nepal (UYCON), he is dedicated to serving society, empowering youth, and building a better future through unity, service, and dedication.",
          ne: "दिपेश साह नेतृत्व, सहकार्य र सकारात्मक परिवर्तनमा विश्वास राख्ने एक उत्साही, लक्ष्यउन्मुख र सामाजिक रूपमा उत्तरदायी युवा हुनुहुन्छ। युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) को कोषाध्यक्षका रूपमा उहाँ एकता, सेवा र समर्पणका साथ समाजसेवा, युवा सशक्तीकरण र उज्ज्वल भविष्य निर्माणमा सक्रिय हुनुहुन्छ।",
        },
        photo_url: "/images/team-secretary.png",
        linkedin_url: "",
        email: "",
        sort_order: 3,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-secretary",
        name: "Nitesh Yadav",
        position: {
          en: "Secretary, Executive Member, Advisor & Fundraiser",
          ne: "सचिव, कार्यसमिति सदस्य, सल्लाहकार तथा कोष संकलक",
        },
        category: "executive",
        categories: ["executive", "advisory"],
        bio: {
          en: "Nitesh Yadav serves as Secretary, Executive Committee Member, Advisor, and Fundraiser at United Youth Crew of Nepal (UYCON). He plays a key role in organizational governance, strategic guidance, and resource mobilization to empower youth-led social initiatives.",
          ne: "नितेश यादव युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का सचिव, कार्यसमिति सदस्य, सल्लाहकार तथा कोष संकलक हुनुहुन्छ। उहाँ युवा–नेतृत्व सामाजिक पहलहरूलाई सशक्त बनाउन संस्थागत सुशासन, रणनीतिक मार्गदर्शन तथा स्रोत परिचालनमा महत्वपूर्ण भूमिका निर्वाह गर्नुहुन्छ।",
        },
        photo_url: "/images/team-nitesh-secretary.png",
        linkedin_url: "",
        email: "",
        sort_order: 4,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-joint-secretary",
        name: "Kundan Kumar Mandal",
        position: {
          en: "Joint Secretary, Executive Member & Program Coordinator",
          ne: "सह-सचिव, कार्यसमिति सदस्य तथा कार्यक्रम संयोजक",
        },
        category: "executive",
        categories: ["executive", "coordinator"],
        bio: {
          en: "Kundan Kumar Mandal serves as Joint Secretary, Executive Member, and Program Coordinator of United Youth Crew of Nepal (UYCON). He leads field program coordination, youth mobilization, and community initiatives in education, awareness, health, and environmental conservation.",
          ne: "कुन्दन कुमार मण्डल युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का सह-सचिव, कार्यसमिति सदस्य तथा कार्यक्रम संयोजक हुनुहुन्छ। उहाँले कार्यक्रम समन्वय, युवा परिचालन तथा शिक्षा, जनचेतना, स्वास्थ्य र वातावरण संरक्षणसम्बन्धी सामुदायिक पहलहरूमा सक्रिय भूमिका निर्वाह गर्नुहुन्छ।",
        },
        photo_url: "/images/team-joint-secretary.png",
        linkedin_url: "",
        email: "",
        sort_order: 5,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-2",
        name: "Saroj Kumar Sah",
        position: {
          en: "Executive Member, Social Media Handler & Fundraiser",
          ne: "कार्यसमिति सदस्य, सामाजिक सञ्जाल व्यवस्थापक तथा कोष संकलक",
        },
        category: "executive",
        bio: {
          en: "Saroj Kumar Sah is an Executive Committee Member, Social Media Handler, and Fundraiser at United Youth Crew of Nepal (UYCON). He manages UYCON's digital outreach and fundraising support while actively contributing to community programs and volunteer coordination.",
          ne: "सरोज कुमार साह युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का कार्यसमिति सदस्य, सामाजिक सञ्जाल व्यवस्थापक तथा कोष संकलक हुनुहुन्छ। उहाँ संस्थाको डिजिटल प्रचारप्रसार र कोष संकलन सहयोगसँगै सामुदायिक अभियान र स्वयंसेवक समन्वयमा सक्रिय योगदान पुर्‍याउनुहुन्छ।",
        },
        photo_url: "/images/team-executive-member.png",
        linkedin_url: "",
        email: "",
        sort_order: 6,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-fundraiser",
        name: "Hemant Kumar Mandal",
        position: {
          en: "Executive Member, Spokesperson & Fundraiser",
          ne: "कार्यसमिति सदस्य, प्रवक्ता तथा कोष संकलक",
        },
        category: "executive",
        bio: {
          en: "Hemant Kumar Mandal serves as an Executive Committee Member, Spokesperson, and Fundraiser at United Youth Crew of Nepal (UYCON). He represents the organization in public communication while leading resource mobilization, donor outreach, and community fundraising efforts to sustain youth-driven programs.",
          ne: "हेमन्त कुमार मण्डल युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का कार्यसमिति सदस्य, प्रवक्ता तथा कोष संकलक हुनुहुन्छ। उहाँ सार्वजनिक संवादमा संस्थाको प्रतिनिधित्व गर्दै युवा–नेतृत्व कार्यक्रमहरूलाई दिगो बनाउन स्रोत परिचालन र सामुदायिक कोष संकलन अभियानमा सक्रिय हुनुहुन्छ।",
        },
        photo_url: "/images/team-fundraiser.png",
        linkedin_url: "",
        email: "",
        sort_order: 7,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-fundraiser-dharmendra",
        name: "Dharmendra Kumar Sah",
        position: {
          en: "Executive Member, Fundraiser & Program Coordinator",
          ne: "कार्यसमिति सदस्य, कोष संकलक तथा कार्यक्रम संयोजक",
        },
        category: "executive",
        categories: ["executive", "coordinator"],
        bio: {
          en: "Dharmendra Kumar Sah serves as an Executive Committee Member, Fundraiser, and Program Coordinator at United Youth Crew of Nepal (UYCON). He coordinates community programs while supporting fundraising campaigns, partnership building, and youth empowerment initiatives.",
          ne: "धर्मेन्द्र कुमार साह युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) का कार्यसमिति सदस्य, कोष संकलक तथा कार्यक्रम संयोजक हुनुहुन्छ। उहाँ सामुदायिक कार्यक्रमहरूको समन्वयसँगै कोष संकलन अभियान, साझेदारी विस्तार तथा युवा सशक्तीकरणका पहलहरूमा सक्रिय योगदान पुर्‍याउनुहुन्छ।",
        },
        photo_url: "/images/team-dharmendra.png",
        linkedin_url: "",
        email: "",
        sort_order: 8,
        is_active: true,
        is_placeholder: false,
      },
      {
        id: "tm-fundraiser-jyoti",
        name: "Jyoti Shah",
        position: {
          en: "Executive Member & Fundraiser",
          ne: "कार्यसमिति सदस्य तथा कोष संकलक",
        },
        category: "executive",
        bio: {
          en: "Jyoti Shah serves as an Executive Committee Member and Fundraiser at United Youth Crew of Nepal (UYCON). She contributes to fundraising initiatives, community engagement, and youth-led programs focused on education, health, and social empowerment.",
          ne: "ज्योति शाह युनाइटेड युथ क्रिउ अफ नेपाल (UYCON) की कार्यसमिति सदस्य तथा कोष संकलक हुनुहुन्छ। उहाँ शिक्षा, स्वास्थ्य र सामाजिक सशक्तीकरणमा केन्द्रित युवा–नेतृत्व कार्यक्रम, कोष संकलन तथा सामुदायिक सहभागितामा सक्रिय योगदान पुर्‍याउनुहुन्छ।",
        },
        photo_url: "/images/team-jyoti.png",
        linkedin_url: "",
        email: "",
        sort_order: 9,
        is_active: true,
        is_placeholder: false,
      },
    ],
    map_locations: [
      {
        id: "map-morang",
        district: "Morang",
        municipality: "Purbanchal Baal Ashram, Biratnagar",
        province: "Koshi Province",
        latitude: 26.4525,
        longitude: 87.2718,
        category: "education",
        categories: ["education", "environment", "awareness"],
        title: {
          en: "Purbanchal Baal Ashram, Biratnagar",
          ne: "पूर्वाञ्चल बाल आश्रम, विराटनगर",
        },
        description: {
          en: "On 2083 Mangsir 13, UYCON conducted Distribution of Educational Materials, Tree Plantation, and Food Relief Initiative at Purbanchal Baal Ashram, Biratnagar, Morang.",
          ne: "२०८३ मङ्सिर १३ गते UYCON ले पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा शैक्षिक सामग्री वितरण, वृक्षारोपण र खाद्य राहत पहल कार्यक्रम सम्पन्न गरेको छ।",
        },
        programs_count: 3,
        beneficiaries_count: 40,
        beneficiaries_suffix: "+",
        is_verified: true,
        photo_url: "/images/program-purbanchal-education.jpg",
        project_names:
          "Distribution of Educational Materials, Tree Plantation, Food Relief Initiative (2083 Mangsir 13)",
      },
      {
        id: "map-sunsari",
        district: "Sunsari",
        municipality: "Koshi Rural Municipality-2",
        province: "Koshi Province",
        latitude: 26.5833,
        longitude: 87.0667,
        category: "health",
        categories: ["health"],
        title: {
          en: "Koshi Rural Municipality-2, Sunsari",
          ne: "कोशी गाउँपालिका-२, सुनसरी",
        },
        description: {
          en: "UYCON's official base in Sunsari Nepal, Koshi Rural Municipality-2 and upcoming site for Health Awareness (date not fixed yet).",
          ne: "कोशी गाउँपालिका-२, सुनसरीस्थित UYCON को आधिकारिक क्षेत्र तथा आगामी स्वास्थ्य सचेतना कार्यक्रमको स्थान।",
        },
        programs_count: 0,
        beneficiaries_count: null,
        is_verified: true,
        photo_url: "/images/focus-health.jpg",
        project_names: "Health Awareness (Upcoming — Date not fixed yet)",
      },
    ],
    partners_donors: [],
    gallery_items: [
      {
        id: "gal-1",
        title: {
          en: "Student Learning Circle & Study Supplies",
          ne: "विद्यार्थी सिकाइ संवाद तथा शैक्षिक सामग्री",
        },
        media_type: "image",
        media_url: "/images/event-1.jpg",
        category: "education",
        event_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        description: {
          en: "Children seated together with books and learning materials during UYCON's educational support visit at Purbanchal Baal Ashram, Biratnagar, Morang.",
          ne: "पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा UYCON को शैक्षिक सहयोग भ्रमणका क्रममा पुस्तक र अध्ययन सामग्रीसहित बसेका बालबालिकाहरू।",
        },
        is_featured: true,
      },
      {
        id: "gal-2",
        title: {
          en: "UYCON Community Outreach With Ashram Residents",
          ne: "आश्रमका बासिन्दा र बालबालिकासँग UYCON को सामुदायिक अभियान",
        },
        media_type: "image",
        media_url: "/images/event-2.jpg",
        category: "general",
        event_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        description: {
          en: "UYCON youth volunteers, resident children, and caretakers gathered together with the official program banner at Purbanchal Baal Ashram.",
          ne: "पूर्वाञ्चल बाल आश्रममा आधिकारिक कार्यक्रम ब्यानरसहित UYCON का युवा स्वयंसेवक, बालबालिका तथा संरक्षकहरू।",
        },
        is_featured: true,
      },
      {
        id: "gal-3",
        title: {
          en: "Direct Distribution of Educational Materials",
          ne: "प्रत्यक्ष शैक्षिक सामग्री वितरण",
        },
        media_type: "image",
        media_url: "/images/event-3.jpg",
        category: "education",
        event_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        description: {
          en: "A UYCON volunteer personally handing notebooks and educational supplies to a young student during the Biratnagar outreach.",
          ne: "विराटनगर अभियानका क्रममा एक युवा स्वयंसेवकले विद्यार्थीलाई कापी तथा शैक्षिक सामग्री हस्तान्तरण गर्दै।",
        },
        is_featured: true,
      },
      {
        id: "gal-4",
        title: {
          en: "UYCON Youth Volunteers at Tree Plantation Drive",
          ne: "वृक्षारोपण अभियानमा UYCON युवा स्वयंसेवक टोली",
        },
        media_type: "image",
        media_url: "/images/event-4.jpg",
        category: "environment",
        event_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        description: {
          en: "The UYCON volunteer team outdoors with the campaign banner during the tree plantation and community relief program in Biratnagar, Morang.",
          ne: "विराटनगर, मोरङमा आयोजित वृक्षारोपण तथा सामुदायिक राहत कार्यक्रमका क्रममा UYCON का स्वयंसेवकहरू।",
        },
        is_featured: true,
      },
    ],
    articles: [
      {
        id: "art-our-biratnagar-2026",
        slug: "our-biratnagar-coverage-purbanchal-baal-ashram",
        kind: "news",
        title: {
          en: "Our Biratnagar Features UYCON's Tree Plantation, Awareness & Distribution Program",
          ne: "Our Biratnagar मा UYCON को वृक्षारोपण, सचेतना तथा सामग्री वितरण समाचार प्रकाशित",
        },
        excerpt: {
          en: "Local media outlet Our Biratnagar reported on United Youth Crew of Nepal (UYCON)'s tree plantation, awareness campaign, and educational & food material distribution at Purbanchal Baal Ashram, Biratnagar.",
          ne: "युनाइटेड युथ क्रु अफ नेपाल (यूकोन) द्वारा विराटनगरस्थित पूर्वाञ्चल बाल आश्रममा वृक्षारोपण कार्यक्रम, सचेतना अभियान तथा शैक्षिक र खाद्यान्न सामग्री वितरण कार्यक्रम सम्पन्न गरिएको समाचार Our Biratnagar मा प्रकाशित भएको छ।",
        },
        content: {
          en: "Reported by: Our Biratnagar\nDate: 29 Nov 2026\nLocation: Purbanchal Baal Ashram, Biratnagar, Morang\n\nSummary of Coverage:\nUnited Youth Crew of Nepal (UYCON) successfully completed a tree plantation program, social awareness campaign, and distribution of educational and food materials at Purbanchal Baal Ashram in Biratnagar. According to Our Biratnagar, the initiative was organized with the objective of fulfilling social responsibility, protecting the environment, and making a positive contribution to children's education and standard of living.\n\nOriginal Nepali Dispatch (Our Biratnagar):\nयुनाइटेड युथ क्रु अफ नेपाल (यूकोन) द्वारा विराटनगरस्थित पूर्वाञ्चल बाल आश्रममा वृक्षारोपण कार्यक्रम, सचेतना अभियान तथा शैक्षिक र खाद्यान्न सामग्री वितरण कार्यक्रम सम्पन्न गरिएको छ। सामाजिक उत्तरदायित्व, वातावरण संरक्षण तथा बालबालिकाको शिक्षा र जीवनस्तरमा सकारात्मक योगदान पुर्‍याउने उद्देश्यले उक्त कार्यक्रम आयोजना गरिएको हो।",
          ne: "स्रोत: Our Biratnagar (हाम्रो विराटनगर)\nमिति: २९ नोभेम्बर २०२६ (29 Nov 2026)\nस्थान: पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङ\n\nप्रकाशित समाचार विवरण:\nयुनाइटेड युथ क्रु अफ नेपाल (यूकोन) द्वारा विराटनगरस्थित पूर्वाञ्चल बाल आश्रममा वृक्षारोपण कार्यक्रम, सचेतना अभियान तथा शैक्षिक र खाद्यान्न सामग्री वितरण कार्यक्रम सम्पन्न गरिएको छ। सामाजिक उत्तरदायित्व, वातावरण संरक्षण तथा बालबालिकाको शिक्षा र जीवनस्तरमा सकारात्मक योगदान पुर्‍याउने उद्देश्यले उक्त कार्यक्रम आयोजना गरिएको हो।",
        },
        cover_image: "/images/event-2.jpg",
        author_name: "Our Biratnagar",
        category: "Media Coverage",
        published_at: "29 Nov 2026",
        is_published: true,
        is_placeholder: false,
      },
    ],
    press_coverage: [
      {
        id: "press-our-biratnagar-2026",
        title: {
          en: "UYCON Completes Tree Plantation, Awareness & Educational/Food Distribution at Purbanchal Baal Ashram",
          ne: "युनाइटेड युथ क्रु अफ नेपाल (यूकोन) द्वारा पूर्वाञ्चल बाल आश्रममा वृक्षारोपण, सचेतना तथा शैक्षिक र खाद्यान्न वितरण सम्पन्न",
        },
        outlet_name: "Our Biratnagar",
        published_date: "29 Nov 2026",
        source_url: "/resources/our-biratnagar-coverage-purbanchal-baal-ashram",
        summary: {
          en: "Our Biratnagar covered UYCON's social responsibility initiative at Purbanchal Baal Ashram in Biratnagar focused on environmental conservation, public awareness, and supporting children's education and wellbeing.",
          ne: "सामाजिक उत्तरदायित्व, वातावरण संरक्षण तथा बालबालिकाको शिक्षा र जीवनस्तरमा सकारात्मक योगदान पुर्‍याउने उद्देश्यले विराटनगरस्थित पूर्वाञ्चल बाल आश्रममा UYCON ले आयोजना गरेको कार्यक्रमबारे Our Biratnagar मा प्रकाशित समाचार।",
        },
        is_placeholder: false,
      },
    ],
    documents: [
      {
        id: "doc-cert-dao",
        title: {
          en: "NGO Registration Certificate — DAO Sunsari (Reg. No. 3756/083/84)",
          ne: "संस्था दर्ताको प्रमाण-पत्र — जिल्ला प्रशासन कार्यालय, सुनसरी (दर्ता नं. ३७५६/०८३/८४)",
        },
        category: "certificate",
        fiscal_year: "Reg. 2083 B.S.",
        publication_date: "2083/08/09 B.S.",
        description: {
          en: "Official Registration Certificate issued by the District Administration Office (DAO), Sunsari, under the Associations Registration Act 2034 (Reg. No. 3756/083/84, Koshi Rural Municipality-2).",
          ne: "संस्था दर्ता ऐन २०३४ बमोजिम जिल्ला प्रशासन कार्यालय, सुनसरीबाट जारी आधिकारिक दर्ता प्रमाणपत्र (दर्ता नं. ३७५६/०८३/८४, कोशी गाउँपालिका–२)।",
        },
        file_url: "/uploads/documents/uycon-dao-registration-certificate.pdf",
        file_size_label: "123 KB PDF",
        preview_image: "/images/cert-dao-registration.jpg",
        is_published: true,
        is_placeholder: false,
      },
      {
        id: "doc-cert-pan",
        title: {
          en: "Permanent Account Number (PAN) Certificate — PAN 625363841",
          ne: "स्थायी लेखा नम्बर (PAN) दर्ता प्रमाण पत्र — प्यान नं. ६२५३६३८४१",
        },
        category: "certificate",
        fiscal_year: "PAN 625363841",
        publication_date: "2083/08/10 B.S.",
        description: {
          en: "Official Permanent Account Number (PAN) Registration Certificate issued by the Inland Revenue Office, Itahari (Ministry of Finance, Government of Nepal) for United Youth Crew of Nepal.",
          ne: "अर्थ मन्त्रालय, आन्तरिक राजस्व विभाग, आन्तरिक राजस्व कार्यालय इटहरीबाट युनाइटेड युथ क्रिउ अफ नेपालको नाममा जारी आधिकारिक स्थायी लेखा नम्बर (PAN) दर्ता प्रमाणपत्र।",
        },
        file_url: "/uploads/documents/uycon-pan-registration-certificate.pdf",
        file_size_label: "123 KB PDF",
        preview_image: "/images/cert-pan-registration.jpg",
        is_published: true,
        is_placeholder: false,
      },
      {
        id: "doc-constitution-placeholder",
        title: {
          en: "[Placeholder] Organizational Constitution (Bidhan)",
          ne: "[नमूना] संस्थाको विधान (Constitution)",
        },
        category: "constitution",
        fiscal_year: "Governance",
        publication_date: "Pending Official Upload",
        description: {
          en: "Official organizational statute and governance framework.",
          ne: "संस्थाको आधिकारिक विधान र सुशासन ढाँचा।",
        },
        file_url: "/api/documents/placeholder?doc=constitution",
        file_size_label: "Template Info PDF",
        is_published: true,
        is_placeholder: true,
      },
      {
        id: "doc-child-protection",
        title: {
          en: "[Placeholder] Child Protection & Safeguarding Policy",
          ne: "[नमूना] बाल संरक्षण तथा सुरक्षा नीति",
        },
        category: "child_protection",
        fiscal_year: "Policy",
        publication_date: "Pending Official Upload",
        description: {
          en: "Zero-tolerance safeguarding standards governing all UYCON programs, staff, and volunteers.",
          ne: "UYCON का सबै कार्यक्रम र स्वयंसेवकहरूमा लागू हुने बाल संरक्षण नीति।",
        },
        file_url: "/api/documents/placeholder?doc=child-protection-policy",
        file_size_label: "Template Info PDF",
        is_published: true,
        is_placeholder: true,
      },
      {
        id: "doc-code-conduct",
        title: {
          en: "[Placeholder] Volunteer & Staff Code of Conduct",
          ne: "[नमूना] स्वयंसेवक तथा कर्मचारी आचारसंहिता",
        },
        category: "code_of_conduct",
        fiscal_year: "Policy",
        publication_date: "Pending Official Upload",
        description: {
          en: "Ethical conduct, integrity, anti-harassment, and community respect standards.",
          ne: "नैतिक आचरण, इमानदारी र समुदायप्रतिको सम्मानसम्बन्धी मापदण्ड।",
        },
        file_url: "/api/documents/placeholder?doc=code-of-conduct",
        file_size_label: "Template Info PDF",
        is_published: true,
        is_placeholder: true,
      },
      {
        id: "doc-partnership-profile",
        title: {
          en: "[Placeholder] UYCON Organizational Profile & Partnership Proposal",
          ne: "[नमूना] UYCON संस्थागत परिचय तथा साझेदारी प्रस्ताव",
        },
        category: "partnership_profile",
        fiscal_year: "2026",
        publication_date: "Pending Official Upload",
        description: {
          en: "Downloadable institutional capability profile and concept note template for prospective NGOs, INGOs, and CSR partners.",
          ne: "सम्भावित साझेदार संस्थाहरूका लागि संस्थागत परिचय र अवधारणा पत्र।",
        },
        file_url: "/api/documents/placeholder?doc=partnership-profile",
        file_size_label: "Template Info PDF",
        is_published: true,
        is_placeholder: true,
      },
    ],
    faqs: [
      {
        id: "faq-1",
        category: "About UYCON",
        question: {
          en: "What is United Youth Crew of Nepal (UYCON)?",
          ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) के हो?",
        },
        answer: {
          en: "United Youth Crew of Nepal (UYCON) is a youth-led non-governmental organization dedicated to education, social awareness, community health, environmental action, youth empowerment, and transparent community development.",
          ne: "युनाइटेड युथ क्रु अफ नेपाल (UYCON) शिक्षा, सामाजिक सचेतना, सामुदायिक स्वास्थ्य, वातावरण संरक्षण, युवा सशक्तीकरण र पारदर्शी सामुदायिक विकासमा समर्पित युवा-नेतृत्वको गैर-सरकारी संस्था हो।",
        },
        sort_order: 1,
      },
      {
        id: "faq-2",
        category: "Volunteering",
        question: {
          en: "How can I join UYCON as a volunteer or intern?",
          ne: "म UYCON मा स्वयंसेवक वा प्रशिक्षार्थी (Intern) को रूपमा कसरी आबद्ध हुन सक्छु?",
        },
        answer: {
          en: "You can apply online through our Get Involved page or dedicated Volunteer Portal. Once submitted, our coordination team reviews your skills, preferred district, and availability.",
          ne: "तपाईँले 'संलग्न हुनुहोस्' पृष्ठ वा समर्पित स्वयंसेवक पोर्टलमार्फत अनलाइन आवेदन दिन सक्नुहुन्छ। हाम्रो टोलीले तपाईँको सीप र उपलब्धता अनुसार समन्वय गर्नेछ।",
        },
        sort_order: 2,
      },
      {
        id: "faq-3",
        category: "Partnerships",
        question: {
          en: "How can NGOs, INGOs, municipalities, or corporate CSR teams partner with UYCON?",
          ne: "गैर-सरकारी संस्था, अन्तर्राष्ट्रिय संस्था, स्थानीय तह वा कर्पोरेट CSR ले UYCON सँग कसरी सहकार्य गर्न सक्छन्?",
        },
        answer: {
          en: "Visit our Partnership page to review collaboration models, download our organizational portfolio, and submit a Partnership Inquiry form directly to our leadership team.",
          ne: "साझेदारी पृष्ठमा गई सहकार्यका अवसरहरू हेर्न, संस्थागत परिचय डाउनलोड गर्न र साझेदारी फारम भर्न सकिन्छ।",
        },
        sort_order: 3,
      },
      {
        id: "faq-4",
        category: "Transparency",
        question: {
          en: "Where can donors and the public verify UYCON's registration and audit reports?",
          ne: "दातृ निकाय र सर्वसाधारणले UYCON को दर्ता र लेखापरीक्षण प्रतिवेदन कहाँ हेर्न सक्छन्?",
        },
        answer: {
          en: "Official DAO registration and PAN certificates are available right now in our Transparency & Accountability Portal. As UYCON is in its inaugural year (established 2083/08/09 B.S.), our first annual organizational report and independent CA audit report will be published after the close of our first fiscal year.",
          ne: "आधिकारिक जि.प्र.का. दर्ता र प्यान प्रमाणपत्रहरू अहिले नै हाम्रो पारदर्शिता तथा जवाफदेहिता पोर्टलमा उपलब्ध छन्। UYCON आफ्नो स्थापना वर्ष (२०८३/०८/०९ वि.सं.) मा रहेकाले प्रथम वार्षिक प्रतिवेदन र स्वतन्त्र लेखापरीक्षण प्रतिवेदन पहिलो आर्थिक वर्ष समाप्त भएपछि प्रकाशित गरिनेछ।",
        },
        sort_order: 4,
      },
    ],
    success_stories: [
      {
        id: "story-purbanchal-edu",
        title: {
          en: "Educational Materials Distribution at Purbanchal Baal Ashram",
          ne: "पूर्वाञ्चल बाल आश्रममा शैक्षिक सामग्री वितरण",
        },
        person_name: "UYCON Volunteer Crew",
        role_label: {
          en: "Education & Learning Support",
          ne: "शिक्षा तथा सिकाइ सहयोग",
        },
        category: "education",
        summary: {
          en: "UYCON volunteers distributed notebooks, stationery, and learning essentials to children at Purbanchal Baal Ashram to support continuous schooling.",
          ne: "UYCON का स्वयंसेवकहरूले पूर्वाञ्चल बाल आश्रमका बालबालिकाहरूलाई निरन्तर अध्ययनका लागि कापी तथा शैक्षिक सामग्री वितरण गरेका छन्।",
        },
        story: {
          en: "Quality education transforms quality of life by nurturing confidence, literacy, and equal opportunity.\n\nOn 2083 Mangsir 13 at Purbanchal Baal Ashram in Biratnagar, Morang, United Youth Crew of Nepal (UYCON) volunteers personally distributed notebooks, stationery, and everyday study materials to young students, encouraging curiosity and continuity in learning.",
          ne: "गुणस्तरीय शिक्षाले बालबालिकामा आत्मविश्वास, ज्ञान र उज्ज्वल भविष्यको आधार निर्माण गर्दछ।\n\n२०८३ मङ्सिर १३ गते पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा UYCON का स्वयंसेवकहरूले विद्यार्थीहरूलाई कापी, कलम तथा आवश्यक शैक्षिक सामग्री हस्तान्तरण गरी नियमित अध्ययनका लागि प्रोत्साहन गरेका छन्।",
        },
        program_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        activities: [
          "Notebook & Stationery Distribution",
          "Student Encouragement Session",
        ],
        beneficiaries_count: 40,
        impact_metric: {
          en: "40+ Children Supported",
          ne: "४०+ बालबालिका लाभान्वित",
        },
        is_verified: true,
        photo_url: "/images/program-purbanchal-education.jpg",
        consent_obtained: true,
        is_placeholder: false,
        is_published: true,
      },
      {
        id: "story-purbanchal-care",
        title: {
          en: "Food & Essential Supplies Support at Purbanchal Baal Ashram",
          ne: "पूर्वाञ्चल बाल आश्रममा खाद्य तथा अत्यावश्यक सामग्री सहयोग",
        },
        person_name: "UYCON Care Initiative",
        role_label: {
          en: "Community Care & Humanitarian Support",
          ne: "सामुदायिक हेरचाह तथा मानवीय सहयोग",
        },
        category: "community_care",
        summary: {
          en: "Sacks of rice and essential food rations were delivered to Purbanchal Baal Ashram caretakers to strengthen daily nutrition for resident children.",
          ne: "आश्रमका बालबालिकाको दैनिक पोषणका लागि पूर्वाञ्चल बाल आश्रममा चामल तथा अत्यावश्यक खाद्य सामग्री हस्तान्तरण गरिएको छ।",
        },
        story: {
          en: "Food security and proper nutrition are foundational to children's health, immunity, and ability to learn.\n\nOn 2083 Mangsir 13, UYCON volunteers visited Purbanchal Baal Ashram in Biratnagar, Morang and handed over rice sacks and essential food supplies directly to the ashram caretakers as part of our Community Care & Humanitarian Support pillar.",
          ne: "खाद्य सुरक्षा र सन्तुलित पोषण बालबालिकाको स्वास्थ्य र सिकाइको आधार हो।\n\n२०८३ मङ्सिर १३ गते UYCON का स्वयंसेवकहरूले विराटनगर, मोरङस्थित पूर्वाञ्चल बाल आश्रममा चामल तथा अत्यावश्यक खाद्य सामग्री आश्रम संरक्षकहरूलाई प्रत्यक्ष हस्तान्तरण गरेका छन्।",
        },
        program_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        activities: [
          "Rice & Food Ration Distribution",
          "Children's Home Support",
        ],
        beneficiaries_count: 40,
        impact_metric: {
          en: "40+ Children Supported",
          ne: "४०+ बालबालिका लाभान्वित",
        },
        is_verified: true,
        photo_url: "/images/program-purbanchal-food.jpg",
        consent_obtained: true,
        is_placeholder: false,
        is_published: true,
      },
      {
        id: "story-purbanchal-env",
        title: {
          en: "Tree Plantation Drive — Green Nepal, Healthy Nepal",
          ne: "हरित नेपाल, स्वस्थ नेपाल — वृक्षारोपण अभियान",
        },
        person_name: "UYCON Green Crew",
        role_label: {
          en: "Environmental Protection",
          ne: "वातावरण संरक्षण",
        },
        category: "environment",
        summary: {
          en: "UYCON volunteers and local guardians planted and safeguarded tree saplings at Purbanchal Baal Ashram under the Green Nepal, Healthy Nepal banner.",
          ne: "‘हरित नेपाल, स्वस्थ नेपाल’ अभियानअन्तर्गत UYCON का स्वयंसेवक र स्थानीय अभिभावकहरूले पूर्वाञ्चल बाल आश्रम परिसरमा वृक्षारोपण गरेका छन्।",
        },
        story: {
          en: "Healthy green spaces nurture cleaner air, ecological balance, and climate-resilient communities.\n\nOn 2083 Mangsir 13 at Purbanchal Baal Ashram, Biratnagar, Morang, UYCON volunteers partnered with local residents and caretakers to plant young tree saplings and establish shared care for long-term survival.",
          ne: "हरियाली र वृक्षारोपणले स्वच्छ हावा, जैविक विविधता र स्वस्थ वातावरण निर्माण गर्दछ।\n\n२०८३ मङ्सिर १३ गते पूर्वाञ्चल बाल आश्रम, विराटनगर, मोरङमा UYCON का स्वयंसेवक र स्थानीय समुदायको सहकार्यमा बिरुवा रोपण तथा संरक्षण कार्य सम्पन्न गरिएको छ।",
        },
        program_date: "2083 Mangsir 13",
        location: "Purbanchal Baal Ashram, Biratnagar, Morang",
        activities: [
          "Native Sapling Plantation",
          "Community Sapling Stewardship",
        ],
        beneficiaries_count: 40,
        impact_metric: {
          en: "40+ Participants & Community Members",
          ne: "४०+ सहभागी तथा समुदाय सदस्य",
        },
        is_verified: true,
        photo_url: "/images/program-purbanchal-environment.jpg",
        consent_obtained: true,
        is_placeholder: false,
        is_published: true,
      },
    ],
    testimonials: [],
    volunteer_applications: [],
    membership_applications: [],
    internship_applications: [],
    partnership_inquiries: [],
    contact_submissions: [],
    newsletter_subscribers: [],
    admin_users: [
      {
        id: "admin-root",
        email: bootstrapEmail,
        name: "UYCON Chief Administrator",
        role: "super_admin",
        password_hash: passwordHash,
        created_at: new Date().toISOString(),
      },
    ],
  };
}
