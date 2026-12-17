// Nội dung khóa học. Mỗi từ: [chữ Hán, pinyin, Hán Việt, nghĩa, mẹo nhớ (tùy chọn)]
// Mẫu câu: {p: mẫu, e: giải thích, x: [[câu, pinyin, nghĩa], ...]}
// Hội thoại: [[người nói, câu, pinyin, nghĩa], ...]
window.COURSE = {
pron: [
 {id:"p1", title:"Bốn thanh điệu", sub:"Nền móng quan trọng nhất",
  intro:"Tiếng Trung có 4 thanh và 1 thanh nhẹ. Đổi thanh là đổi nghĩa, nên phải nghe ra và đọc đúng ngay từ đầu.",
  tones:[
   {n:1, mark:"ā", name:"Thanh 1", how:"Cao và bằng, giữ nguyên độ cao, hơi kéo dài. Giống thanh ngang tiếng Việt nhưng cao hơn.", ex:[["妈","mā","mẹ"],["八","bā","số 8"],["衣","yī","áo"]]},
   {n:2, mark:"á", name:"Thanh 2", how:"Đi lên từ giữa lên cao, gần giống dấu sắc nhưng chậm và rõ hơn.", ex:[["麻","má","cây gai"],["拔","bá","nhổ"],["姨","yí","dì"]]},
   {n:3, mark:"ǎ", name:"Thanh 3", how:"Xuống thấp rồi lên nhẹ, gần giống dấu hỏi. Khi nói nhanh thường chỉ đọc nửa đầu: thấp và trầm.", ex:[["马","mǎ","con ngựa"],["把","bǎ","nắm, cầm"],["椅","yǐ","ghế"]]},
   {n:4, mark:"à", name:"Thanh 4", how:"Rơi mạnh và dứt khoát từ cao xuống thấp, như khi ra lệnh \"Đi!\". Gần dấu huyền nhưng gắt hơn.", ex:[["骂","mà","mắng"],["爸","bà","bố"],["亿","yì","trăm triệu"]]},
   {n:0, mark:"a", name:"Thanh nhẹ", how:"Đọc ngắn, nhẹ, không dấu. Thường ở cuối từ hoặc trợ từ.", ex:[["吗","ma","(trợ từ hỏi)"],["的","de","của"],["呢","ne","còn… thì sao"]]}
  ],
  tips:["Thanh 1 và thanh 4 người Việt hay đọc thấp quá: hãy bắt đầu cao hơn giọng nói thường.","Thanh 3 đứng trước thanh khác chỉ đọc phần trầm xuống, không cần vòng lên.","Luyện bằng cách đọc to cả dãy: mā má mǎ mà, mỗi ngày vài lần."]},
 {id:"p2", title:"Phụ âm đầu (thanh mẫu)", sub:"21 phụ âm, so sánh với tiếng Việt",
  intro:"Phần lớn phụ âm đầu gần với tiếng Việt. Chỉ cần chú ý những âm bật hơi (p, t, k, q, ch, c) và nhóm uốn lưỡi (zh, ch, sh, r).",
  groups:[
   {g:"Môi", items:[["b","八","bā","như \"p\" tiếng Việt, không bật hơi"],["p","怕","pà","\"p\" bật mạnh hơi ra (đặt tờ giấy trước miệng sẽ thấy rung)"],["m","妈","mā","như \"m\""],["f","发","fā","như \"ph\""]]},
   {g:"Đầu lưỡi", items:[["d","大","dà","như \"t\" tiếng Việt (không phải \"đ\")"],["t","他","tā","như \"th\" bật hơi"],["n","那","nà","như \"n\""],["l","拉","lā","như \"l\""]]},
   {g:"Cuống lưỡi", items:[["g","哥","gē","như \"c/k\" tiếng Việt"],["k","课","kè","như \"kh\" nhưng bật hơi mạnh"],["h","喝","hē","như \"h\" nhưng ráp hơn, gần \"kh\""]]},
   {g:"Mặt lưỡi", items:[["j","鸡","jī","gần \"ch\" tiếng Việt, lưỡi phẳng"],["q","七","qī","như j nhưng bật hơi mạnh"],["x","西","xī","gần \"x\" tiếng Việt, nhẹ"]]},
   {g:"Uốn lưỡi", items:[["zh","知","zhī","như \"tr\" (uốn đầu lưỡi lên)"],["ch","吃","chī","như \"tr\" nhưng bật hơi"],["sh","是","shì","như \"s\" uốn lưỡi"],["r","日","rì","gần \"r\" nhẹ, lưỡi uốn, không rung"]]},
   {g:"Đầu lưỡi trước", items:[["z","字","zì","như \"ch\" đọc với lưỡi chạm răng, gần \"tz\""],["c","词","cí","như z nhưng bật hơi, gần \"ts\""],["s","四","sì","như \"x\" tiếng Việt"]]}
  ],
  tips:["Cặp không bật hơi / bật hơi: b-p, d-t, g-k, j-q, zh-ch, z-c. Đây là chỗ người Việt hay nhầm nhất.","zhi, chi, shi, ri, zi, ci, si: chữ i ở đây không đọc là \"i\" mà là giữ nguyên vị trí lưỡi và kéo dài âm."]},
 {id:"p3", title:"Vần (vận mẫu)", sub:"Vần đơn, vần ghép, vần mũi",
  intro:"Vần tiếng Trung khá giống tiếng Việt. Ba điểm cần nhớ: ü (môi tròn như \"u\" nhưng đọc \"i\"), e (gần \"ưa\"), và -n / -ng phân biệt rõ.",
  groups:[
   {g:"Vần đơn", items:[["a","啊","ā","như \"a\""],["o","喔","ō","như \"ô\" kéo sang \"ua\""],["e","饿","è","gần \"ưa\", miệng hơi mở"],["i","一","yī","như \"i\""],["u","五","wǔ","như \"u\""],["ü","鱼","yú","tròn môi như \"u\" rồi đọc \"i\" (gần \"uy\" ngắn)"],["er","二","èr","như \"ơ\" rồi uốn lưỡi lên"]]},
   {g:"Vần ghép", items:[["ai","爱","ài","như \"ai\""],["ei","黑","hēi","như \"ây\""],["ao","好","hǎo","như \"ao\""],["ou","狗","gǒu","như \"âu\""],["ia","家","jiā","như \"ia\" đọc liền"],["ie","姐","jiě","như \"iê\""],["iao","小","xiǎo","như \"eo\" kéo từ i"],["iu","六","liù","như \"iêu\" ngắn"],["ua","花","huā","như \"oa\""],["uo","我","wǒ","như \"ua\" / \"uô\""],["uai","快","kuài","như \"oai\""],["ui","对","duì","như \"uây\""],["üe","学","xué","như \"uê\" tròn môi"]]},
   {g:"Vần mũi", items:[["an","看","kàn","như \"an\""],["en","门","mén","như \"ân\""],["ang","忙","máng","như \"ang\""],["eng","冷","lěng","như \"âng\""],["ong","东","dōng","như \"ung\""],["ian","天","tiān","như \"iên\""],["in","心","xīn","như \"in\""],["iang","想","xiǎng","như \"iang\""],["ing","听","tīng","như \"inh\""],["iong","熊","xióng","như \"iung\""],["uan","晚","wǎn","như \"oan\""],["un","春","chūn","như \"uân\""],["uang","黄","huáng","như \"oang\""],["üan","远","yuǎn","như \"oen\" tròn môi"],["ün","云","yún","như \"uyn\""]]}
  ],
  tips:["Sau j, q, x, y thì u thực ra là ü (bỏ hai chấm khi viết): ju, qu, xu, yu đều đọc tròn môi.","-n đọc gọn đầu lưỡi, -ng đọc vang ở mũi. Thử: 人 rén / 冷 lěng."]},
 {id:"p4", title:"Biến điệu", sub:"3 quy tắc đổi thanh khi nói",
  intro:"Khi các chữ đứng cạnh nhau, một vài thanh tự thay đổi. Chỉ có 3 quy tắc, nắm được là nói tự nhiên hẳn.",
  rules:[
   {r:"3 + 3 → 2 + 3", e:"Hai thanh 3 liền nhau thì chữ đầu đọc thành thanh 2.", x:[["你好","nǐ hǎo → ní hǎo","xin chào"],["很好","hěn hǎo → hén hǎo","rất tốt"],["可以","kěyǐ → kéyǐ","có thể"]]},
   {r:"不 bù → bú trước thanh 4", e:"不 bình thường đọc thanh 4, nhưng trước một chữ thanh 4 thì đọc thanh 2.", x:[["不是","bú shì","không phải"],["不要","bú yào","không cần"],["不好","bù hǎo","không tốt (giữ nguyên)"]]},
   {r:"一 yī đổi theo chữ sau", e:"Đứng một mình hoặc khi đếm đọc yī. Trước thanh 4 đọc yí. Trước thanh 1, 2, 3 đọc yì.", x:[["一个","yí ge","một cái"],["一天","yì tiān","một ngày"],["一点儿","yìdiǎnr","một chút"]]}
  ],
  tips:["Sách và app vẫn ghi thanh gốc, bạn tự đổi khi đọc. Trong app này phần pinyin ghi thanh gốc, file âm thanh đã đọc đúng biến điệu."]}
],
lessons: [
 {id:"l1", title:"Xin chào", sub:"Chào hỏi, cảm ơn, xin lỗi",
  words:[
   ["你","nǐ","nhĩ","bạn, anh, chị","亻(người) + 尔: người đứng trước mặt mình"],
   ["好","hǎo","hảo","tốt, khỏe","女 (nữ) + 子 (tử): có cả con gái và con trai là điều tốt"],
   ["您","nín","nâm","ngài, ông, bà (kính trọng)","你 đặt trên 心 (tim): người mình kính trọng"],
   ["我","wǒ","ngã","tôi, mình"],
   ["们","men","môn","(số nhiều: 我们 chúng tôi, 你们 các bạn)","亻+ 门: nhiều người qua một cửa"],
   ["他","tā","tha","anh ấy, ông ấy","亻: dùng cho nam"],
   ["她","tā","tha","cô ấy, bà ấy","女: dùng cho nữ, đọc giống 他"],
   ["很","hěn","ngận","rất"],
   ["吗","ma","ma","(trợ từ cuối câu hỏi)","口 (miệng) + 马 (ngựa, chỉ âm \"ma\")"],
   ["呢","ne","ni","còn … thì sao?"],
   ["也","yě","dã","cũng"],
   ["谢谢","xièxie","tạ tạ","cảm ơn","\"cảm tạ\" trong tiếng Việt chính là chữ 谢"],
   ["不客气","bú kèqi","bất khách khí","không có gì","nghĩa đen: đừng khách sáo"],
   ["对不起","duìbuqǐ","đối bất khởi","xin lỗi"],
   ["没关系","méi guānxi","một quan hệ","không sao đâu","nghĩa đen: không có quan hệ gì"],
   ["再见","zàijiàn","tái kiến","tạm biệt","tái = lại, kiến = gặp: hẹn gặp lại"],
   ["老师","lǎoshī","lão sư","thầy giáo, cô giáo"]
  ],
  patterns:[
   {p:"Đại từ + 好", e:"Câu chào cơ bản nhất, ghép người cần chào với 好.", x:[["你好！","Nǐ hǎo!","Chào bạn!"],["你们好！","Nǐmen hǎo!","Chào các bạn!"],["老师好！","Lǎoshī hǎo!","Em chào thầy/cô!"]]},
   {p:"Câu + 吗？", e:"Muốn hỏi có/không, chỉ cần thêm 吗 vào cuối câu kể. Không cần đảo từ.", x:[["你好吗？","Nǐ hǎo ma?","Bạn khỏe không?"],["他是老师吗？","Tā shì lǎoshī ma?","Anh ấy là giáo viên à?"]]},
   {p:"Chủ ngữ + 很 + tính từ", e:"Tính từ làm vị ngữ thường có 很 đứng trước, dù không cần nghĩa \"rất\" thật.", x:[["我很好。","Wǒ hěn hǎo.","Tôi khỏe."],["我也很好。","Wǒ yě hěn hǎo.","Tôi cũng khỏe."]]}
  ],
  dialog:[
   ["A","你好！","Nǐ hǎo!","Chào bạn!"],
   ["B","你好！你好吗？","Nǐ hǎo! Nǐ hǎo ma?","Chào bạn! Bạn khỏe không?"],
   ["A","我很好，谢谢。你呢？","Wǒ hěn hǎo, xièxie. Nǐ ne?","Mình khỏe, cảm ơn. Còn bạn?"],
   ["B","我也很好。","Wǒ yě hěn hǎo.","Mình cũng khỏe."],
   ["A","对不起，我走了。再见！","Duìbuqǐ, wǒ zǒu le. Zàijiàn!","Xin lỗi, mình đi trước nhé. Tạm biệt!"],
   ["B","没关系。再见！","Méi guānxi. Zàijiàn!","Không sao. Tạm biệt!"]
  ]},
 {id:"l2", title:"Bạn tên là gì?", sub:"Tên, quốc tịch, làm quen",
  words:[
   ["叫","jiào","khiếu","gọi, tên là"],
   ["什么","shénme","thập ma","cái gì"],
   ["名字","míngzi","danh tự","tên","\"danh\" như trong danh tính"],
   ["是","shì","thị","là"],
   ["不","bù","bất","không"],
   ["人","rén","nhân","người","hình người đang bước đi, hai chân dang ra"],
   ["中国","Zhōngguó","Trung Quốc","Trung Quốc","中 = giữa (trung), 国 = nước (quốc)"],
   ["越南","Yuènán","Việt Nam","Việt Nam"],
   ["哪","nǎ","na","nào"],
   ["国","guó","quốc","nước, quốc gia","口 (biên giới) bao quanh 玉 (ngọc): đất nước là của quý được bảo vệ"],
   ["学生","xuésheng","học sinh","học sinh, sinh viên"],
   ["认识","rènshi","nhận thức","quen biết"],
   ["高兴","gāoxìng","cao hứng","vui"]
  ],
  patterns:[
   {p:"我叫 + tên", e:"Cách giới thiệu tên tự nhiên nhất.", x:[["我叫李明。","Wǒ jiào Lǐ Míng.","Tôi tên là Lý Minh."],["你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"]]},
   {p:"A 是 B / A 不是 B", e:"是 nối hai danh từ. Phủ định thêm 不 trước 是 (đọc bú shì).", x:[["我是越南人。","Wǒ shì Yuènán rén.","Tôi là người Việt Nam."],["他不是老师。","Tā bú shì lǎoshī.","Anh ấy không phải giáo viên."]]},
   {p:"Từ để hỏi đứng đúng chỗ của câu trả lời", e:"Tiếng Trung không đảo câu hỏi. Câu trả lời ở đâu thì từ để hỏi ở đó.", x:[["你是哪国人？","Nǐ shì nǎ guó rén?","Bạn là người nước nào?"],["我是中国人。","Wǒ shì Zhōngguó rén.","Tôi là người Trung Quốc."]]}
  ],
  dialog:[
   ["A","你好！你叫什么名字？","Nǐ hǎo! Nǐ jiào shénme míngzi?","Chào bạn! Bạn tên là gì?"],
   ["B","我叫阮明。你呢？","Wǒ jiào Ruǎn Míng. Nǐ ne?","Mình tên Nguyễn Minh. Còn bạn?"],
   ["A","我叫王小月。你是中国人吗？","Wǒ jiào Wáng Xiǎoyuè. Nǐ shì Zhōngguó rén ma?","Mình tên Vương Tiểu Nguyệt. Bạn là người Trung Quốc à?"],
   ["B","不是，我是越南人。","Bú shì, wǒ shì Yuènán rén.","Không, mình là người Việt Nam."],
   ["A","认识你很高兴！","Rènshi nǐ hěn gāoxìng!","Rất vui được quen bạn!"],
   ["B","我也很高兴。","Wǒ yě hěn gāoxìng.","Mình cũng rất vui."]
  ]},
 {id:"l3", title:"Gia đình tôi", sub:"Thành viên gia đình, có và không có",
  words:[
   ["家","jiā","gia","nhà, gia đình","宀 (mái nhà) + 豕 (con lợn): nhà có nuôi lợn là một gia đình"],
   ["有","yǒu","hữu","có"],
   ["没有","méiyǒu","một hữu","không có"],
   ["几","jǐ","kỉ","mấy (số nhỏ)"],
   ["口","kǒu","khẩu","miệng; (lượng từ đếm người trong nhà)","hình cái miệng: nhà có mấy miệng ăn"],
   ["个","gè","cá","cái, chiếc (lượng từ chung)"],
   ["爸爸","bàba","bá bá","bố"],
   ["妈妈","māma","ma ma","mẹ"],
   ["哥哥","gēge","ca ca","anh trai"],
   ["姐姐","jiějie","tỉ tỉ","chị gái"],
   ["弟弟","dìdi","đệ đệ","em trai","\"huynh đệ\" = anh em"],
   ["妹妹","mèimei","muội muội","em gái"],
   ["儿子","érzi","nhi tử","con trai"],
   ["女儿","nǚ'ér","nữ nhi","con gái"],
   ["和","hé","hòa","và, với"]
  ],
  patterns:[
   {p:"有 / 没有", e:"Phủ định của 有 luôn là 没有, không bao giờ dùng 不有.", x:[["我有一个哥哥。","Wǒ yǒu yí ge gēge.","Tôi có một anh trai."],["我没有妹妹。","Wǒ méiyǒu mèimei.","Tôi không có em gái."]]},
   {p:"Số + lượng từ + danh từ", e:"Giữa số và danh từ phải có lượng từ, giống \"một cái bàn\", \"hai con mèo\" trong tiếng Việt.", x:[["一个人","yí ge rén","một người"],["你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","Nhà bạn có mấy người?"]]},
   {p:"A 和 B", e:"和 chỉ nối danh từ với danh từ, không nối hai câu.", x:[["爸爸和妈妈","bàba hé māma","bố và mẹ"],["我家有爸爸、妈妈和我。","Wǒ jiā yǒu bàba, māma hé wǒ.","Nhà tôi có bố, mẹ và tôi."]]}
  ],
  dialog:[
   ["A","你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","Nhà bạn có mấy người?"],
   ["B","我家有四口人：爸爸、妈妈、姐姐和我。","Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.","Nhà mình có bốn người: bố, mẹ, chị gái và mình."],
   ["A","你有弟弟吗？","Nǐ yǒu dìdi ma?","Bạn có em trai không?"],
   ["B","没有。你呢？","Méiyǒu. Nǐ ne?","Không có. Còn bạn?"],
   ["A","我有一个儿子和一个女儿。","Wǒ yǒu yí ge érzi hé yí ge nǚ'ér.","Mình có một con trai và một con gái."]
  ]},
 {id:"l4", title:"Số đếm và tuổi", sub:"Đếm từ 0 đến 999, hỏi tuổi",
  words:[
   ["一","yī","nhất","một","một nét ngang"],
   ["二","èr","nhị","hai","hai nét ngang"],
   ["三","sān","tam","ba","ba nét ngang"],
   ["四","sì","tứ","bốn"],
   ["五","wǔ","ngũ","năm"],
   ["六","liù","lục","sáu"],
   ["七","qī","thất","bảy"],
   ["八","bā","bát","tám"],
   ["九","jiǔ","cửu","chín"],
   ["十","shí","thập","mười","hình dấu cộng, như chữ thập"],
   ["零","líng","linh","số không","\"một trăm linh năm\" chính là chữ này"],
   ["百","bǎi","bách","trăm","\"bách khoa\" = trăm môn"],
   ["两","liǎng","lưỡng","hai (đứng trước lượng từ)"],
   ["岁","suì","tuế","tuổi","\"vạn tuế\""],
   ["多大","duō dà","đa đại","bao nhiêu tuổi"],
   ["今年","jīnnián","kim niên","năm nay"]
  ],
  patterns:[
   {p:"Ghép số như tiếng Việt", e:"十一 = mười một, 二十 = hai mươi, 九十九 = chín mươi chín, 一百零五 = một trăm linh năm.", x:[["十一","shíyī","11"],["二十五","èrshíwǔ","25"],["一百零八","yìbǎi líng bā","108"]]},
   {p:"二 hay 两?", e:"Khi đếm, đọc số dùng 二. Khi đếm đồ vật (trước lượng từ) dùng 两.", x:[["两个人","liǎng ge rén","hai người"],["二十二","èrshí'èr","22"]]},
   {p:"Hỏi tuổi", e:"Người lớn dùng 多大, trẻ nhỏ dùng 几岁. Câu nói tuổi không cần 是.", x:[["你今年多大？","Nǐ jīnnián duō dà?","Năm nay bạn bao nhiêu tuổi?"],["我今年三十岁。","Wǒ jīnnián sānshí suì.","Năm nay tôi 30 tuổi."]]}
  ],
  dialog:[
   ["A","你今年多大？","Nǐ jīnnián duō dà?","Năm nay bạn bao nhiêu tuổi?"],
   ["B","我今年三十二岁。你呢？","Wǒ jīnnián sānshí'èr suì. Nǐ ne?","Năm nay mình 32 tuổi. Còn bạn?"],
   ["A","我二十八岁。你有几个孩子？","Wǒ èrshíbā suì. Nǐ yǒu jǐ ge háizi?","Mình 28 tuổi. Bạn có mấy đứa con?"],
   ["B","两个。儿子五岁，女儿三岁。","Liǎng ge. Érzi wǔ suì, nǚ'ér sān suì.","Hai đứa. Con trai 5 tuổi, con gái 3 tuổi."]
  ]},
 {id:"l5", title:"Bây giờ là mấy giờ?", sub:"Giờ giấc, ngày tháng, thứ",
  words:[
   ["现在","xiànzài","hiện tại","bây giờ"],
   ["点","diǎn","điểm","giờ"],
   ["分","fēn","phân","phút"],
   ["半","bàn","bán","rưỡi, một nửa","\"bán cầu\" = nửa quả cầu"],
   ["今天","jīntiān","kim thiên","hôm nay","天 = trời, ngày"],
   ["明天","míngtiān","minh thiên","ngày mai"],
   ["昨天","zuótiān","tạc thiên","hôm qua"],
   ["年","nián","niên","năm"],
   ["月","yuè","nguyệt","tháng; mặt trăng","hình mặt trăng khuyết"],
   ["号","hào","hiệu","ngày (trong tháng); số"],
   ["星期","xīngqī","tinh kỳ","tuần, thứ"],
   ["上午","shàngwǔ","thượng ngọ","buổi sáng"],
   ["下午","xiàwǔ","hạ ngọ","buổi chiều","午 = giữa trưa (ngọ)"],
   ["晚上","wǎnshang","vãn thượng","buổi tối"]
  ],
  patterns:[
   {p:"Số + 点 + số + 分", e:"Nói giờ: 八点 = 8 giờ, 八点十分 = 8 giờ 10, 八点半 = 8 rưỡi.", x:[["现在几点？","Xiànzài jǐ diǎn?","Bây giờ là mấy giờ?"],["现在八点半。","Xiànzài bā diǎn bàn.","Bây giờ là 8 giờ rưỡi."]]},
   {p:"Năm → tháng → ngày → thứ", e:"Thứ tự thời gian từ lớn đến nhỏ, ngược với tiếng Việt.", x:[["今天几月几号？","Jīntiān jǐ yuè jǐ hào?","Hôm nay ngày mấy tháng mấy?"],["今天十二月十七号。","Jīntiān shí'èr yuè shíqī hào.","Hôm nay ngày 17 tháng 12."]]},
   {p:"星期 + số", e:"星期一 là thứ Hai, … 星期六 là thứ Bảy, chủ nhật là 星期天. Lấy số cộng 1 là ra thứ tiếng Việt.", x:[["今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?"],["今天星期三。","Jīntiān xīngqīsān.","Hôm nay thứ Tư."]]}
  ],
  dialog:[
   ["A","现在几点？","Xiànzài jǐ diǎn?","Bây giờ mấy giờ rồi?"],
   ["B","现在下午三点十分。","Xiànzài xiàwǔ sān diǎn shí fēn.","Bây giờ là 3 giờ 10 chiều."],
   ["A","明天星期几？","Míngtiān xīngqī jǐ?","Ngày mai thứ mấy?"],
   ["B","明天星期六。","Míngtiān xīngqīliù.","Ngày mai thứ Bảy."],
   ["A","明天晚上你有时间吗？","Míngtiān wǎnshang nǐ yǒu shíjiān ma?","Tối mai bạn có thời gian không?"],
   ["B","有。","Yǒu.","Có."]
  ]},
 {id:"l6", title:"Ăn uống", sub:"Gọi món, nói điều mình thích",
  words:[
   ["吃","chī","ngật","ăn","口 (miệng) + 乞: dùng miệng để ăn"],
   ["喝","hē","hát","uống","có bộ 口 (miệng)"],
   ["想","xiǎng","tưởng","muốn; nghĩ, nhớ","có 心 (tim) bên dưới: điều trong lòng"],
   ["要","yào","yếu","muốn, cần, lấy"],
   ["米饭","mǐfàn","mễ phạn","cơm","米 = gạo, 饭 = cơm"],
   ["面条","miàntiáo","miến điều","mì sợi"],
   ["菜","cài","thái","món ăn; rau","có bộ 艹 (cỏ) ở trên"],
   ["茶","chá","trà","trà","người (人) đứng giữa cỏ (艹) và cây (木): hái lá trà"],
   ["水","shuǐ","thủy","nước"],
   ["咖啡","kāfēi","già phê","cà phê","phiên âm từ \"coffee\""],
   ["杯","bēi","bôi","cốc, ly","\"bôi\" như trong cúp vô địch"],
   ["好吃","hǎochī","hảo ngật","ngon (đồ ăn)"],
   ["请","qǐng","thỉnh","mời; xin vui lòng"],
   ["喜欢","xǐhuan","hỉ hoan","thích","\"hoan hỉ\" đảo lại"],
   ["饭店","fàndiàn","phạn điếm","nhà hàng, khách sạn"]
  ],
  patterns:[
   {p:"想 / 要 + động từ", e:"想 là muốn (nhẹ nhàng), 要 là muốn chắc chắn hoặc gọi món.", x:[["你想吃什么？","Nǐ xiǎng chī shénme?","Bạn muốn ăn gì?"],["我要一杯茶。","Wǒ yào yì bēi chá.","Cho tôi một cốc trà."]]},
   {p:"喜欢 + động từ / danh từ", e:"Nói về sở thích.", x:[["我喜欢喝咖啡。","Wǒ xǐhuan hē kāfēi.","Tôi thích uống cà phê."],["你喜欢中国菜吗？","Nǐ xǐhuan Zhōngguó cài ma?","Bạn thích món Trung Quốc không?"]]},
   {p:"Câu khen: 很好吃 / 太好吃了", e:"太 … 了 nghĩa là \"quá …\", dùng để cảm thán.", x:[["这个菜很好吃。","Zhège cài hěn hǎochī.","Món này ngon."],["太好吃了！","Tài hǎochī le!","Ngon quá!"]]}
  ],
  dialog:[
   ["A","你好，请问你想吃什么？","Nǐ hǎo, qǐngwèn nǐ xiǎng chī shénme?","Chào anh, anh muốn ăn gì ạ?"],
   ["B","我要一碗面条。","Wǒ yào yì wǎn miàntiáo.","Cho tôi một bát mì."],
   ["A","你想喝什么？","Nǐ xiǎng hē shénme?","Anh muốn uống gì?"],
   ["B","一杯茶，谢谢。","Yì bēi chá, xièxie.","Một cốc trà, cảm ơn."],
   ["A","好的，请等一下。","Hǎo de, qǐng děng yíxià.","Vâng, xin đợi một chút."]
  ]},
 {id:"l7", title:"Đi mua sắm", sub:"Hỏi giá, mặc cả",
  words:[
   ["买","mǎi","mãi","mua","thanh 3: mua (đưa tiền xuống)"],
   ["卖","mài","mại","bán","thanh 4: có thêm 十 ở trên. Mẹo: bán thì nhiều hơn mua một nét"],
   ["钱","qián","tiền","tiền","có bộ 钅 (kim loại): tiền xu"],
   ["块","kuài","khối","đồng (đơn vị tiền nói)"],
   ["多少","duōshao","đa thiểu","bao nhiêu","đa = nhiều, thiểu = ít"],
   ["这","zhè","giá","này, đây"],
   ["那","nà","na","kia, đó"],
   ["太","tài","thái","quá"],
   ["贵","guì","quý","đắt","\"quý giá\""],
   ["便宜","piányi","tiện nghi","rẻ"],
   ["衣服","yīfu","y phục","quần áo"],
   ["东西","dōngxi","đông tây","đồ vật, đồ đạc"],
   ["商店","shāngdiàn","thương điếm","cửa hàng"],
   ["可以","kěyǐ","khả dĩ","có thể, được"],
   ["一点儿","yìdiǎnr","nhất điểm nhi","một chút"]
  ],
  patterns:[
   {p:"… 多少钱？", e:"Câu hỏi giá quan trọng nhất khi đi mua đồ.", x:[["这个多少钱？","Zhège duōshao qián?","Cái này bao nhiêu tiền?"],["二十块。","Èrshí kuài.","Hai mươi tệ."]]},
   {p:"太 + tính từ + 了", e:"Cảm thán \"quá …\".", x:[["太贵了！","Tài guì le!","Đắt quá!"],["太便宜了！","Tài piányi le!","Rẻ quá!"]]},
   {p:"Tính từ + 一点儿", e:"Đặt sau tính từ để nói \"hơn một chút\". Dùng để mặc cả.", x:[["便宜一点儿，可以吗？","Piányi yìdiǎnr, kěyǐ ma?","Rẻ hơn chút được không?"],["我想买一点儿水果。","Wǒ xiǎng mǎi yìdiǎnr shuǐguǒ.","Tôi muốn mua ít hoa quả."]]}
  ],
  dialog:[
   ["A","你好，这件衣服多少钱？","Nǐ hǎo, zhè jiàn yīfu duōshao qián?","Chào chị, cái áo này bao nhiêu tiền?"],
   ["B","一百二十块。","Yìbǎi èrshí kuài.","Một trăm hai mươi tệ."],
   ["A","太贵了！便宜一点儿，可以吗？","Tài guì le! Piányi yìdiǎnr, kěyǐ ma?","Đắt quá! Rẻ hơn chút được không?"],
   ["B","一百块，可以。","Yìbǎi kuài, kěyǐ.","Một trăm tệ thì được."],
   ["A","好，我买了。","Hǎo, wǒ mǎi le.","Được, tôi mua."]
  ]},
 {id:"l8", title:"Bạn đi đâu?", sub:"Nơi chốn, phương tiện, hỏi đường",
  words:[
   ["去","qù","khứ","đi (đến đâu)","\"quá khứ\" = đã đi qua"],
   ["来","lái","lai","đến, tới","\"tương lai\" = cái sẽ đến"],
   ["在","zài","tại","ở, tại"],
   ["哪儿","nǎr","na nhi","ở đâu"],
   ["这儿","zhèr","giá nhi","ở đây"],
   ["回","huí","hồi","về, trở về","hình hai vòng: đi một vòng rồi quay lại"],
   ["学校","xuéxiào","học hiệu","trường học"],
   ["医院","yīyuàn","y viện","bệnh viện"],
   ["坐","zuò","tọa","ngồi; đi (xe, máy bay)","hai người (人) ngồi trên đất (土)"],
   ["开","kāi","khai","lái (xe); mở"],
   ["出租车","chūzūchē","xuất tô xa","xe taxi","xe cho thuê"],
   ["飞机","fēijī","phi cơ","máy bay"],
   ["怎么","zěnme","chẩm ma","thế nào, bằng cách nào"],
   ["前面","qiánmiàn","tiền diện","phía trước"],
   ["后面","hòumiàn","hậu diện","phía sau"]
  ],
  patterns:[
   {p:"去 + nơi chốn", e:"去 đi thẳng với nơi chốn, không cần giới từ.", x:[["你去哪儿？","Nǐ qù nǎr?","Bạn đi đâu?"],["我去学校。","Wǒ qù xuéxiào.","Tôi đi đến trường."]]},
   {p:"Ai + 在 + nơi chốn", e:"Nói ai hoặc cái gì đang ở đâu.", x:[["他在哪儿？","Tā zài nǎr?","Anh ấy ở đâu?"],["他在医院。","Tā zài yīyuàn.","Anh ấy ở bệnh viện."]]},
   {p:"坐 + phương tiện + 去 + nơi chốn", e:"Phương tiện đứng trước hành động \"đi\".", x:[["你怎么去？","Nǐ zěnme qù?","Bạn đi bằng gì?"],["我坐飞机去北京。","Wǒ zuò fēijī qù Běijīng.","Tôi đi máy bay đến Bắc Kinh."]]}
  ],
  dialog:[
   ["A","你明天去哪儿？","Nǐ míngtiān qù nǎr?","Ngày mai bạn đi đâu?"],
   ["B","我去医院看妈妈。","Wǒ qù yīyuàn kàn māma.","Mình đi bệnh viện thăm mẹ."],
   ["A","你怎么去？","Nǐ zěnme qù?","Bạn đi bằng gì?"],
   ["B","我坐出租车去。","Wǒ zuò chūzūchē qù.","Mình đi taxi."],
   ["A","医院在哪儿？","Yīyuàn zài nǎr?","Bệnh viện ở đâu?"],
   ["B","在学校后面。","Zài xuéxiào hòumiàn.","Ở phía sau trường học."]
  ]},
 {id:"l9", title:"Một ngày của tôi", sub:"Công việc, học tập, sở thích",
  words:[
   ["工作","gōngzuò","công tác","làm việc, công việc"],
   ["做","zuò","tố","làm"],
   ["看","kàn","khán","xem, nhìn; thăm","手 (tay) đặt trên 目 (mắt): đưa tay che mắt nhìn xa"],
   ["听","tīng","thính","nghe","có bộ 口; \"thính giác\""],
   ["说","shuō","thuyết","nói","bộ 讠(lời nói); \"thuyết trình\""],
   ["写","xiě","tả","viết","\"miêu tả\""],
   ["书","shū","thư","sách"],
   ["字","zì","tự","chữ","con (子) ở dưới mái nhà (宀) học chữ"],
   ["汉语","Hànyǔ","Hán ngữ","tiếng Trung (tiếng Hán)"],
   ["学习","xuéxí","học tập","học"],
   ["会","huì","hội","biết (kỹ năng phải học mới có)"],
   ["电视","diànshì","điện thị","tivi"],
   ["电影","diànyǐng","điện ảnh","phim"],
   ["睡觉","shuìjiào","thụy giác","ngủ"],
   ["朋友","péngyou","bằng hữu","bạn bè"]
  ],
  patterns:[
   {p:"会 + động từ", e:"Biết làm gì nhờ học (ngôn ngữ, lái xe, bơi…).", x:[["你会说汉语吗？","Nǐ huì shuō Hànyǔ ma?","Bạn biết nói tiếng Trung không?"],["我会说一点儿。","Wǒ huì shuō yìdiǎnr.","Tôi nói được một chút."]]},
   {p:"在 + động từ", e:"在 đứng trước động từ nghĩa là \"đang\".", x:[["你在做什么？","Nǐ zài zuò shénme?","Bạn đang làm gì?"],["我在看书。","Wǒ zài kàn shū.","Tôi đang đọc sách."]]},
   {p:"Thời gian đứng trước động từ", e:"Thời gian đặt sau chủ ngữ (hoặc đầu câu), không bao giờ đặt cuối câu như tiếng Việt.", x:[["我晚上看电视。","Wǒ wǎnshang kàn diànshì.","Buổi tối tôi xem tivi."],["我每天学习汉语。","Wǒ měitiān xuéxí Hànyǔ.","Ngày nào tôi cũng học tiếng Trung."]]}
  ],
  dialog:[
   ["A","你在做什么？","Nǐ zài zuò shénme?","Bạn đang làm gì thế?"],
   ["B","我在学习汉语。","Wǒ zài xuéxí Hànyǔ.","Mình đang học tiếng Trung."],
   ["A","你会写汉字吗？","Nǐ huì xiě Hànzì ma?","Bạn biết viết chữ Hán không?"],
   ["B","会写一点儿。我每天写十个字。","Huì xiě yìdiǎnr. Wǒ měitiān xiě shí ge zì.","Biết viết một chút. Mỗi ngày mình viết mười chữ."],
   ["A","晚上我们去看电影，好吗？","Wǎnshang wǒmen qù kàn diànyǐng, hǎo ma?","Tối nay chúng mình đi xem phim nhé?"],
   ["B","好啊！","Hǎo a!","Được đó!"]
  ]},
 {id:"l10", title:"Thời tiết và cảm nhận", sub:"Hỏi thăm, nói cảm giác",
  words:[
   ["天气","tiānqì","thiên khí","thời tiết"],
   ["冷","lěng","lãnh","lạnh","bộ 冫(băng): lạnh như băng"],
   ["热","rè","nhiệt","nóng","bốn chấm 灬 ở dưới là lửa"],
   ["下雨","xià yǔ","hạ vũ","mưa","雨 nhìn như những giọt mưa rơi từ mây"],
   ["怎么样","zěnmeyàng","chẩm ma dạng","thế nào, ra sao"],
   ["身体","shēntǐ","thân thể","sức khỏe, cơ thể"],
   ["累","lèi","lụy","mệt"],
   ["忙","máng","mang","bận","忄(tim) + 亡 (mất): bận đến mất cả tâm trí"],
   ["都","dōu","đô","đều"],
   ["非常","fēicháng","phi thường","vô cùng, rất"],
   ["觉得","juéde","giác đắc","cảm thấy"],
   ["漂亮","piàoliang","phiêu lượng","đẹp"],
   ["大","dà","đại","to, lớn","người dang rộng hai tay"],
   ["小","xiǎo","tiểu","nhỏ"],
   ["多","duō","đa","nhiều"],
   ["少","shǎo","thiểu","ít"]
  ],
  patterns:[
   {p:"… 怎么样？", e:"Hỏi ý kiến hay tình trạng của bất cứ thứ gì.", x:[["今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Hôm nay thời tiết thế nào?"],["你身体怎么样？","Nǐ shēntǐ zěnmeyàng?","Sức khỏe bạn thế nào?"]]},
   {p:"我觉得 + câu", e:"Nói cảm nhận, ý kiến của mình.", x:[["我觉得很冷。","Wǒ juéde hěn lěng.","Tôi thấy lạnh."],["我觉得汉语不难。","Wǒ juéde Hànyǔ bù nán.","Tôi thấy tiếng Trung không khó."]]},
   {p:"Chủ ngữ số nhiều + 都 + …", e:"都 đứng trước động từ hoặc tính từ, không đứng đầu câu.", x:[["我们都很忙。","Wǒmen dōu hěn máng.","Chúng tôi đều bận."],["他们都是学生。","Tāmen dōu shì xuésheng.","Họ đều là học sinh."]]}
  ],
  dialog:[
   ["A","今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Hôm nay thời tiết thế nào?"],
   ["B","非常冷。明天会下雨。","Fēicháng lěng. Míngtiān huì xià yǔ.","Rất lạnh. Ngày mai sẽ mưa."],
   ["A","最近你忙吗？身体怎么样？","Zuìjìn nǐ máng ma? Shēntǐ zěnmeyàng?","Dạo này bạn bận không? Sức khỏe thế nào?"],
   ["B","很忙，有点儿累。你呢？","Hěn máng, yǒudiǎnr lèi. Nǐ ne?","Bận lắm, hơi mệt. Còn bạn?"],
   ["A","我也很忙，我们都要多休息。","Wǒ yě hěn máng, wǒmen dōu yào duō xiūxi.","Mình cũng bận, chúng mình đều phải nghỉ ngơi nhiều hơn."]
  ]}
]
};
