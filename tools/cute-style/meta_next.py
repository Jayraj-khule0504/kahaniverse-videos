# meta_next.py — Instagram/YouTube text for EP16-29, and a helper to add them to schedule.json.
# python3 meta_next.py add EP [EP...]  -> appends/updates entries in mahabharat/schedule.json
import sys, json, os, datetime
BASE = 'https://raw.githubusercontent.com/Jayraj-khule0504/kahaniverse-videos/main/mahabharat/'
START = datetime.date(2026, 12, 9)  # EP16 (posted manually on Dec 9)
TAIL = '#mahabharat #mahabharata #mahabharatstories #sanatandharma #hindumythology #indianmythology #mythology #bhagavadgita #hindistories #kahani #animation #animatedstory #reelsindia #trendingreels #viralreels #explorepage #kahaniverse'
YT_TAIL = ['mahabharat', 'mahabharata', 'mahabharat in hindi', 'hindu mythology', 'sanatan dharma', 'mahabharat shorts', 'kahaniverse']
E = {
 16: dict(slug='ep16_garbh_chakravyuh', part='अभिमन्यु भाग 1', title='गर्भ में चक्रव्यूह', emoji='🌀',
   hook='जिसने माँ के गर्भ में ही युद्ध सीख लिया… वह था अभिमन्यु 🌀✨',
   body='एक रात अर्जुन सुभद्रा को चक्रव्यूह तोड़ने का राज़ बता रहे थे… और गर्भ में नन्हा अभिमन्यु हर शब्द सुन रहा था। पर कहानी पूरी होने से पहले सुभद्रा को नींद आ गई — अंदर जाना सीख लिया, बाहर आना नहीं।',
   next='अर्जुन का वीर पुत्र', q='क्या बच्चा गर्भ में सच में सीख सकता है?',
   tags='#abhimanyu #chakravyuh #arjun #subhadra #krishna', yt='गर्भ में सीखा चक्रव्यूह 🌀 | अभिमन्यु की कहानी',
   ytt=['abhimanyu', 'chakravyuh', 'abhimanyu story', 'abhimanyu garbh', 'arjun subhadra']),
 17: dict(slug='ep17_veer_putra', part='अभिमन्यु भाग 2', title='अर्जुन का वीर पुत्र', emoji='🏹',
   hook='सिर्फ़ सोलह साल का था… पर बड़े-बड़े योद्धा उससे डरते थे 🏹🔥',
   body='द्वारका में मामा कृष्ण और बलराम के पास पला अभिमन्यु… जिसके बाण हवा से तेज़ चलते थे। राजा विराट ने उत्तरा का हाथ अर्जुन को देना चाहा, पर अर्जुन ने कहा — वह मेरी शिष्या है। और उत्तरा बनी अभिमन्यु की दुल्हन।',
   next='चक्रव्यूह की चुनौती', q='अभिमन्यु के सबसे अच्छे गुरु कौन थे, कृष्ण या अर्जुन?',
   tags='#abhimanyu #uttara #arjun #krishna #balaram', yt='अर्जुन का वीर पुत्र 🏹 | अभिमन्यु और उत्तरा का विवाह',
   ytt=['abhimanyu', 'abhimanyu uttara', 'abhimanyu childhood', 'arjun son', 'krishna abhimanyu']),
 18: dict(slug='ep18_chakravyuh_chunauti', part='अभिमन्यु भाग 3', title='चक्रव्यूह की चुनौती', emoji='⚔️',
   hook='एक ऐसा जाल… जिसमें घुसने की हिम्मत सिर्फ़ एक बालक ने की ⚔️',
   body='कुरुक्षेत्र का तेरहवाँ दिन — द्रोणाचार्य ने रचा चक्रव्यूह। अर्जुन दूर थे, युधिष्ठिर चिंता में थे… तब अभिमन्यु बोला — मैं अंदर जाना जानता हूँ, बाहर निकलना नहीं। और उसका रथ व्यूह की ओर दौड़ पड़ा।',
   next='अकेला योद्धा', q='क्या युधिष्ठिर को अभिमन्यु को भेजना चाहिए था?',
   tags='#abhimanyu #chakravyuh #drona #yudhishthir #kurukshetra', yt='चक्रव्यूह की चुनौती ⚔️ | अभिमन्यु ने ली ज़िम्मेदारी',
   ytt=['chakravyuh', 'abhimanyu chakravyuh', 'drona chakravyuh', 'kurukshetra day 13', 'abhimanyu story hindi']),
 19: dict(slug='ep19_akela_yoddha', part='अभिमन्यु भाग 4', title='अकेला योद्धा', emoji='🛡️',
   hook='पीछे का द्वार बंद हो गया… और अभिमन्यु अंदर अकेला रह गया 🛡️',
   body='शिव के वरदान से जयद्रथ ने पांडवों को द्वार पर ही रोक दिया। अंदर सोलह साल का अभिमन्यु अकेला पूरी कौरव सेना से लड़ा — द्रोण, कर्ण, अश्वत्थामा पीछे हटे, और दुर्योधन का बेटा लक्ष्मण गिर पड़ा।',
   next='अभिमन्यु का बलिदान', q='क्या जयद्रथ ने पांडवों के साथ धोखा किया?',
   tags='#abhimanyu #jayadratha #chakravyuh #duryodhan #kurukshetra', yt='अकेला योद्धा 🛡️ | चक्रव्यूह में अभिमन्यु का पराक्रम',
   ytt=['abhimanyu', 'jayadratha', 'abhimanyu alone', 'chakravyuh story', 'abhimanyu bravery']),
 20: dict(slug='ep20_abhimanyu_balidan', part='अभिमन्यु भाग 5', title='अभिमन्यु का बलिदान', emoji='💔',
   hook='सात महारथी… और सामने एक अकेला बालक 💔',
   body='धनुष टूटा, रथ टूटा, तलवार टूटी… फिर भी अभिमन्यु रथ का पहिया उठाकर लड़ता रहा। आख़िर सात महारथियों के घेरे में वीर अभिमन्यु गिर पड़ा — और शाम को लौटे अर्जुन ने जयद्रथ वध की प्रतिज्ञा ली।',
   next='चिड़िया की आँख', q='क्या अभिमन्यु महाभारत का सबसे बहादुर योद्धा था?', nextLine='⏭️ अगला योद्धा: अर्जुन — कल सुबह 10 बजे',
   tags='#abhimanyu #abhimanyuvadh #chakravyuh #arjun #karna', yt='अभिमन्यु का बलिदान 💔 | सात महारथी और एक वीर बालक',
   ytt=['abhimanyu vadh', 'abhimanyu death', 'seven maharathi', 'abhimanyu chakravyuh', 'arjun pratigya']),
 21: dict(slug='ep21_chidiya_ki_aankh', part='अर्जुन भाग 1', title='चिड़िया की आँख', emoji='🎯',
   hook='सबको पूरा पेड़ दिखा… पर अर्जुन को सिर्फ़ एक आँख 🎯',
   body='गुरु द्रोण ने पूछा — तुम्हें क्या दिख रहा है? किसी को पेड़, किसी को डालियाँ, किसी को गुरुदेव दिखे… पर अर्जुन बोले — सिर्फ़ चिड़िया की आँख। और बाण सीधा निशाने पर लगा। यही है एकाग्रता की ताक़त।',
   next='द्रौपदी स्वयंवर', q='आपकी ज़िंदगी में वह चिड़िया की आँख क्या है?',
   tags='#arjun #dronacharya #focus #chidiyakiaankh #motivation', yt='चिड़िया की आँख 🎯 | अर्जुन की एकाग्रता की कहानी',
   ytt=['chidiya ki aankh', 'arjun focus story', 'drona arjun', 'arjun bird eye', 'motivational story hindi']),
 22: dict(slug='ep22_draupadi_swayamvar', part='अर्जुन भाग 2', title='द्रौपदी स्वयंवर', emoji='🐟',
   hook='एक ब्राह्मण उठा… और राजाओं से भरी सभा हैरान रह गई 🐟🏹',
   body='शर्त थी — पानी में परछाईं देखकर ऊपर घूमती मछली की आँख भेदनी। बड़े-बड़े राजा धनुष तक न उठा सके… पर ब्राह्मण के वेश में छिपे अर्जुन ने एक ही बाण में निशाना साध लिया। और फिर कुंती बोलीं — पाँचों भाई बाँट लो।',
   next='पाशुपतास्त्र', q='क्या कुंती की बात मानना सही था?',
   tags='#arjun #draupadi #swayamvar #kunti #pandavas', yt='द्रौपदी स्वयंवर 🐟 | अर्जुन ने भेदी मछली की आँख',
   ytt=['draupadi swayamvar', 'arjun draupadi', 'matsya bhed', 'pandavas draupadi', 'kunti']),
 23: dict(slug='ep23_pashupatastra', part='अर्जुन भाग 3', title='पाशुपतास्त्र', emoji='🔱',
   hook='अर्जुन ने एक शिकारी से युद्ध किया… और हार गए। वह शिकारी थे स्वयं महादेव 🔱',
   body='हिमालय पर तपस्या करते अर्जुन और एक शिकारी ने एक ही सूअर पर बाण चलाया। युद्ध हुआ, अर्जुन के सारे बाण बेअसर… फिर शिवलिंग पर चढ़ाई माला शिकारी के गले में दिखी। प्रसन्न महादेव ने दिया पाशुपतास्त्र। हर हर महादेव 🙏',
   next='गीता का उपदेश', q='क्या भगवान हमारी परीक्षा लेते हैं?',
   tags='#arjun #mahadev #shiva #kirat #pashupatastra #harharmahadev', yt='पाशुपतास्त्र 🔱 | जब अर्जुन ने महादेव से युद्ध किया',
   ytt=['pashupatastra', 'arjun shiva', 'kirat arjun', 'mahadev arjun', 'har har mahadev']),
 24: dict(slug='ep24_gita_updesh', part='अर्जुन भाग 4', title='गीता का उपदेश', emoji='🙏',
   hook='दुनिया का सबसे बड़ा धनुर्धर… युद्ध से ठीक पहले काँप उठा 🙏',
   body='सामने भीष्म, द्रोण और अपने ही परिवार को देखकर अर्जुन के हाथ से गांडीव गिर गया। तब कृष्ण ने दिया गीता का ज्ञान — कर्म करो, फल की चिंता मत करो। विराट रूप देखकर अर्जुन का मोह टूट गया। जय श्री कृष्ण 🙏',
   next='जयद्रथ वध', q='गीता की कौन सी बात आपको सबसे ज़्यादा प्रेरित करती है?',
   tags='#gita #bhagavadgita #krishna #arjun #virat #jaishreekrishna', yt='गीता का उपदेश 🙏 | कृष्ण ने अर्जुन को दिखाया विराट रूप',
   ytt=['bhagavad gita', 'gita updesh', 'krishna arjun', 'virat roop', 'jai shree krishna']),
 25: dict(slug='ep25_jayadratha_vadh', part='अर्जुन भाग 5', title='जयद्रथ वध', emoji='🌅',
   hook='सूरज डूबने से पहले जयद्रथ नहीं मरा… तो अर्जुन अग्नि में प्रवेश करेंगे 🔥🌅',
   body='अभिमन्यु के बदले की प्रतिज्ञा। कौरवों ने जयद्रथ को सेना के पीछे छिपा दिया… दिन ढलने लगा। तब कृष्ण की माया से सूरज ढक गया, जयद्रथ बाहर निकला — और कृष्ण बोले, अर्जुन देखो! सूरज अभी डूबा नहीं है।',
   next='विष और नागलोक', q='क्या कृष्ण की यह चाल सही थी?', nextLine='⏭️ अगला योद्धा: भीम — कल सुबह 10 बजे',
   tags='#arjun #jayadratha #krishna #abhimanyu #kurukshetra', yt='जयद्रथ वध 🌅 | अर्जुन की प्रतिज्ञा और कृष्ण की माया',
   ytt=['jayadratha vadh', 'arjun pratigya', 'krishna sun trick', 'abhimanyu revenge', 'kurukshetra day 14']),
 26: dict(slug='ep26_vish_naaglok', part='भीम भाग 1', title='विष और नागलोक', emoji='🐍',
   hook='भाई ने ज़हर दिया… और नदी में फेंक दिया। पर भीम लौट आए, पहले से भी ताक़तवर 🐍💪',
   body='जलन में दुर्योधन ने भीम की खीर में ज़हर मिलाया और उन्हें गंगा में फेंक दिया। भीम पहुँचे नागलोक — नागों के ज़हर ने खीर का ज़हर काट दिया, और नागराज वासुकि के दिव्य रस से मिली दस हज़ार हाथियों की ताक़त!',
   next='हिडिम्ब वध', q='क्या दुर्योधन की जलन ही महाभारत की जड़ थी?',
   tags='#bhim #bheem #duryodhan #naaglok #vasuki', yt='विष और नागलोक 🐍 | भीम को कैसे मिली 10,000 हाथियों की ताक़त',
   ytt=['bhim story', 'bheem naaglok', 'bhim poison', 'vasuki bhim', 'bhim strength']),
 27: dict(slug='ep27_hidimb_vadh', part='भीम भाग 2', title='हिडिम्ब वध', emoji='🌲',
   hook='जंगल में एक राक्षस आया… और भीम बोले — पहले मुझसे लड़ो 🌲👹',
   body='लाक्षागृह से बचकर पांडव जंगल पहुँचे। नरभक्षी हिडिम्ब ने बहन हिडिम्बा को भेजा… पर वह भीम पर मोहित हो गई। ग़ुस्से में आए हिडिम्ब को भीम ने भयंकर युद्ध में हराया — और हिडिम्बा से विवाह के बाद जन्मा वीर घटोत्कच।',
   next='कीचक वध', q='क्या आप घटोत्कच की कहानी जानते हैं?',
   tags='#bhim #bheem #hidimba #ghatotkach #pandavas', yt='हिडिम्ब वध 🌲 | भीम, हिडिम्बा और घटोत्कच',
   ytt=['hidimba', 'bhim hidimba', 'ghatotkach', 'hidimb vadh', 'bheem story hindi']),
 28: dict(slug='ep28_keechak_vadh', part='भीम भाग 3', title='कीचक वध', emoji='🌙',
   hook='रसोइया बनकर छिपे थे भीम… पर एक रात उन्होंने अपना असली रूप दिखाया 🌙💪',
   body='अज्ञातवास में भीम बने रसोइया बल्लभ और द्रौपदी बनीं सैरंध्री। घमंडी सेनापति कीचक रोज़ द्रौपदी को परेशान करता… तो भीम ने उसे आधी रात नृत्यशाला में बुलवाया — और अँधेरे में उसका अंत कर दिया।',
   next='दुर्योधन का अंत', q='क्या भीम ने सही किया?',
   tags='#bhim #bheem #keechak #draupadi #agyatvas', yt='कीचक वध 🌙 | जब रसोइया भीम ने दिखाया असली रूप',
   ytt=['keechak vadh', 'kichaka bhim', 'bhim draupadi', 'agyatvas', 'virat parva']),
 29: dict(slug='ep29_duryodhan_ant', part='भीम भाग 4', title='दुर्योधन का अंत', emoji='⚔️',
   hook='तेरह साल पहले एक प्रतिज्ञा ली थी… और अठारहवें दिन भीम ने उसे पूरा किया ⚔️',
   body='द्यूत सभा में द्रौपदी के अपमान पर भीम ने कसम खाई थी। कुरुक्षेत्र के अठारहवें दिन झील में छिपे दुर्योधन से गदा युद्ध हुआ… कृष्ण ने जाँघ पर हाथ मारकर इशारा किया — और भीम की गदा ने दुर्योधन की जंघा तोड़ दी।',
   next=None, q='क्या भीम का यह वार धर्म के अनुसार था?',
   tags='#bhim #bheem #duryodhan #gadayudh #kurukshetra', yt='दुर्योधन का अंत ⚔️ | भीम की प्रतिज्ञा पूरी हुई',
   ytt=['duryodhan death', 'bhim duryodhan', 'gada yudh', 'kurukshetra day 18', 'bhim pratigya']),
}
def entry(ep):
    m = E[ep]; d = START + datetime.timedelta(days=ep - 16)
    nl = m.get('nextLine') or (f"⏭️ अगला भाग: {m['next']} — कल सुबह 10 बजे" if m['next'] else '⏭️ अगला योद्धा जल्द आ रहा है — Follow करें!')
    ig = f"{m['hook']}\n\n{m['body']}\n\n📜 महाभारत के योद्धा — EP {ep}: {m['part']} · {m['title']}\n{nl}\n\n💬 Comment करें: {m['q']}\n🔔 Follow करें पूरी series के लिए 🙏\n\n{m['tags']} {TAIL}"
    ytn = f"⏭️ अगला भाग: {m['next']}" if m['next'] else '⏭️ अगला योद्धा जल्द आ रहा है'
    ytd = f"{m['hook']}\n\n{m['body']}\n\n📜 Series: महाभारत के योद्धा (Warriors of Mahabharat) — EP {ep}\n{ytn}\n\n🔔 Subscribe करें — हर दिन सुबह 10 बजे एक नया एपिसोड!\n💬 Comment करें: {m['q']}\n\n{m['tags']} #mahabharat #sanatandharma #shorts #kahaniverse"
    return {'date_ist': d.isoformat(), 'episode': ep, 'video_url': BASE + m['slug'] + '.mp4', 'cover_url': BASE + m['slug'] + '_cover.jpg',
            'instagram_caption': ig, 'youtube_title': f"{m['yt']} | महाभारत के योद्धा EP {ep} #shorts", 'youtube_description': ytd,
            'youtube_tags': m['ytt'] + YT_TAIL}
if __name__ == '__main__' and sys.argv[1] == 'add':
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'mahabharat', 'schedule.json')
    sch = json.load(open(p))
    for ep in map(int, sys.argv[2:]):
        e = entry(ep); sch = [x for x in sch if x.get('episode') != ep and x.get('date_ist') != e['date_ist']] + [e]
    sch.sort(key=lambda x: x['date_ist'])
    json.dump(sch, open(p, 'w'), ensure_ascii=False, indent=2); open(p, 'a').write('\n')
    print('schedule now has', len(sch), 'entries')
