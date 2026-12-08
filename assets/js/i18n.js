// EN / VI / KR language switch.
// English lives in the HTML. Each entry below is matched by how the English paragraph STARTS.
// {0}, {1}... re-insert the paragraph's own links in order; {0|text} also replaces the link text.
// If you edit an English paragraph, update its translations here too. Paragraphs without an entry stay in English.
(() => {
    const KEY = 'narom-lang';

    const labels = {
        'HOME': ['TRANG CHỦ', '홈'],
        'RESEARCH': ['NGHIÊN CỨU', '연구'],
        'PUBLICATIONS': ['CÔNG BỐ', '논문'],
        'NEWS': ['TIN TỨC', '소식'],
        '>> See more': ['>> Xem thêm', '>> 더보기'],
        'Biography': ['Tiểu sử', '약력'],
        'Recent News': ['Tin mới', '최근 소식']
    };

    const paragraphs = [
        ['Postdoctoral Researcher,',
            'Nghiên cứu viên sau tiến sĩ, {0|Kỹ thuật Cơ khí và Hàng không}',
            '박사후연구원, {0|기계항공공학}'],
        ['Research interests',
            '{0|Hướng nghiên cứu}',
            '{0|연구 분야}'],
        ['My expertise spans numerical',
            'Chuyên môn của tôi gồm <strong>mô phỏng số</strong>, <strong>thực nghiệm</strong>, <strong>động lực học bay</strong> và <strong>khí động lực học</strong> của phương tiện bay cánh cố định, cánh vỗ và cánh quay, cũng như <strong>thiết kế</strong> và <strong>chế tạo</strong> robot cá dưới nước. Hiện tôi tập trung vào hướng giao thoa giữa <strong>AI</strong>, <strong>học máy</strong> và <strong>tối ưu hóa</strong> cho <strong>thiết kế</strong>, <strong>phân tích ổn định</strong> và <strong>điều khiển</strong> robot phỏng sinh học. Về lâu dài, nghiên cứu của tôi hướng đến khả năng di chuyển hiệu quả của các hệ robot phỏng sinh học, đặc biệt là robot đa phương thức di chuyển.',
            '전문 분야는 <strong>수치 시뮬레이션</strong>, <strong>실험</strong>, 고정익·플래핑익·회전익 비행체의 <strong>비행 동역학</strong> 및 <strong>공기역학</strong>, 그리고 수중 로봇 물고기의 <strong>설계</strong> 및 <strong>제작</strong>입니다. 현재는 <strong>AI</strong>, <strong>머신러닝</strong> 및 <strong>최적화</strong>의 융합을 통한 생체모방 로봇의 <strong>설계</strong>, <strong>안정성 해석</strong> 및 <strong>제어</strong>에 집중하고 있습니다. 장기적으로는 생체모방 로봇 시스템, 특히 다중 이동 방식 로봇의 효율적인 이동을 목표로 합니다.'],
        ['Curriculum Vitae |',
            '{0|Lý lịch khoa học} | {1} | {2} | {3}.',
            '{0|이력서} | {1} | {2} | {3}.'],
        ['Dr. Nguyen earned',
            'TS. Nguyễn Khánh nhận bằng kỹ sư ngành Kỹ thuật Cơ khí (Hàng không) tại {0|Trường Đại học Bách khoa TP. Hồ Chí Minh (HCMUT)}, Việt Nam, năm 2018, thuộc chương trình chọn lọc Việt–Pháp 5 năm ngành Cơ khí và Hàng không, {1}, phối hợp với {2} tại Poitiers, Pháp. Chương trình được {3} kiểm định và được công nhận nhãn {4} bậc Master. Anh xếp hạng 2 trên 15 sinh viên chuyên ngành Hàng không (học tại Việt Nam) và đủ điều kiện sang làm đồ án tốt nghiệp tại ISAE-ENSMA. Anh nhận bằng Tiến sĩ tại {5|Đại học Konkuk} dưới sự hướng dẫn của GS. {6} năm 2026.',
            'Nguyen 박사는 2018년 베트남 {0|호치민시 공과대학교(HCMUT)}에서 기계공학(항공) 공학사 학위를 취득했습니다. 재학 중 프랑스 푸아티에의 {2}와 공동 운영하는 5년제 베트남–프랑스 기계항공공학 선발 과정인 {1}을 이수했습니다. 이 과정은 {3}의 인증을 받았으며 {4} 석사 라벨을 인정받았습니다. 항공 전공(베트남 과정) 15명 중 2위를 차지하여 ISAE-ENSMA 졸업논문 파견 자격을 얻었습니다. 2026년 {5|건국대학교}에서 {6|박훈철} 교수의 지도로 박사 학위를 취득했습니다.'],
        ['He has been a',
            'Từ năm 2026, anh là {0|nghiên cứu viên sau tiến sĩ BK21} tại Đại học Konkuk. Anh đã nhận nhiều giải thưởng, gồm {1|Giải Luận án Xuất sắc} của Hội Kỹ sư Cơ khí Hàn Quốc (2026), {2|Giải thưởng Học thuật Xuất sắc} (Tân Tiến sĩ xuất sắc nhất) của Khoa Kỹ thuật, Đại học Konkuk (2026), {3|Giải Bài báo Hội nghị Tốt nhất} tại International Conference on Intelligent Unmanned Systems (2025, 2022) và của Korean Society for Aeronautical and Space Sciences (2024), {4|danh hiệu Sinh viên Xuất sắc} của HCMUT (2018) và {5|danh hiệu Sinh viên Tiêu biểu} của HCMUT (2017, 2014). Anh thuộc top 1% toàn quốc (khoảng 500.000 thí sinh) trong kỳ thi tuyển sinh đại học năm 2013 và nhận {6|danh hiệu Học sinh Tiêu biểu} của Trường THPT Trần Phú (TP. Hồ Chí Minh), dành cho học sinh đỗ đại học xuất sắc nhất trường (top 0,2% trong khoảng 1.000 học sinh).',
            '2026년부터 건국대학교 {0|BK21 박사후연구원}으로 재직 중입니다. 주요 수상 경력으로는 대한기계학회 {1|우수 박사학위논문상}(2026), 건국대학교 공과대학 {2|우수 학술상}(최우수 박사 졸업생, 2026), International Conference on Intelligent Unmanned Systems(2025, 2022) 및 한국항공우주학회(2024)의 {3|우수 학술대회 논문상}, HCMUT {4|우수 학생상}(2018)과 {5|모범 학생상}(2017, 2014)이 있습니다. 2013년 베트남 대학입학시험에서 전국 상위 1%(수험생 약 50만 명)를 기록하여, 호치민시 쩐푸 고등학교에서 가장 우수한 대학 합격생에게 수여하는 {6|모범 학생 표창}을 받았습니다(약 1,000명 중 상위 0.2%).'],
        ['Beyond research,',
            'Ngoài nghiên cứu, Khánh hướng dẫn các nhóm sinh viên tại HCMUT về di chuyển phỏng sinh học. Anh giúp sinh viên khám phá nguyên lý chuyển động trong tự nhiên qua mô phỏng và áp dụng vào các phương tiện không người lái, đồng thời hoan nghênh hợp tác trong các lĩnh vực liên quan. Anh cũng quan tâm đến thiết kế và phân tích tính toán xe cho các cuộc thi sinh viên Formula SAE (FSAE).',
            '연구 외에도 Nguyen은 HCMUT에서 생체모방 이동을 주제로 하는 학생 그룹을 이끌고 있습니다. 학생들이 시뮬레이션을 통해 자연의 운동 원리를 탐구하고 이를 무인 이동체에 적용하도록 돕고 있으며, 관련 분야의 협력을 환영합니다. 또한 Formula SAE(FSAE) 학생 대회 차량의 설계와 전산 해석에도 관심이 있습니다.'],
        ["Nguyen's first experimental",
            'Nghiên cứu thực nghiệm đầu tiên của Khánh về phát triển robot di chuyển dưới nước nhanh và hiệu quả, {0}, đã được chấp nhận đăng trên Ocean Engineering, tạp chí xếp hạng 1 ở cả hai lĩnh vực JCR Marine và JCR Ocean Engineering.',
            '빠르고 효율적인 수중 로봇 이동 개발에 관한 Nguyen의 첫 실험 연구 {0}가 JCR 해양 및 해양공학 분야 1위 저널인 Ocean Engineering에 게재 승인되었습니다.'],
        ['Congratulations to Giheon Ha on the acceptance',
            'Chúc mừng Giheon Ha có bài báo {0} được chấp nhận đăng trên {1}. Khánh tham gia công trình này với vai trò tác giả thứ hai.',
            '하기헌 연구원의 논문 {0}가 {1}에 게재 승인된 것을 축하합니다. Nguyen은 제2저자로 참여했습니다.'],
        ['Nguyen received the',
            'Khánh nhận {0|Giải Luận án Xuất sắc} của Hội Kỹ sư Cơ khí Hàn Quốc (Phân ban Kỹ thuật Sinh học). Anh là {1|người nước ngoài duy nhất} trong năm tiến sĩ được trao giải đến từ các cơ sở hàng đầu như KIST, KAIST và SNU.',
            'Nguyen은 대한기계학회(바이오공학부문) {0|우수 박사학위논문상}을 수상했습니다. KIST, KAIST, SNU 등 주요 기관 출신 박사 수상자 5명 중 {1|유일한 외국인 수상자}였습니다.'],
        ['His award-winning dissertation,',
            'Luận án đoạt giải, {0}, đề xuất một khung thiết kế có thể mở rộng quy mô cho robot cá. Khung này kết hợp tốc độ bơi, tần số và mô-men động cơ cùng hiệu suất năng lượng để thay thế cách làm thử-sai truyền thống.',
            '수상 논문 {0}는 로봇 물고기를 위한 확장 가능한 설계 체계를 제시합니다. 유영 속도, 모터 주파수와 토크, 에너지 효율을 통합하여 기존의 시행착오 방식을 대체합니다.'],
        ['Nguyen continues his work',
            'Khánh tiếp tục làm nghiên cứu sau tiến sĩ tại KU, với sự hỗ trợ của {0|Chương trình Brain Korea 21 (BK21)} do chính phủ tài trợ.',
            'Nguyen은 KU에서 박사후연구원으로 연구를 이어가며, 정부 지원 {0|두뇌한국21(BK21) 사업}의 지원을 받습니다.'],
        ['Nguyen is the recipient',
            'Khánh nhận {0|Giải thưởng Học thuật Xuất sắc của KU}. Giải này trao cho {1|Tân Tiến sĩ xuất sắc nhất}, người đã công bố nhiều bài báo trên các tạp chí {2|top 10%} {3|với vai trò tác giả chính} và có số trích dẫn cao trong năm năm qua tại KU. Từ 2021 đến 2026, anh công bố {4|năm bài báo tạp chí là tác giả chính}. Tính đến tháng 2/2026, anh có hơn {5} trích dẫn theo {6}, chỉ số h là 5, cao nhất trong số các tân tiến sĩ của Khoa Kỹ thuật, KU.',
            'Nguyen은 {0|KU 우수 학술상}을 수상했습니다. 이 상은 {2|상위 10%} 저널에 {3|제1저자로} 다수의 논문을 게재하고 최근 5년간 KU에서 높은 피인용 수를 기록한 {1|최우수 박사 졸업생}에게 수여됩니다. 2021년부터 2026년까지 {4|제1저자 저널 논문 5편}을 발표했습니다. 2026년 2월 기준 {6} 피인용 {5}회 이상, h-index 5로 KU 공과대학 박사 졸업생 중 가장 높았습니다.'],
        ["Nguyen's new preprint",
            'Bản preprint mới của Khánh được công bố trên SSRN: {0}.',
            'Nguyen의 새 프리프린트가 SSRN에 공개되었습니다: {0}.'],
        ['Nguyen receives the',
            'Khánh nhận {0|Giải Bài báo Hội nghị Tốt nhất} tại International Conference on Intelligent Unmanned Systems.',
            'Nguyen이 International Conference on Intelligent Unmanned Systems에서 {0|우수 학술대회 논문상}을 수상했습니다.'],
        ['As second author, Nguyen receives',
            'Với vai trò tác giả thứ hai, Khánh nhận {0|Giải Bài báo Hội nghị Tốt nhất} tại Hội nghị 2024 của Korean Society for Aeronautical and Space Sciences. Chúc mừng Giheon Ha với công trình và phần trình bày xuất sắc.',
            'Nguyen이 제2저자로 2024 한국항공우주학회 학술대회에서 {0|우수 학술대회 논문상}을 수상했습니다. 훌륭한 연구와 발표를 한 하기헌 연구원을 축하합니다.']
    ];

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const places = { 'South Korea': ['Hàn Quốc', '대한민국'] };

    const clean = (element) => element.textContent.replace(/\s+/g, ' ').trim();

    const translateDate = (text, lang) => {
        let result = text.replace(new RegExp(`(${months.join('|')}) (\\d{4})`), (match, month, year) => {
            const number = months.indexOf(month) + 1;
            return lang === 'vi' ? `Tháng ${number}/${year}` : `${year}년 ${number}월`;
        });
        Object.entries(places).forEach(([english, values]) => {
            result = result.replace(english, values[lang === 'vi' ? 0 : 1]);
        });
        return result;
    };

    const fill = (template, links) => template.replace(/\{(\d+)(?:\|([^}]*))?\}/g, (match, index, text) => {
        const link = links[Number(index)];
        if (!link) return text || '';
        const copy = link.cloneNode(true);
        if (text) copy.textContent = text;
        return copy.outerHTML;
    });

    document.addEventListener('DOMContentLoaded', () => {
        // Remember the English version of everything that can change.
        const items = [];
        document.querySelectorAll('nav a, main h2, .sidebar-column p a[href="index_news.html"]').forEach((element) => {
            const entry = labels[clean(element)];
            if (entry) items.push({ element, english: element.innerHTML, translate: (i) => entry[i] });
        });
        // Paragraph translations are written for the home page only (it is the page with the visitor map).
        const isHome = document.querySelector('.visitor-map') !== null;
        document.querySelectorAll(isHome ? 'main p' : 'main p.no-translation').forEach((element) => {
            if (element.querySelector('button')) return;
            const english = element.innerHTML;
            const text = clean(element);
            if (element.classList.contains('italic')) {
                items.push({ element, english, translate: (i, lang) => translateDate(english, lang) });
                return;
            }
            const entry = paragraphs.find(([start]) => text.startsWith(start));
            if (!entry) return;
            const links = Array.from(element.querySelectorAll('a')).map((a) => a.cloneNode(true));
            items.push({ element, english, translate: (i) => fill(entry[i + 1], links) });
        });

        // Full name: Vietnamese order and accents in VI, unchanged in KR (every page, header block and footer).
        document.querySelectorAll('main p, .bottom-info p').forEach((element) => {
            if (clean(element) !== 'Khanh Nguyen') return;
            const english = element.innerHTML;
            items.push({ element, english, translate: (i) => (i === 0 ? 'Nguyễn Khánh' : english) });
        });

        const switcher = document.createElement('div');
        switcher.className = 'lang-switch';

        const apply = (lang) => {
            items.forEach(({ element, english, translate }) => {
                element.innerHTML = lang === 'en' ? english : translate(lang === 'vi' ? 0 : 1, lang);
            });
            document.documentElement.lang = lang;
            // Only offer the languages that are not currently shown.
            switcher.querySelectorAll('button').forEach((b) => { b.hidden = b.dataset.lang === lang; });
        };

        [['en', 'ENG'], ['vi', 'VIE'], ['ko', 'KOR']].forEach(([lang, name]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.lang = lang;
            button.textContent = name;
            button.addEventListener('click', () => {
                apply(lang);
                try { localStorage.setItem(KEY, lang); } catch (error) { /* ignore */ }
            });
            switcher.appendChild(button);
        });
        (document.querySelector('.header-tools') || (() => {
            const box = document.createElement('div');
            box.className = 'header-tools';
            (document.querySelector('.custom-background .bottom-meta') || document.body).appendChild(box);
            return box;
        })()).appendChild(switcher);

        let saved = 'en';
        try { saved = localStorage.getItem(KEY) || 'en'; } catch (error) { /* ignore */ }
        apply(['vi', 'ko'].includes(saved) ? saved : 'en');
    });
})();
