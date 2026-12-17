const translations = {
    en: {
        title: "Clues",
        navEnter: "Enter Game",
        navHome: "Home",
        langBtn: "中文",
        nextBtn: "Enter Game",

        intro1: 'You are Conan Edogawa, a high school detective turned into a child by villains. You pretend to be an ordinary kid and follow detective Kogoro Mouri.',
        intro2: 'Invited to a banquet at the "Twilight Villa," the suspension bridge is blown up, trapping everyone inside.',
        intro3: 'A voice echoes: "Unravel the castle\'s secret, or no one leaves alive!"',
        intro4: 'Secretly collect clues through four mini-games to find the true culprit!',
        charactersTitle: "Characters:",
        char1: "- Kogoro Mouri: Your guardian, unusually calm tonight.",
        char2: "- Ran Mouri: Your strong childhood friend.",
        char3: "- Chima Kazuyo: A knowledgeable detective with a pocket watch.",
        char4: "- Oogami Kisuke: A picky gourmet detective.",
        char5: "- Other detectives: Potential helpers.",

        story1Text: "Gourmet Daikami takes a sip of wine and collapses, poisoned! Crawling under the table, you find scattered scraps and tableware. Piece together the clues!",
        act1Title: "Act 1:",
        clue1: "- Clue 1: Poison was smeared on the rim of the left-handed wine glass. Ooshima is left-handed, indicating an accomplice!",
        clue2: '- Clue 2: The invitation reads "Someone is impersonating someone else." Tonight\'s "Uncle Mori" is in disguise!',

        story2Text: "As everyone rushes to escape by car, it suddenly explodes! Finding a secret underground passage beneath it, slip into the tunnel to collect her dropped items.",
        act2Title: "Act 2:",
        clue3: "- Clue 3: You found Chizuru's pocket watch! The bombing was a ruse; she is hiding in a wall cavity.",

        story3Text: 'Teammates are attacked in the hallway. Sneak through the castle corridors to pass notes so everyone can "play dead" and trick the culprit!',
        act3Title: "Act 3:",
        clue4: "- Clue 4: The team coordinated their act! Chizuru emerged triumphantly, only to be caught red-handed and confess her plot for revenge.",

        story4Text: "Scraping the wall reveals solid gold! But the self-destruct mechanism triggers a massive fire. Put out the flames at the stairway and lead everyone to the roof!",
        conanText: "Truth Revealed!",
        act4Title: "Act 4 Ending:",
        ending1: 'On the rooftop, "Kogoro Mouri" rips off his mask—he is the Phantom Thief Kid!',
        ending2: "Using a hang glider and helicopter, Kid rescues everyone. Congratulations, Detective, you survived!",

        copyright: "Disclaimer: All character images on this website belong to the Detective Conan animation company (TMS Entertainment / Gosho Aoyama). This site is for educational and non-commercial use only."
    },
    zh: {
        title: "线索",
        navEnter: "进入游戏",
        navHome: "返回首页",
        langBtn: "English",
        nextBtn: "进入游戏",

        intro1: "你是江户川柯南，一名被反派变小的高中生侦探。你伪装成普通小孩，跟在毛利小五郎侦探身边。",
        intro2: "受邀参加“黄昏之馆”的晚宴时，吊桥突然被炸毁，所有人被困在城堡里。",
        intro3: "一个声音回荡着：“解开城堡的秘密，否则谁也别想活着离开！”",
        intro4: "通过四个小游戏秘密收集线索，找出真正的凶手！",
        charactersTitle: "角色介绍：",
        char1: "- 毛利小五郎：你的监护人，今晚异常冷静。",
        char2: "- 毛利兰：你强大的青梅竹马。",
        char3: "- 千间降代：随身携带怀表、博学多才的侦探。",
        char4: "- 大上祝善：挑剔的美食家侦探。",
        char5: "- 其他侦探：潜在的帮手。",

        story1Text: "美食家大上喝了一口红酒后中毒倒下！你钻到桌子底下，发现了散落的纸片和餐具。把线索拼凑起来吧！",
        act1Title: "第一幕：",
        clue1: "- 线索 1：毒药涂在左撇子使用的酒杯杯口。大上是左撇子，说明还有同伙！",
        clue2: "- 线索 2：邀请函上写着“有人在冒充别人”。今晚的“毛利叔叔”是伪装的！",

        story2Text: "大家急忙开车逃跑时，车子突然爆炸！你在车下发现了一条秘密地下通道，溜进隧道收集她掉落的物品。",
        act2Title: "第二幕：",
        clue3: "- 线索 3：你找到了千间的怀表！爆炸只是障眼法，她正藏在墙体夹层里。",

        story3Text: "队友在走廊里遭到袭击。潜入城堡走廊传递纸条，让大家配合“装死”来引出凶手！",
        act3Title: "第三幕：",
        clue4: "- 线索 4：大家配合演戏！千间得意洋洋地现身，结果被当场抓获并供出了复仇阴谋。",

        story4Text: "刮开墙壁露出了纯金！但自毁装置引发了大火。扑灭楼梯口的火焰，带领大家前往屋顶！",
        conanText: "真相大白！",
        act4Title: "第四幕结局：",
        ending1: "在屋顶上，“毛利小五郎”撕下了面具——他竟然是怪盗基德！",
        ending2: "借助滑翔翼和直升机，基德救出了所有人。恭喜你，侦探，你活下来了！",

        copyright: "免责声明：本网站所有角色图片均归《名侦探柯南》动画公司（TMS Entertainment / 青山刚昌）所有。本网站仅用于学习与非商业用途。"
    }
};

let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("lang-btn");
    if (!langBtn) return;

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "zh" : "en";
        const dict = translations[currentLang];

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    });
});
