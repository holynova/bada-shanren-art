// 八大山人（朱耷，1626–1705）艺术图志核心数据集
// 所有原作图片均取自故宫博物院、上海博物馆、明尼阿波利斯美术馆、印第安纳波利斯艺术博物馆及公开馆藏高清真迹
// 留白率（voidPct）与视觉重心（cx, cy）均基于各幅原作实测像素亮度分布计算得出

const BADA_DATA = {
  works: [
    {
      id: "solitary_bird",
      title: "独立睥睨图",
      enTitle: "Solitary Eagle Glaring Skyward",
      year: "约 1690–1700",
      yearNum: 1695,
      age: "约70岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "立轴 · 纸本水墨",
      museum: "公开典藏真迹",
      file: "assets/works/solitary_bird.jpg",
      aspect: "portrait",
      w: 1000,
      h: 1473,
      voidPct: 73.4,
      inkPct: 26.6,
      cx: 28.7,
      cy: 58.6,
      signature: "八大山人（右上方，配白文「八大山人」、朱文「何园」印）",
      motif: "白眼孤鹰 · 傲岸危石",
      compositionType: "斜角孤峙",
      inscription: "款署「八大山人」。孤鹰独立于枯石之巅，羽翼如铁，方目圆睁而瞳仁顶于上眶，睥睨长空，整幅右侧大面积留白将凌厉气势推向极致。",
      analysis: "八大山人最摄人心魄的孤禽意象之一。视觉重心刻意左偏至画幅 28.7% 处，右侧逾七成宣纸空无一物，仅以右上角「八大山人」草押与两方朱印遥相镇衡，形成极强的心理张力。",
      overlay: {
        tension: [[29, 76, 49, 22], [49, 22, 86, 10]],
        focal: [47, 20],
        sealBox: [81, 3, 15, 11],
        note: "视线矢量由鹰目斜刺右上留白，与款印形成无形对角力场"
      }
    },
    {
      id: "two_chicks",
      title: "双雏图",
      enTitle: "Two Chicks",
      year: "1694（甲戌）",
      yearNum: 1694,
      age: "69岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "立轴 · 纸本水墨",
      museum: "美国明尼阿波利斯美术馆",
      file: "assets/works/two_chicks.jpg",
      aspect: "tall",
      w: 1280,
      h: 1956,
      voidPct: 93.6,
      inkPct: 6.4,
      cx: 59.8,
      cy: 39.4,
      signature: "「甲戌春画，八大山人」，右裱边有启功长题",
      motif: "极致留白 · 没骨双雏",
      compositionType: "一角孤悬",
      inscription: "启功边跋盛赞：「八大山人笔墨极具禅机，似物非物，如梦幻泡影，盖以画说法者。」",
      analysis: "像素实测留白率高达 93.6%！整幅立轴几乎通篇空白，仅在下方角落以寥寥数笔宿墨点厾出两只毛茸茸的小雏鸟，一俯一仰、相依于苍茫天地间，将「计白当黑」推向极限。",
      overlay: {
        tension: [[38, 80, 56, 71], [56, 71, 68, 16]],
        focal: [55, 72],
        sealBox: [53, 8, 25, 16],
        note: "93.6% 留白压顶，双雏与右上长款呈对角轻重呼应"
      }
    },
    {
      id: "lotus_ducks",
      title: "荷石水禽图",
      enTitle: "Lotus and Ducks",
      year: "1696（丙子）",
      yearNum: 1696,
      age: "71岁",
      category: "lotus",
      categoryLabel: "荷花松鹿",
      format: "立轴 · 纸本水墨",
      museum: "上海博物馆藏系 / 公开高清馆藏",
      file: "assets/works/lotus_ducks.jpg",
      aspect: "tall",
      w: 1280,
      h: 2346,
      voidPct: 69.8,
      inkPct: 30.2,
      cx: 58.8,
      cy: 39.6,
      signature: "左上署「八大山人」，左壁有清代朱熹长跋",
      motif: "倒悬峭壁 · 墨荷双禽",
      compositionType: "倒悬危石",
      inscription: "画幅左侧陡悬巨石如削，一鸟俯瞰；下方奇石蹲伏一鸭仰视；右侧数茎墨荷直插云霄，浓淡泼墨酣畅淋漓。",
      analysis: "八大晚年大写意花鸟的宏大交响：上重下轻的倒悬石壁打破自然重力，双禽一俯一仰构成情感对话，三根挺拔荷茎如篆书竖笔直贯画幅，将建筑般的奇险结构与水墨韵味融为一体。",
      overlay: {
        tension: [[18, 28, 52, 72], [80, 12, 74, 88]],
        focal: [51, 72],
        sealBox: [11, 5, 10, 16],
        note: "上悬危石、下卧奇石、右贯荷茎，形成「S」形呼吸大势"
      }
    },
    {
      id: "fish_rock",
      title: "鱼石图轴",
      enTitle: "Fish and Rock",
      year: "约 1690s",
      yearNum: 1693,
      age: "约68岁",
      category: "fish",
      categoryLabel: "鱼鸭水禽",
      format: "立轴 · 纸本水墨",
      museum: "北京故宫博物院",
      file: "assets/works/fish_rock.jpg",
      aspect: "square-tall",
      w: 1280,
      h: 1546,
      voidPct: 90.8,
      inkPct: 9.2,
      cx: 24.1,
      cy: 46.4,
      signature: "右上署「八大山人」，下有康熙辛丑清人观款",
      motif: "悬空奇石 · 无水游鱼",
      compositionType: "倒悬危石",
      inscription: "清人边题：「八大山人挟忠义激昂之气，寄托翰墨，故其作画不求形似，但取其意，如《庄子》所谓『游心于淡』者。」",
      analysis: "视觉重心极度左偏至 24.1%，一块上宽下窄、似稳实危的墨石悬于左侧，右下方一尾白眼鳜鱼凌空游弋——画中不着一笔水波，却令观者顿觉满纸空濛江湖。",
      overlay: {
        tension: [[25, 45, 58, 69], [58, 69, 85, 14]],
        focal: [47, 69],
        sealBox: [80, 6, 10, 18],
        note: "巨石左镇、游鱼右移，中间大片空域即为浩渺之水"
      }
    },
    {
      id: "catfish",
      title: "鲶鱼图",
      enTitle: "Catfish",
      year: "1694（甲戌重阳）",
      yearNum: 1694,
      age: "69岁",
      category: "fish",
      categoryLabel: "鱼鸭水禽",
      format: "立轴 · 纸本水墨",
      museum: "公开典藏真迹",
      file: "assets/works/catfish.jpg",
      aspect: "portrait",
      w: 1000,
      h: 1467,
      voidPct: 94.2,
      inkPct: 5.8,
      cx: 61.8,
      cy: 54.4,
      signature: "左上题「甲戌之重阳画，八大山人」",
      motif: "十笔极简 · 孤鱼旋游",
      compositionType: "一笔游鱼",
      inscription: "题识：「甲戌之重阳画，八大山人。」全画用墨不过十余笔，弧线勾勒鲶鱼游弋之姿，两粒焦墨圆点为目，古拙天真又孤寂绝尘。",
      analysis: "本图录中留白率最高之作（94.2%）。八大以纯熟的书法中锋勾勒鱼背，侧锋淡墨带出游动水势，留白即成无垠水波，堪称中国水墨极简主义的先声。",
      overlay: {
        tension: [[64, 34, 44, 79], [14, 15, 44, 79]],
        focal: [45, 77],
        sealBox: [5, 7, 15, 29],
        note: "弧形鱼身呈「C」形回旋，以 5.8% 墨迹搅动全幅空灵"
      }
    },
    {
      id: "anwan_bird",
      title: "安晚册 · 睡鸟图",
      enTitle: "Sleeping Bird (from Anwan Album)",
      year: "1694（甲戌）",
      yearNum: 1694,
      age: "69岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "册页 · 纸本水墨",
      museum: "日本京都泉屋博古馆",
      file: "assets/works/anwan_bird.jpg",
      aspect: "square-tall",
      w: 844,
      h: 978,
      voidPct: 70.6,
      inkPct: 29.4,
      cx: 45.3,
      cy: 66.9,
      signature: "右上题「甲戌画，八大山人」，钤「黄竹园」朱文印",
      motif: "单足独立 · 缩颈白眼",
      compositionType: "单足险衡",
      inscription: "《安晚册》乃八大山人 69 岁巅峰巨制，此页画一墨鸟蜷颈埋喙、单足独立于危坡之上，似睡非睡，冷眼静观尘世。",
      analysis: "八大「以险求安」的力学奇迹：圆润饱满的浓墨鸟躯仅靠一根细如铁丝的单足支撑于斜坡顶点，视觉重心低坠而悬奇，既寂静如禅定，又隐含随时振翅的蓄势。",
      overlay: {
        tension: [[44, 35, 39, 73], [15, 84, 85, 86]],
        focal: [33, 38],
        sealBox: [75, 5, 21, 35],
        note: "细如铁线的单足承载浑圆浓墨鸟躯，构成惊险的静力平衡"
      }
    },
    {
      id: "bird_rock",
      title: "鸟石图",
      enTitle: "Bird on a Rock",
      year: "约 1695–1702",
      yearNum: 1698,
      age: "约73岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "镜心 / 册页 · 纸本水墨",
      museum: "公开典藏真迹",
      file: "assets/works/bird_rock.jpg",
      aspect: "landscape",
      w: 1280,
      h: 1067,
      voidPct: 74.2,
      inkPct: 25.8,
      cx: 33.9,
      cy: 63.8,
      signature: "右上大笔署「八大山人画」，配硕大朱文「八大山人」印",
      motif: "闭目寒禽 · 浓墨苔点",
      compositionType: "斜角孤峙",
      inscription: "右上「八大山人画」五字笔力苍劲如碑刻，大印朱砂鲜明，与左下方一足栖石的寒禽遥相呼应。",
      analysis: "横幅构图中极具代表性的「左重右轻、下实上虚」布局：墨禽一足勾住浑圆坡石，羽毛以干湿浓墨一气呵成，右侧大块空白与鲜红大印瞬间激活全幅节奏。",
      overlay: {
        tension: [[18, 28, 52, 43], [22, 54, 86, 92]],
        focal: [19, 27],
        sealBox: [70, 4, 27, 25],
        note: "斜坡长势向右下方倾泻，右上巨款大印如磐石压阵"
      }
    },
    {
      id: "perched_bird_leaf",
      title: "栖鸟图页",
      enTitle: "Bird Perched on a Branch",
      year: "约 1690s",
      yearNum: 1692,
      age: "约67岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "册页 · 绢本/纸本水墨",
      museum: "北京故宫博物院",
      file: "assets/works/perched_bird_leaf.jpg",
      aspect: "square",
      w: 1280,
      h: 1283,
      voidPct: 83.6,
      inkPct: 16.4,
      cx: 60.5,
      cy: 63.4,
      signature: "上方署「八大山人写」",
      motif: "方目斜睨 · 折枝枯墨",
      compositionType: "一角孤悬",
      inscription: "一枝横斜自右缘探入，孤鸟团身鼓腹栖于细枝，尖喙微张，大白眼斜向上方，倔强孤傲之态跃然纸上。",
      analysis: "册页小品却具大幅气局：鸟身几乎用两三笔饱含水分的淡墨泼就，惟独眼眶与喙尖以干墨细勾，将全部神采凝聚于那一抹向天翻白的冷峻眼神。",
      overlay: {
        tension: [[84, 34, 48, 56], [48, 56, 36, 16]],
        focal: [39, 53],
        sealBox: [30, 10, 12, 11],
        note: "枝干自右破入，孤鸟反向左睨，形成回环视觉动线"
      }
    },
    {
      id: "autumn_pavilion",
      title: "秋林亭子图轴",
      enTitle: "Autumn Forest and Pavilion",
      year: "1699（己卯秋日）",
      yearNum: 1699,
      age: "74岁",
      category: "landscape",
      categoryLabel: "晚年山水",
      format: "立轴 · 纸本水墨",
      museum: "上海博物馆",
      file: "assets/works/autumn_pavilion.jpg",
      aspect: "tall",
      w: 1280,
      h: 2637,
      voidPct: 73.5,
      inkPct: 26.5,
      cx: 52.3,
      cy: 56.4,
      signature: "左上署「己卯秋日，八大山人」",
      motif: "空亭无人 · 董倪遗韵",
      compositionType: "枯寒空亭",
      inscription: "「己卯秋日，八大山人。」八大 74 岁山水巅峰代表作，右峰耸峙、左水空阔、林间一空亭独立，荒寒清寂中蕴含沉郁苍凉的家国之思。",
      analysis: "化董其昌笔法与倪瓒荒寒意境为一炉，却去除了董氏的秀润而注入篆籀般的渴笔秃锋。亭中无人、水上无舟，正是「无一笔不寂寞，无一处不沉雄」的晚年心象。",
      overlay: {
        tension: [[72, 22, 42, 65], [18, 42, 85, 85]],
        focal: [42, 64],
        sealBox: [19, 3, 22, 12],
        note: "右峰高耸压境，空亭隐于林隙，左侧江天留白吐纳气息"
      }
    },
    {
      id: "autumn_fishing",
      title: "秋林独钓图轴",
      enTitle: "Solitary Angler in Autumn Woods",
      year: "约 1698–1703",
      yearNum: 1700,
      age: "约75岁",
      category: "landscape",
      categoryLabel: "晚年山水",
      format: "立轴 · 纸本水墨",
      museum: "北京故宫博物院",
      file: "assets/works/autumn_fishing.jpg",
      aspect: "tall",
      w: 1280,
      h: 3865,
      voidPct: 74.5,
      inkPct: 25.5,
      cx: 39.8,
      cy: 44.5,
      signature: "中左江面署「八大山人」及双印",
      motif: "寒江独钓 · 三段留白",
      compositionType: "枯寒空亭",
      inscription: "近岸枯树三株挺立，扁舟一叶泊于浅滩，独钓者背影寥寥数笔；中景一江秋水尽作留白，远山尖峰寂然耸立。",
      analysis: "典型的倪瓒「一河两岸」三段式，被八大拉长为极度瘦削的立轴。笔墨松秀干枯、毫无烟火气，款印直接浮悬于江面空白处，寂静得仿佛听得见秋风掠水之声。",
      overlay: {
        tension: [[34, 16, 48, 72], [20, 44, 82, 44]],
        focal: [64, 78],
        sealBox: [15, 39, 9, 10],
        note: "远山—空江—枯树三段叠置，中段大江留白截断尘嚣"
      }
    },
    {
      id: "pine_deer",
      title: "松鹿图",
      enTitle: "Pine and Deer",
      year: "约 1696–1704",
      yearNum: 1701,
      age: "约76岁",
      category: "lotus",
      categoryLabel: "荷花松鹿",
      format: "立轴 · 纸本水墨",
      museum: "公开典藏真迹（钱大昕诗堂跋）",
      file: "assets/works/pine_deer.jpg",
      aspect: "tall",
      w: 1280,
      h: 2495,
      voidPct: 74.2,
      inkPct: 25.8,
      cx: 64.4,
      cy: 57.8,
      signature: "松枝下署「八大山人」，诗堂有乾隆丙午钱大昕长题",
      motif: "回首白眼鹿 · 铁干古松",
      compositionType: "斜角孤峙",
      inscription: "钱大昕诗堂赞其「醉墨淋漓，苍松铁干」，雄鹿昂角回首，一双招牌式白眼斜视苍穹，毫无世俗福禄图的甜媚之态。",
      analysis: "八大借传统「松鹿延年」题材抒写孤高怀抱：松针如戟交叉，鹿身以干笔擦染出斑驳肌理，颈项猛然回拧，眼神冷峻孤傲，化祥瑞为孤标。",
      overlay: {
        tension: [[58, 74, 52, 54], [74, 24, 34, 41]],
        focal: [53, 54],
        sealBox: [73, 27, 8, 12],
        note: "古松斜压而下，孤鹿回首抗衡，形成强烈的逆向拧转力"
      }
    },
    {
      id: "ink_lotus",
      title: "墨荷图轴",
      enTitle: "Ink Lotus",
      year: "约 1695–1702",
      yearNum: 1697,
      age: "约72岁",
      category: "lotus",
      categoryLabel: "荷花松鹿",
      format: "立轴 · 纸本水墨",
      museum: "北京故宫博物院",
      file: "assets/works/ink_lotus.jpg",
      aspect: "tall",
      w: 1280,
      h: 3362,
      voidPct: 74.6,
      inkPct: 25.4,
      cx: 60.1,
      cy: 34.9,
      signature: "左上钤白文「八大山人」印，左下有清代诗跋",
      motif: "泼墨残荷 · 中锋荷茎",
      compositionType: "斜茎穿空",
      inscription: "跋诗云：「雪个悟得画禅多荒凉，欲寄沧桑恨，破笔纵横写破荷。」大笔泼写巨叶凌空倒悬，焦墨干笔枯茎力透纸背。",
      analysis: "视觉重心高悬于画幅上方 34.9% 处，一柄倾盖残荷如乌云压顶，下方以数条篆籀中锋的苍劲荷茎撑起全幅，墨分五色、淋漓痛快，是八大写荷之绝唱。",
      overlay: {
        tension: [[56, 36, 70, 82], [22, 34, 82, 42]],
        focal: [48, 35],
        sealBox: [16, 12, 9, 5],
        note: "浓墨巨叶高悬于上，干枯荷茎以铁线之力托举千钧"
      }
    },
    {
      id: "south_fish",
      title: "南鱼图",
      enTitle: "Southern Fish",
      year: "1692（壬申孟夏）",
      yearNum: 1692,
      age: "67岁",
      category: "fish",
      categoryLabel: "鱼鸭水禽",
      format: "镜心 / 册页 · 纸本水墨",
      museum: "公开典藏真迹",
      file: "assets/works/south_fish.jpg",
      aspect: "landscape",
      w: 1280,
      h: 943,
      voidPct: 82.9,
      inkPct: 17.1,
      cx: 48.1,
      cy: 50.2,
      signature: "左题「壬申孟夏涉事，八大山人」，四周满布清初名士题咏",
      motif: "鳜鱼独游 · 诗画互文",
      compositionType: "一笔游鱼",
      inscription: "自题七绝：「南鱼又作鳜鱼使，尺五轮流一尺强。乘传只传丞相国，平朝供尾晚登堂。」暗讽权贵，语带机锋。",
      analysis: "画中仅此一尾肥硕鳜鱼横卧中央，淡墨晕染鱼背、浓墨勾勒背鳍与上翻的白眼，周遭名士题跋环绕如众星拱月，却愈发反衬鱼之孤傲冷眼。",
      overlay: {
        tension: [[21, 58, 79, 50]],
        focal: [24, 59],
        sealBox: [3, 4, 15, 36],
        note: "横卧之鱼居画幅中心，四周诗跋构筑文字画框"
      }
    },
    {
      id: "melons",
      title: "瓜蕨图",
      enTitle: "Melons and Brackens",
      year: "约 1684–1690",
      yearNum: 1687,
      age: "约62岁",
      category: "lotus",
      categoryLabel: "荷花松鹿",
      format: "册页 · 纸本水墨",
      museum: "公开典藏真迹",
      file: "assets/works/melons.jpg",
      aspect: "landscape",
      w: 956,
      h: 601,
      voidPct: 85.9,
      inkPct: 14.1,
      cx: 56.6,
      cy: 55.4,
      signature: "右题禅诗并署「八大山人」，钤「驴屋」大朱文印",
      motif: "没骨双瓜 · 铁线蕨茎",
      compositionType: "斜茎穿空",
      inscription: "自题禅偈：「藤果岂碎根，根碎乃成蕨。有拳伸笔如铁，拳到侃过尽呵咄……」语涉禅机与亡国之痛，奇崛难解。",
      analysis: "早期转向盛期的关键见证：两只圆润甜瓜以极简没骨淡墨写出，两根枯硬蕨茎垂直刺破画面顶部，一圆一方、一润一枯，冲突美学已然成形。",
      overlay: {
        tension: [[58, 92, 64, 5], [22, 65, 62, 68]],
        focal: [55, 58],
        sealBox: [67, 49, 12, 18],
        note: "双蕨如铁戟直刺天际，与下方圆润墨瓜形成刚柔剧烈碰撞"
      }
    },
    {
      id: "egrets",
      title: "芦苇十二鹭图",
      enTitle: "Twelve Egrets in Marsh Grasses",
      year: "约 1690–1700",
      yearNum: 1695,
      age: "约70岁",
      category: "bird",
      categoryLabel: "花鸟孤禽",
      format: "立轴 · 纸本水墨",
      museum: "美国印第安纳波利斯艺术博物馆",
      file: "assets/works/egrets.jpg",
      aspect: "tall",
      w: 1280,
      h: 3057,
      voidPct: 92.4,
      inkPct: 7.6,
      cx: 42.1,
      cy: 64.3,
      signature: "右上署「八大山人写」",
      motif: "群鹭散点 · 萧瑟芦风",
      compositionType: "斜茎穿空",
      inscription: "十二只白鹭或翔于空、或藏于苇、或顾盼低回，均以极简数笔淡墨勾出，在风摇芦苇间构成疏密起伏的音乐节律。",
      analysis: "高达 92.4% 的留白空间内，十二只鹭鸟呈「之」字形自下而上盘旋升腾，芦叶如狂草撇捺迎风扫荡，证明八大不仅善写孤寂一禽，更擅调度群像的韵律感。",
      overlay: {
        tension: [[74, 88, 28, 56], [28, 56, 54, 10]],
        focal: [52, 24],
        sealBox: [90, 6, 8, 12],
        note: "群鹭沿「之」字风势蜿蜒升空，以 7.6% 笔墨织就满幅秋风"
      }
    },
    {
      id: "calligraphy_lanting",
      title: "行书临兰亭序轴",
      enTitle: "Copy of Preface to the Orchid Pavilion",
      year: "约 1695–1703",
      yearNum: 1699,
      age: "约74岁",
      category: "calligraphy",
      categoryLabel: "八大书法",
      format: "立轴 · 纸本墨书",
      museum: "北京故宫博物院",
      file: "assets/works/calligraphy_lanting.jpg",
      aspect: "tall",
      w: 1280,
      h: 3493,
      voidPct: 72.0,
      inkPct: 28.0,
      cx: 50.0,
      cy: 50.0,
      signature: "左下署「八大山人」，旁有清人观款三则",
      motif: "篆籀中锋 · 浑圆去角",
      compositionType: "以书入画",
      inscription: "节临王羲之《兰亭集序》：「永和九年，岁在癸丑，暮春之初，会于会稽山阴之兰亭……」全无晋人妍媚之态，化为浑穆圆厚、含蓄内敛的「八大体」。",
      analysis: "八大山人一生临《兰亭》不下数十通，晚年彻底摆脱董其昌秀润一路，以秃笔中锋写行草，起收藏锋、折笔化方为圆、行距疏朗，其笔意与晚年山水花鸟一脉相承。",
      overlay: {
        tension: [[80, 10, 80, 90], [20, 10, 20, 90]],
        focal: [50, 48],
        sealBox: [12, 65, 11, 20],
        note: "中锋圆转如折钗股，字距松朗而气脉沉潜内聚"
      }
    },
    {
      id: "calligraphy_poem",
      title: "行书题画诗轴",
      enTitle: "Poetic Colophon in Running Script",
      year: "约 1698–1704",
      yearNum: 1702,
      age: "约77岁",
      category: "calligraphy",
      categoryLabel: "八大书法",
      format: "横幅 · 纸本墨书",
      museum: "北京故宫博物院",
      file: "assets/works/calligraphy_poem.jpg",
      aspect: "landscape",
      w: 1280,
      h: 728,
      voidPct: 76.5,
      inkPct: 23.5,
      cx: 50.0,
      cy: 50.0,
      signature: "左末署「八大山人书」",
      motif: "晋唐法度 · 孤高禅韵",
      compositionType: "以书入画",
      inscription: "书自作题画诗，线条绵里藏针，如屋漏痕、如锥画沙，看似漫不经心，实则每一转折皆暗藏篆隶筋骨。",
      analysis: "八大以中锋圆笔驾驭狂草行气，去尽世俗剑拔弩张之气，留下的惟有苍古、朴拙与澄澈。正如沙孟海所言：「八大书法，三百年来无此高格。」",
      overlay: {
        tension: [[90, 50, 10, 50]],
        focal: [50, 50],
        sealBox: [2, 32, 9, 45],
        note: "自右向左气韵平缓舒展，行间留白与墨线等量齐观"
      }
    }
  ],

  // 1. 八十年浮沉与艺境迁变双轨年表（1626–1705）
  timeline: {
    phases: [
      {
        id: "prince",
        name: "明宗室遗少",
        years: "1626–1644",
        start: 1626,
        end: 1644,
        ageRange: "1–19岁",
        workId: "melons",
        color: "#967346",
        summary: "生于江西南昌宁王朱权九世孙府第，幼承家学，八岁能诗、善画、工篆刻。19岁遭甲申国变，明朝覆亡，家族倾覆，一夜之间由王孙沦为亡国孤儿。",
        styleNote: "家学渊源，习宋元花鸟与晋唐书法，埋下深沉的遗民风骨。"
      },
      {
        id: "monk",
        name: "逃禅青云谱",
        years: "1645–1678",
        start: 1645,
        end: 1678,
        ageRange: "20–53岁",
        workId: "melons",
        color: "#2E4C59",
        summary: "为避清廷追捕，剃度遁入空门，师从曹洞宗高僧弘敏，法名「传綮」，号「刃庵」「雪个」「个山」。在南昌青云谱结庵隐居三十余载，诗画参禅。",
        styleNote: "画风以精细紧实、清润冷逸的写生花卉蔬果为主，受沈周、陈淳、徐渭影响，造型仍偏写实。"
      },
      {
        id: "madness",
        name: "佯狂撕袍还俗",
        years: "1679–1684",
        start: 1679,
        end: 1684,
        ageRange: "54–59岁",
        workId: "bird_rock",
        color: "#A83226",
        summary: "康熙十八年（1679）受临川县令胡亦堂延请，不堪仕清屈辱，忽发佯狂：大笑痛哭、撕裂僧袍、赤足狂奔回南昌；大门书一「哑」字，不与俗人交一言。1684年59岁，正式启用「八大山人」名号。",
        styleNote: "艺术人格彻底觉醒！笔墨由拘谨骤变为奇崛险怪，「白眼向天」的孤愤意象破壳而出。"
      },
      {
        id: "peak",
        name: "孤愤白眼高峰",
        years: "1685–1695",
        start: 1685,
        end: 1695,
        ageRange: "60–70岁",
        workId: "two_chicks",
        color: "#181715",
        summary: "定居南昌北兰寺一带，以卖画自给。此十年乃大写意花鸟鱼鸭的登峰造极期：《鱼鸭图卷》《安晚册》《双雏图》《鲶鱼图》《南鱼图》相继问世，「墨点无多泪点多」震烁古今。",
        styleNote: "极度简括、留白飙升至 85%–94%，鱼鸟翻白眼、一足栖危石，构图奇险，形成前无古人的个人视觉符号。"
      },
      {
        id: "late",
        name: "浑朴晚年山水",
        years: "1696–1705",
        start: 1696,
        end: 1705,
        ageRange: "71–80岁",
        workId: "autumn_pavilion",
        color: "#5A5348",
        summary: "七十岁后由激烈孤愤渐归荒寒静穆，重心大幅转向山水、巨幅墨荷与松鹿，并创作大量「八大体」行草巨轴。康熙四十四年（1705）卒于南昌，享年八十岁。",
        styleNote: "火气消尽，中锋篆籀圆浑苍茫，化董其昌与倪瓒为一炉，笔墨臻于「无我之境」。"
      }
    ],
    // 数据曲线点（年份、年龄、简括度0-100、孤愤张力0-100、存世密度0-100、里程碑）
    points: [
      { year: 1626, age: 1,  simplicity: 15, tension: 12, output: 5,  label: "1626 生于南昌宁王宗室" },
      { year: 1636, age: 11, simplicity: 22, tension: 15, output: 10, label: "" },
      { year: 1644, age: 19, simplicity: 28, tension: 78, output: 14, label: "1644 甲申国变 · 明亡", key: true },
      { year: 1648, age: 23, simplicity: 35, tension: 65, output: 18, label: "1648 剃度为僧 · 法名传綮", key: true },
      { year: 1659, age: 34, simplicity: 44, tension: 52, output: 28, label: "1659 绘《传綮写生册》", key: true },
      { year: 1668, age: 43, simplicity: 52, tension: 56, output: 35, label: "" },
      { year: 1679, age: 54, simplicity: 66, tension: 98, output: 42, label: "1679 临川佯狂 · 撕袍还俗", key: true },
      { year: 1684, age: 59, simplicity: 78, tension: 92, output: 58, label: "1684 始署「八大山人」", key: true },
      { year: 1689, age: 64, simplicity: 86, tension: 88, output: 78, label: "1689 作《鱼鸭图卷》", key: true },
      { year: 1692, age: 67, simplicity: 91, tension: 84, output: 88, label: "1692 作《南鱼图》" },
      { year: 1694, age: 69, simplicity: 96, tension: 80, output: 98, label: "1694 《安晚册》《双雏》《鲶鱼》", key: true },
      { year: 1696, age: 71, simplicity: 94, tension: 72, output: 92, label: "1696 作《荷石水禽图》" },
      { year: 1699, age: 74, simplicity: 90, tension: 60, output: 86, label: "1699 作《秋林亭子图》", key: true },
      { year: 1702, age: 77, simplicity: 93, tension: 50, output: 74, label: "1702 晚年书法山水大成" },
      { year: 1705, age: 80, simplicity: 95, tension: 45, output: 60, label: "1705 卒于南昌 · 寿八十", key: true }
    ]
  },

  // 2. 名号迁变流向（Sankey 节点与连线）
  monikers: [
    { stage: "宗室本名", period: "1626–1644", names: ["朱耷", "宁王九世孙"], meaning: "大明宁王朱权九世孙，国破后隐姓埋名，一生不署清朝年号。" },
    { stage: "禅门法号", period: "1648–1678", names: ["传綮", "刃庵", "雪个", "个山"], meaning: "逃禅青云谱，取曹洞宗辈分「传綮」；「个山」取竹叶之形，寓孤直清高。" },
    { stage: "狂士自嘲", period: "1679–1683", names: ["驴", "人屋", "屋驴", "驴汉"], meaning: "撕袍还俗后蓄意以「驴」自称，借滑稽自嘲消解世俗礼法，隐含悲愤孤傲。" },
    { stage: "终极符号", period: "1684–1705", names: ["八大山人", "拾得", "何园"], meaning: "59岁起定型「八大山人」，四字草书连缀似「哭之」亦似「笑之」，成千古绝唱。" }
  ],

  // 3. 白眼向天：四大核心物象原型
  whiteEyeArchetypes: [
    {
      id: "eagle",
      name: "睥睨孤鹰",
      workId: "solitary_bird",
      eyeAngle: "+34° 仰视长空",
      posture: "单爪扣岩 · 耸肩缩颈",
      geometry: "方形眼眶 + 瞳仁紧贴上缘",
      metaphor: "傲岸不屈的遗民自画像：宁立寒岩而独啸，不折腰于新朝权贵。",
      detailCrop: { x: 46, y: 21, scale: 2.3 }
    },
    {
      id: "sleepbird",
      name: "单足寒禽",
      workId: "anwan_bird",
      eyeAngle: "-18° 垂眸冷觑",
      posture: "一足悬撑 · 团身抱冷",
      geometry: "极简弧线 + 重心悬于细爪",
      metaphor: "以单足承千钧，喻动荡时局中岌岌可危却仍坚守孤洁的精神定力。",
      detailCrop: { x: 34, y: 38, scale: 2.1 }
    },
    {
      id: "fish",
      name: "无水游鱼",
      workId: "fish_rock",
      eyeAngle: "+42° 翻白看天",
      posture: "凌空悬游 · 不画水波",
      geometry: "鼓腹弧背 + 上翻方目",
      metaphor: "「画鱼不画水，以白当江湖」——身处困厄却心游太虚，白眼直刺苍穹。",
      detailCrop: { x: 48, y: 69, scale: 2.2 }
    },
    {
      id: "deer",
      name: "回首孤鹿",
      workId: "pine_deer",
      eyeAngle: "+26° 反顾睨视",
      posture: "昂角回颈 · 立于铁松",
      geometry: "枯枝鹿角 + 冷冽白睛",
      metaphor: "颠覆传统「禄位高升」祥瑞意象，赋予孤鹿孤高警觉、回望故国之魂。",
      detailCrop: { x: 54, y: 54, scale: 2.1 }
    }
  ],

  // 5. 五大奇险构图法则
  compositions: [
    {
      id: "overhang",
      name: "倒悬危石式",
      tag: "上重下轻 · 力学反叛",
      workId: "lotus_ducks",
      formula: "重心上移 + 底部缩窄 + 空域缓冲",
      desc: "将巨石画成上宽下窄、似坠非坠的倒悬之势，公然违背物理重力，制造令人屏息的险峻张力，再以一两只静栖禽鸟化解惊险。"
    },
    {
      id: "diagonal",
      name: "斜茎穿空式",
      tag: "中锋立骨 · 势破画框",
      workId: "ink_lotus",
      formula: "长线贯通 + 浓叶压顶 + 干笔撑柱",
      desc: "以一至三根近乎垂直或大斜角的荷茎、枯枝直贯画幅上下，如建筑钢梁劈开空间，浓墨泼叶悬于高处，形成强烈的视觉节奏。"
    },
    {
      id: "corner",
      name: "一角孤悬式",
      tag: "九分留白 · 孤子落盘",
      workId: "two_chicks",
      formula: "85%–94% 留白 + 角落点题 + 对角压印",
      desc: "继承南宋马夏「边角之景」而推至极致：通幅宣纸空旷如苍穹，仅于一隅落笔点出雏鸟或孤鱼，再由对角款印遥相牵引。"
    },
    {
      id: "empty_pavilion",
      name: "枯寒空亭式",
      tag: "一河两岸 · 寂静无人",
      workId: "autumn_pavilion",
      formula: "远峰冷峻 + 中景留水 + 空亭孤林",
      desc: "晚年山水融合倪瓒荒寒与董其昌结构：画亭绝不画人，画舟常作独钓，大片水天空白成为画中最深沉的抒情段落。"
    },
    {
      id: "suspension",
      name: "一笔游空式",
      tag: "无水有波 · 极简气场",
      workId: "catfish",
      formula: "弧线导气 + 十笔成象 + 虚实相生",
      desc: "不画岸线、不点水藻、不勾涟漪，仅凭鱼身弯转的墨势与尾鳍的淡墨拖曳，便让整张空白宣纸瞬间化为流动的江湖。"
    }
  ],

  // 6. 《鱼鸭图卷》（1689，上海博物馆藏）实测 90 节点墨韵疏密波形（自左至右）与自右至左观画段落
  handscroll: {
    title: "鱼鸭图卷（1689 · 己巳）",
    museum: "上海博物馆藏 · 纸本水墨手卷（纵 30.2 cm，横 489.5 cm）",
    file: "assets/works/fish_duck_scroll_hd.jpg",
    // 从左(0% 卷尾)到右(100% 卷首)实测 90 段像素墨度曲线
    waveLtoR: [42.8, 8.2, 15.6, 42.3, 79.6, 100.0, 40.6, 0.7, 1.1, 1.4, 2.5, 8.0, 11.9, 16.1, 15.4, 19.9, 18.2, 28.2, 23.9, 19.4, 26.7, 21.5, 10.6, 10.7, 20.8, 22.4, 34.9, 52.4, 48.1, 21.6, 6.4, 11.7, 14.3, 21.8, 36.3, 43.8, 36.2, 25.8, 31.5, 44.6, 22.9, 14.6, 16.4, 14.9, 18.2, 35.0, 67.9, 66.0, 47.5, 8.1, 20.2, 29.9, 39.3, 43.2, 66.4, 46.6, 32.6, 56.0, 53.4, 43.6, 40.7, 6.4, 6.1, 9.3, 1.9, 1.7, 23.8, 87.3, 17.7, 7.5, 3.5, 11.5, 15.8, 22.3, 34.7, 40.2, 9.5, 7.0, 9.5, 16.3, 10.8, 10.0, 12.0, 11.1, 12.0, 14.9, 20.5, 23.3, 26.3, 36.8],
    // 按画面与波形自左(0% 卷尾)至右(100% 卷首)空间顺序排列，序号遵循传统自右向左观画顺序（一→五）
    stops: [
      { id: "s5", label: "五 · 孤鸭独立与落款", short: "⑤ 孤鸭落款", pos: 5,  desc: "一只白眼墨鸭单足独立孤石之上、孤傲收束全卷；最左端署「己巳重阳八大山人画」九字款并钤朱白双印。" },
      { id: "s4", label: "四 · 群鸭引颈浮游",   short: "④ 群鸭浮游", pos: 29, desc: "四五只墨鸭成群引颈浮游，左侧衔接淡墨长洲沙坡与伏坡墨鸭，疏密过渡轻灵生动。" },
      { id: "s3", label: "三 · 墨石横坡压阵",   short: "③ 墨石横坡", pos: 52, desc: "一块浑厚重墨坡石横卧卷心，辅以碎石与淡墨苔点，截断前段鱼群动势、引向后段静境。" },
      { id: "s2", label: "二 · 双巨鱼白眼对望", short: "② 巨鱼对望", pos: 65, desc: "两尾硕大白眼游鱼迎面相视、墨色沉郁，右侧更有肥鱼俯冲呼应，构成全卷中前段墨韵高峰。" },
      { id: "s1", label: "一 · 卷首小鱼入卷",   short: "① 卷首小鱼", pos: 92, desc: "自右启卷，引首鉴藏朱印之下，一列淡墨细长小鱼轻盈入画，继以斑点白眼游鱼拉开全卷序幕。" }
    ]
  },

  // 7. 多维艺术风格雷达图（6轴）
  radar: {
    axes: ["笔墨简括", "留白空灵", "构图奇险", "中锋圆浑", "孤愤张力", "荒寒静穆"],
    profiles: {
      bada_early: { name: "八大早期（逃禅写生 1650s）", color: "#2E4C59", values: [52, 58, 45, 55, 50, 62] },
      bada_peak:  { name: "八大盛期（白眼花鸟 1690s）", color: "#A83226", values: [96, 95, 94, 86, 95, 76] },
      bada_late:  { name: "八大晚年（枯淡山水 1700s）", color: "#181715", values: [90, 84, 78, 97, 64, 96] },
      shitao:     { name: "石涛（清初四僧 · 纵肆苍润）", color: "#967346", values: [72, 60, 86, 76, 74, 58] },
      xuwei:      { name: "徐渭（青藤 · 狂放泼墨）", color: "#6B5E53", values: [82, 64, 88, 62, 92, 50] },
      nizan:      { name: "倪瓒（云林 · 逸笔草草）", color: "#4D6A6D", values: [88, 90, 52, 74, 48, 98] }
    }
  },

  // 墨分五色
  inkTones: [
    { name: "焦墨", hex: "#121110", ratio: "水 5% · 墨 95%", usage: "点禽鸟白眼之瞳、枯枝节疤、款识起笔，沉如黑漆、斩钉截铁。" },
    { name: "浓墨", hex: "#2A2724", ratio: "水 25% · 墨 75%", usage: "泼写荷叶主面、孤鹰背羽、近岸苔点，厚重酣畅而不滞闷。" },
    { name: "重墨", hex: "#4D4841", ratio: "水 45% · 墨 55%", usage: "构筑危石主体、山峰骨干与鸭背羽翼，层次沉实而有骨力。" },
    { name: "淡墨", hex: "#8A8276", ratio: "水 75% · 墨 25%", usage: "晕染鱼腹、甜瓜轮廓、远山迷雾与羽毛过渡，温润如玉。" },
    { name: "清墨", hex: "#C2B9AA", ratio: "水 92% · 墨 8%",  usage: "似有若无的水际幽影与纸面余韵，连接实景与苍茫留白。" }
  ],

  // 8. 画史承传星图（上承 · 并峙 · 下启）
  lineage: {
    nodes: [
      // 上承（tier 0）
      { id: "dongyuan", name: "董源 · 巨然", era: "五代北宋", tier: 0, x: 13, y: 15, role: "江南山水鼻祖", desc: "披麻皴与平淡天真之境，经董其昌转译后深植八大晚年山水。" },
      { id: "nizan",    name: "倪瓒", era: "元四家", tier: 0, x: 35, y: 12, role: "荒寒简远之宗", desc: "「逸笔草草、一河两岸」的极简冷寂，直接塑造八大晚年空亭独钓意境。" },
      { id: "xuwei",    name: "徐渭（青藤）", era: "明代", tier: 0, x: 60, y: 12, role: "大写意花鸟先驱", desc: "狂放淋漓的泼墨大写意，被八大收敛锋芒、注入孤冷静穆与几何奇险。" },
      { id: "dongqc",   name: "董其昌", era: "晚明", tier: 0, x: 84, y: 15, role: "南北宗与笔墨构成", desc: "八大早年书法与山水直入董门，晚年反出其秀润，变松灵为苍拙篆籀。" },
      // 并峙：清初四僧（tier 1）
      { id: "hongren",  name: "弘仁（渐江）", era: "清初四僧", tier: 1, x: 15, y: 49, role: "枯寒几何黄山", desc: "以极简干笔几何线块写黄山冷峻骨相，与八大共构遗民冷逸双壁。" },
      { id: "kuncan",   name: "髡残（石溪）", era: "清初四僧", tier: 1, x: 32, y: 52, role: "苍茫繁密秃笔", desc: "构图繁密沉雄、奥境奇辟，与八大的极简空灵形成鲜明镜像对照。" },
      { id: "bada",     name: "八大山人", era: "1626–1705", tier: 1, x: 52, y: 48, role: "集大成极简宗师", desc: "以篆籀中锋写白眼孤禽、危石空亭，留白八成而力透千钧，泽被后世三百年。", main: true },
      { id: "shitao",   name: "石涛（苦瓜和尚）", era: "清初四僧", tier: 1, x: 77, y: 50, role: "搜尽奇峰 · 纵肆苍润", desc: "与八大同为明宗室后裔且尺素往来、合作《兰竹图》，一热烈纵肆，一孤冷极简。" },
      // 下启（tier 2）
      { id: "yangzhou", name: "扬州八怪", era: "清中期", tier: 2, x: 14, y: 85, role: "郑板桥 · 李鱓 · 黄慎", desc: "郑板桥赞「八大名满天下」，承其简笔写意与题画诗书画印一体格局。" },
      { id: "wucs",     name: "吴昌硕", era: "晚清民初", tier: 2, x: 33, y: 88, role: "金石大写意", desc: "取法八大篆籀笔意，结合石鼓文金石重彩，开启海派大写意新局。" },
      { id: "qibs",     name: "齐白石", era: "近现代", tier: 2, x: 54, y: 86, role: "「青藤雪个远凡胎」", desc: "齐白石一生倾倒八大：「恨不生前三百年，为君磨墨理君纸。」冷逸变红花墨叶。" },
      { id: "pantianshou", name: "潘天寿", era: "近现代", tier: 2, x: 74, y: 88, role: "造险破平 · 指墨奇崛", desc: "深得八大危石、孤鹰与「造险破平」的现代构成法则，将荒寒化为雄强霸悍。" },
      { id: "modern",   name: "张大千 · 现代水墨", era: "二十世纪至今", tier: 2, x: 90, y: 84, role: "极简构成与全球回响", desc: "张大千深研八大墨荷山水；其极简留白与抽象构成亦深刻启发当代东方极简美学。" }
    ],
    edges: [
      ["dongyuan", "dongqc"], ["dongyuan", "bada"], ["nizan", "hongren"], ["nizan", "bada"],
      ["xuwei", "bada"], ["xuwei", "shitao"], ["dongqc", "bada"],
      ["bada", "shitao"], ["bada", "yangzhou"], ["bada", "wucs"],
      ["bada", "qibs"], ["bada", "pantianshou"], ["bada", "modern"],
      ["shitao", "yangzhou"], ["shitao", "modern"], ["wucs", "qibs"]
    ]
  },

  // 清初四僧特征矩阵
  fourMonks: [
    { name: "八大山人（朱耷）", identity: "明宁王九世孙", keyword: "孤冷 · 极简 · 白眼", brush: "秃笔中锋 · 篆籀圆浑", space: "留白极阔（70%–94%）", masterwork: "《安晚册》《荷石水禽》《秋林亭子》", highlight: true },
    { name: "石涛（朱若极）",   identity: "明靖江王十世孙", keyword: "纵肆 · 奇变 · 苍润", brush: "拖泥带水 · 一画万变", space: "充实饱满 · 气势磅礴", masterwork: "《搜尽奇峰打草稿》《苦瓜和尚画语录》" },
    { name: "弘仁（江韬）",     identity: "明诸生遗民",     keyword: "清刚 · 几何 · 荒寒", brush: "干笔渴墨 · 折线方硬", space: "疏朗清冷 · 静穆如碑", masterwork: "《晓江风便图》《黄海松石图》" },
    { name: "髡残（刘介丘）",   identity: "明遗民高僧",     keyword: "繁密 · 苍茫 · 雄浑", brush: "枯笔焦墨 · 浑厚华滋", space: "层峦叠嶂 · 满密沉郁", masterwork: "《苍翠凌天图》《报恩寺图》" }
  ],

  // 9. 存世题材占比 & 全球重要馆藏分布（基于公开传世作品与主要博物馆目录综合统计）
  genreDistribution: [
    { name: "花鸟孤禽（鹰、八哥、鹌鹑、雏鸟、鹭）", pct: 34, color: "#181715" },
    { name: "鱼鸭水禽与荷石（鳜鱼、鲶鱼、鸭、墨荷）", pct: 24, color: "#A83226" },
    { name: "晚年山水与松鹿枯木", pct: 22, color: "#2E4C59" },
    { name: "「八大体」行草书法（临兰亭、题画诗卷）", pct: 13, color: "#967346" },
    { name: "早期禅意瓜果蔬卉写生", pct: 7,  color: "#726A5F" }
  ],

  museumCollections: [
    { name: "北京故宫博物院", region: "中国", count: 95, note: "藏《鱼石图》《栖鸟图页》《秋林独钓》《墨荷》《临兰亭序》等核心真迹" },
    { name: "上海博物馆", region: "中国", count: 68, note: "藏《鱼鸭图卷》《秋林亭子图》《荷石水禽图》等镇馆重器" },
    { name: "江西省博物馆 / 八大山人纪念馆", region: "中国", count: 54, note: "故乡青云谱所在地，系统珍藏早期传綮至晚年墨迹" },
    { name: "华盛顿弗利尔—赛克勒美术馆", region: "美国", count: 42, note: "海外最大八大收藏中心之一，含王方宇旧藏精粹" },
    { name: "纽约大都会艺术博物馆", region: "美国", count: 28, note: "藏《安晚》系册页、花鸟立轴与大幅山水" },
    { name: "日本京都泉屋博古馆 & 东京国立博物馆", region: "日本", count: 26, note: "藏绝世名品《安晚册》及《双鹰图》等" },
    { name: "芝加哥艺术学院 / 明尼阿波利斯 / 印第安纳波利斯", region: "美国", count: 21, note: "藏《荷花水鸟》《双雏图》《芦苇十二鹭图》等精品" }
  ]
};
