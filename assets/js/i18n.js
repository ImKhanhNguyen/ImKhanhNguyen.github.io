// EN / VI / KR language switch.
// English lives in the HTML. Each entry below is matched by how the English paragraph STARTS.
// {0}, {1}... re-insert the paragraph's own links in order; {0|text} also replaces the link text.
// If you edit an English paragraph, update its translations here too. Paragraphs without an entry stay in English.
(() => {
    const KEY = 'narom-lang';

    const labels = {
        'First author': ['Tác giả 1', '제1저자'],
        'Second author': ['Tác giả 2', '제2저자'],
        'Rank (source, year)': ['Hạng (nguồn, năm)', '순위 (출처, 연도)'],
        'Publication statistics': ['Thống kê công bố', '논문 통계'],
        'Papers by publisher': ['Số bài theo nhà xuất bản', '출판사별 논문 수'],
        'Publisher': ['Nhà xuất bản', '출판사'],
        'Journal papers per year': ['Bài báo tạp chí theo năm', '연도별 학술지 논문'],
        'in Q1 journals': ['trên tạp chí Q1', 'Q1 저널 게재'],
        'as first author': ['là tác giả thứ nhất', '제1저자'],
        'Category': ['Lĩnh vực', '분야'],
        'Marine Engineering': ['Kỹ thuật Hàng hải', '해양공학'],
        'Aerospace Engineering': ['Kỹ thuật Hàng không Vũ trụ', '항공우주공학'],
        'Journal': ['Tạp chí', '학술지'],
        'Rank': ['Hạng', '순위'],
        'papers in Q1 journals': ['bài trên tạp chí Q1', 'Q1 저널 논문'],
        'papers as first author': ['bài là tác giả thứ nhất', '제1저자 논문'],
        'Published in': ['Đăng trên', '게재 저널'],
        'Research interests': ['Hướng nghiên cứu', '연구 분야'],
        'Author position': ['Vị trí tác giả', '저자 순위'],
        'Papers by journal': ['Số bài theo tạp chí', '저널별 논문 수'],
        'First author': ['Tác giả thứ nhất', '제1저자'],
        'Corresp. author': ['Tác giả liên hệ', '교신저자'],
        'Second author': ['Tác giả thứ hai', '제2저자'],
        'Citation statistics': ['Thống kê trích dẫn', '인용 통계'],
        'Video at 0.1× speed': ['Video phát ở tốc độ 0.1×', '0.1배속 영상'],
        'About': ['Giới thiệu', '소개'],
        'Awards': ['Giải thưởng', '수상'],
        'Journals': ['Tạp chí', '학술지'],
        'Conferences': ['Hội nghị', '학술대회'],
        'Ongoing project': ['Đề tài đang thực hiện', '진행 중인 과제'],
        'Research projects': ['Đề tài nghiên cứu', '연구 과제'],
        'Proposed: Sep 2027 – Aug 2032': ['Đề xuất: 9/2027 – 8/2032', '신청: 2027.9 – 2032.8'],
        'Ongoing': ['Đang thực hiện', '진행 중'],
        'Completed': ['Đã hoàn thành', '완료'],
        'Proposed': ['Đang đề xuất', '신청 예정'],
        'Ansys sponsorship for the FSAE team': ['Ansys tài trợ cho đội đua xe công thức sinh viên (Formula SAE)', '포뮬러 SAE 학생팀(Formula SAE)에 대한 Ansys 후원'],
        'BK21 postdoctoral fellowship': ['Học bổng sau tiến sĩ Brain Korea 21 (BK21)', '두뇌한국21(BK21) 박사후연구원 펠로십'],
        'Ph.D. from Konkuk University': ['Bằng Tiến sĩ tại Đại học Konkuk', '건국대학교 박사 학위'],
        'This year’s news': ['Tin trong năm', '올해의 소식'],
        'Grants': ['Đề tài tài trợ', '연구 과제'],
        'Related papers': ['Bài báo liên quan', '관련 논문'],
        'Flapping wings': ['Cánh vỗ', '플래핑익'],
        'Flight on Mars': ['Bay trên Sao Hỏa', '화성 비행'],
        'Flight dynamics': ['Động lực học bay', '비행 동역학'],
        'CFD': ['CFD', 'CFD'],
        'High-speed swimming': ['Bơi tốc độ cao', '고속 유영'],
        'Water leaping': ['Phóng khỏi mặt nước', '수면 도약'],
        'Scaling-based design': ['Thiết kế theo tỉ lệ', '스케일링 설계'],
        'Caudal fin': ['Vây đuôi', '꼬리지느러미'],
        'Flying fish': ['Cá chuồn', '날치'],
        'Gliding': ['Bay lượn', '활공'],
        'Tail-beating': ['Quẫy đuôi', '꼬리 진동'],
        'Water exit': ['Rời mặt nước', '수면 이탈'],
        'More news': ['Tin khác', '기타 소식'],
        'Q1 · Rank 10/59 · Aerospace Engineering': ['Q1 · Hạng 10/59 · Kỹ thuật Hàng không Vũ trụ', 'Q1 · 10/59위 · 항공우주공학'],
        'Q1 · Rank 2/25 · Marine Engineering': ['Q1 · Hạng 2/25 · Kỹ thuật Hàng hải', 'Q1 · 2/25위 · 해양공학'],
        'Q1 · Rank 1/26 · Marine Engineering': ['Q1 · Hạng 1/26 · Kỹ thuật Hàng hải', 'Q1 · 1/26위 · 해양공학'],
        'Q1 · Rank 6/55 · Aerospace Engineering': ['Q1 · Hạng 6/55 · Kỹ thuật Hàng không Vũ trụ', 'Q1 · 6/55위 · 항공우주공학'],
        'Q1 · Rank 2/34 · Aerospace Engineering': ['Q1 · Hạng 2/34 · Kỹ thuật Hàng không Vũ trụ', 'Q1 · 2/34위 · 항공우주공학'],
        'Q3 · Rank 40/55 · Aerospace Engineering': ['Q3 · Hạng 40/55 · Kỹ thuật Hàng không Vũ trụ', 'Q3 · 40/55위 · 항공우주공학'],
        'Citations per year': ['Trích dẫn theo năm', '연도별 피인용 수'],
        'Flight stability of two insect-inspired flapping-wing robots accepted in Aerospace Science and Technology': ['Độ ổn định bay của hai robot cánh vỗ mô phỏng côn trùng, được chấp nhận trên Aerospace Science and Technology', '곤충 모방 플래핑익 로봇 두 종의 비행 안정성, Aerospace Science and Technology 게재 승인'],
        'Aerodynamic efficiency of a flapping-wing robot accepted in Aerospace Science and Technology': ['Hiệu suất khí động của robot cánh vỗ, được chấp nhận trên Aerospace Science and Technology', '플래핑익 로봇의 공기역학적 효율, Aerospace Science and Technology 게재 승인'],
        'UAV aerodynamics in forward flight published in J. Aeronaut. Astronaut. Aviat.': ['Khí động lực học UAV khi bay tiến đăng trên J. Aeronaut. Astronaut. Aviat.', '전진 비행 중 UAV 공기역학 연구, J. Aeronaut. Astronaut. Aviat. 게재'],
        'UAV aerodynamics in forward flight published in Journal of Aeronautics, Astronautics and Aviation': ['Khí động lực học UAV khi bay tiến đăng trên Journal of Aeronautics, Astronautics and Aviation', '전진 비행 중 UAV 공기역학 연구, Journal of Aeronautics, Astronautics and Aviation 게재'],
        'A fast robotic fish that leaps out of the water, published in Ocean Engineering': ['Robot cá bơi nhanh và phóng khỏi mặt nước, đăng trên Ocean Engineering', '물 밖으로 도약하는 고속 로봇 물고기, Ocean Engineering 게재'],
        'Short bio': ['Tiểu sử ngắn', '간략 소개'],
        'Full bio': ['Tiểu sử đầy đủ', '상세 소개'],
        'See more': ['Xem thêm', '더 보기'],
        'HOME': ['TRANG CHỦ', '홈'],
        'RESEARCH': ['NGHIÊN CỨU', '연구'],
        'PUBLICATIONS': ['CÔNG BỐ', '논문'],
        'NEWS': ['TIN TỨC', '소식'],
        'Top percentiles': ['Nhóm phân vị hàng đầu', '상위 백분위'],
        'publications in journals in the top 10% of their JCR category': ['bài báo đăng ở tạp chí thuộc top 10% trong nhóm ngành JCR của tạp chí', 'JCR 분야 내 상위 10% 저널에 게재된 논문'],
        'publications in journals in the top 10% of their JCR category (highlighted below on hover)': ['bài báo đăng ở tạp chí thuộc top 10% trong nhóm ngành JCR (sáng lên bên dưới khi rê chuột)', 'JCR 분야 내 상위 10% 저널에 게재된 논문 (아래에서 마우스를 올리면 강조)'],
        'publications in journals in the top 10% of their JCR category (marked ● below)': ['bài báo đăng ở tạp chí thuộc top 10% trong nhóm ngành JCR (đánh dấu ● bên dưới)', 'JCR 분야 내 상위 10% 저널에 게재된 논문 (아래 ● 표시)'],
        'Journal list': ['Danh sách tạp chí', '저널 목록'],
        'publications in journals in the top 10% by CiteScore percentile': ['bài báo đăng ở tạp chí thuộc top 10% theo CiteScore percentile', 'CiteScore 백분위 기준 상위 10% 저널에 게재된 논문'],
        'publications in journals in the top 10% by CiteScore percentile (marked ◆ below)': ['bài báo đăng ở tạp chí thuộc top 10% theo CiteScore percentile (đánh dấu ◆ bên dưới)', 'CiteScore 백분위 기준 상위 10% 저널에 게재된 논문 (아래 ◆ 표시)'],
        'By journal': ['Theo tạp chí', '저널 기준'],
        'By citations': ['Theo số trích dẫn', '피인용 기준'],
        'publications in the top 25% most cited publications worldwide (field-weighted)': ['bài báo thuộc nhóm 25% được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành)', '전 세계 피인용 상위 25% 논문 (분야 가중)'],
        'publication in the top 10% most cited publications worldwide (field-weighted)': ['bài báo thuộc nhóm 10% được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành)', '전 세계 피인용 상위 10% 논문 (분야 가중)'],
        'Source: SciVal, out of 9 publications': ['Nguồn: SciVal, trên tổng số 9 bài', '출처: SciVal, 전체 9편 중'],
        'CV': ['Lý lịch khoa học', '이력서'],
        'CONTACT': ['LIÊN HỆ', '연락처'],
        'Contact →': ['Liên hệ →', '연락처 →'],
        'Curriculum Vitae': ['Lý lịch khoa học', '이력서'],
        'Download full CV (PDF)': ['Tải CV đầy đủ (PDF)', '전체 CV 다운로드 (PDF)'],
        'Open the CV in a new tab': ['Mở CV trong tab mới', '새 탭에서 CV 열기'],
        'Contact': ['Liên hệ', '연락처'],
        'Writing to me': ['Khi viết thư cho tôi', '메일을 보내실 때'],
        'your full name, your position and your institution or company;': ['họ tên đầy đủ, chức danh và đơn vị hoặc công ty của bạn;', '성명, 직위, 소속 기관 또는 회사;'],
        'the purpose of your message in one sentence (a question, a collaboration, a student enquiry, a request);': ['mục đích thư trong một câu (câu hỏi, đề nghị hợp tác, hỏi về tuyển sinh, yêu cầu);', '메일의 목적을 한 문장으로 (질문, 협업 제안, 학생 문의, 요청);'],
        'the specific part of this website that made you write;': ['nội dung cụ thể trên trang web này khiến bạn viết thư;', '이 웹사이트에서 연락하게 된 구체적인 내용;'],
        'what you hope to hear back, and a deadline if there is one;': ['điều bạn mong nhận được phản hồi, và thời hạn nếu có;', '원하는 답변 내용과 기한(있는 경우);'],
        'a link that lets me check who you are, such as a university page, Google Scholar or LinkedIn;': ['đường dẫn giúp tôi xác minh bạn là ai, như trang của trường, Google Scholar hoặc LinkedIn;', '본인을 확인할 수 있는 링크(대학 페이지, Google Scholar, LinkedIn 등);'],
        'if possible, write from your institutional email address.': ['nếu có thể, hãy gửi từ địa chỉ email của cơ quan bạn.', '가능하면 소속 기관 이메일 주소로 보내 주세요.'],
        'You can copy this template:': ['Bạn có thể sao chép mẫu thư này:', '다음 템플릿을 복사해 사용하세요:'],
        'Position': ['Chức danh', '직위'],
        'Address': ['Địa chỉ', '주소'],
        'Email and profiles': ['Email và hồ sơ', '이메일 및 프로필'],
        'Postdoctoral Researcher': ['Nghiên cứu viên sau tiến sĩ', '박사후 연구원'],
        'Mechanical Engineering (Aerospace)': ['Kỹ thuật Cơ khí (Hàng không Vũ trụ)', '기계공학(항공우주)'],
        'Bioinspired System Laboratory': ['Phòng thí nghiệm Hệ thống Mô phỏng Sinh học', '생체모사 시스템 연구실'],
        'Aerospace and Mobility Engineering': ['Kỹ thuật Hàng không Vũ trụ và Di chuyển', '항공우주·모빌리티공학과'],
        'Future Drone Center, Konkuk University': ['Trung tâm Drone Tương lai, Đại học Konkuk', '건국대학교 미래드론센터'],
        '>>Back to Home': ['>> Về trang chủ', '>> 홈으로'],
        'Nature-inspired Robotic Motion': ['Chuyển động Robot Lấy cảm hứng từ Tự nhiên', '자연 모사 로봇 운동'],
        'Postdoc, Bioinspired System Laboratory': ['Nghiên cứu sau tiến sĩ, Phòng thí nghiệm Hệ thống Mô phỏng Sinh học', '박사후연구원, 생체모방 시스템 연구실'],
        'Konkuk University': ['Đại học Konkuk', '건국대학교'],
        'Seoul, Republic of Korea': ['Seoul, Hàn Quốc', '대한민국 서울'],
        'Supporters and partner institutions': ['Đơn vị tài trợ và đối tác', '후원 및 협력 기관'],
        '>> See more': ['>> Xem thêm', '>> 더보기'],
        'Research': ['Nghiên cứu', '연구'],
        'Latest news': ['Tin mới nhất', '최신 소식'],
        'Visitors': ['Lượt truy cập', '방문자'],
        'All research →': ['Tất cả nghiên cứu →', '전체 연구 →'],
        'All news →': ['Tất cả tin tức →', '전체 소식 →'],
        'Papers': ['Bài báo', '논문'],
        'Paper': ['Bài báo', '논문'],
        'Award': ['Giải thưởng', '수상'],
        'journal papers': ['bài báo tạp chí', '학술지 논문'],
        'citations': ['trích dẫn', '피인용'],
        'h-index': ['h-index', 'h-index'],
        'i10-index': ['i10-index', 'i10-index'],
        'Source: Google Scholar': ['Nguồn: Google Scholar', '출처: Google Scholar'],
        'Aerial Robotics': ['Robot bay', '공중 로봇'],
        'Aquatic Robotics': ['Robot dưới nước', '수중 로봇'],
        'Multi-modal Robots': ['Robot đa phương thức', '다중 모드 로봇'],
        'Scaling-based design of fish-inspired robots accepted in Ocean Engineering': ['Thiết kế dựa trên tỷ lệ cho robot lấy cảm hứng từ cá được chấp nhận đăng trên Ocean Engineering', '스케일링 기반 물고기 모사 로봇 설계 논문이 Ocean Engineering에 게재 승인'],
        'Flapping wings at takeoff under low air density accepted in Acta Astronautica': ['Cánh vỗ khi cất cánh ở mật độ không khí thấp được chấp nhận đăng trên Acta Astronautica', '저밀도 공기에서의 날갯짓 이륙 논문이 Acta Astronautica에 게재 승인'],
        'Hovering flight stability of an insect-like flapping-wing robot on Mars accepted in Aerospace Science and Technology': ['Ổn định bay lơ lửng của robot cánh vỗ giống côn trùng trên sao Hỏa được chấp nhận đăng trên Aerospace Science and Technology', '화성에서 곤충 모사 날갯짓 로봇의 정지비행 안정성 논문이 Aerospace Science and Technology에 게재 승인'],
        'Tail-beating supported gliding flight of flying fish accepted in Ocean Engineering': ['Bay lượn có hỗ trợ bằng vẫy đuôi của cá chuồn được chấp nhận đăng trên Ocean Engineering', '꼬리 진동 보조 날치 활공 논문이 Ocean Engineering에 게재 승인'],
        'Outstanding Dissertation Award, Korean Society of Mechanical Engineers (Bioengineering Division)': ['Giải Luận án Xuất sắc, Hội Kỹ sư Cơ khí Hàn Quốc (Phân ban Kỹ thuật Sinh học)', '대한기계학회(바이오공학부문) 우수 박사학위논문상'],
        'KU Excellent Academic Award, Best PhD Graduate': ['Giải thưởng Học thuật Xuất sắc của Đại học Konkuk, Tân Tiến sĩ xuất sắc nhất', 'KU 우수 학술상, 최우수 박사 졸업생'],
        'Best Conference Paper Award, ICIUS': ['Giải Bài báo Hội nghị Tốt nhất, Hội nghị Quốc tế về Hệ thống Không người lái Thông minh (ICIUS)', '우수 학술대회 논문상, 지능형 무인시스템 국제학술대회(ICIUS)'],
        'Best Conference Paper Award, KSAS': ['Giải Bài báo Hội nghị Tốt nhất, Hội Khoa học Hàng không Vũ trụ Hàn Quốc (KSAS)', '우수 학술대회 논문상, 한국항공우주학회(KSAS)'],
        'Journal articles per year': ['Số bài báo tạp chí theo năm', '연도별 학술지 논문 수'],
        'Citations by publication year': ['Số trích dẫn theo năm xuất bản', '출판 연도별 피인용 수'],
        'Source: Google Scholar, journal articles only (9 articles, 169 citations)': ['Nguồn: Google Scholar, chỉ tính bài báo tạp chí (9 bài, 169 trích dẫn)', '출처: Google Scholar, 학술지 논문만 포함 (9편, 피인용 169회)'],
        'Journal articles and citations per year': ['Bài báo tạp chí và trích dẫn theo năm', '연도별 학술지 논문 및 피인용 수'],
        'Journal articles': ['Bài báo tạp chí', '학술지 논문'],
        'Citations': ['Trích dẫn', '피인용'],
        '120 Neungdong-ro, Gwangjin-gu': ['120 Neungdong-ro, Gwangjin-gu', '서울특별시 광진구 능동로 120'],
        'Seoul 05029, Republic of Korea': ['Seoul 05029, Hàn Quốc', '대한민국 서울 05029'],
        'Journal quartile': ['Hạng tạp chí', '저널 등급'],
        'Biography': ['Tiểu sử', '약력'],
        'Recent News': ['Tin mới', '최근 소식']
    };

    const paragraphs = [
        ['I receive many automated and AI-generated spam',
            'Tôi nhận được rất nhiều email rác, lừa đảo và phishing do tự động hoặc do AI tạo ra. Để nhận ra những thư đến từ người thật, xin vui lòng dùng tiêu đề thư sau khi viết thư cho tôi.',
            '자동 생성 또는 AI가 만든 스팸, 사기, 피싱 이메일을 많이 받습니다. 실제 사람이 보낸 메일을 구별할 수 있도록, 메일을 보내실 때 다음 제목 형식을 사용해 주세요.'],
        ['Subject line: [NaRoM]',
            'Tiêu đề thư: [NaRoM] Tên của bạn – chủ đề của bạn',
            '제목: [NaRoM] 이름 – 주제'],
        ['In the first lines, tell me who you are',
            'Ở những dòng đầu, hãy cho tôi biết bạn là ai và nêu một điều cụ thể trên trang web này khiến bạn viết thư.',
            '첫 몇 줄에 본인이 누구인지 알려 주시고, 이 웹사이트에서 연락하게 된 구체적인 내용을 한 가지 언급해 주세요.'],
        ['Messages without this subject line',
            'Thư không có tiêu đề này có thể bị lọc và có thể không được trả lời. Tôi sẽ không bao giờ yêu cầu mật khẩu, thanh toán hay giấy tờ cá nhân qua email.',
            '이 제목 형식이 없는 메일은 걸러질 수 있으며 답장을 받지 못할 수 있습니다. 저는 이메일로 비밀번호, 결제, 개인 서류를 요구하지 않습니다.'],

        ['Insect-inspired flapping-wing robots: aerodynamics and flight dynamics, from hovering on Earth to hovering on Mars.',
            'Robot cánh vỗ lấy cảm hứng từ côn trùng: khí động lực học và động lực học bay, từ bay treo trên Trái Đất đến trên sao Hỏa. Chúng tôi nghiên cứu cách KUBeetle, robot giống côn trùng, giữ thăng bằng khi bị nhiễu, và cách cánh vỗ cất cánh ở mật độ không khí thấp và trọng lực giảm.',
            '곤충 모방 날갯짓 로봇의 공기역학과 비행 동역학을 연구합니다. 지구에서의 정지비행부터 화성에서의 정지비행까지 다룹니다. 곤충형 KUBeetle이 외란을 받았을 때 균형을 유지하는 방식과, 낮은 공기 밀도와 감소된 중력에서 날갯짓 로봇이 이륙하는 방식을 연구합니다.'],
        ['Robotic fish built to swim fast and leap out of the water. KUFish-II reaches 1.79 m/s with a low cost of transport.',
            'Robot cá được thiết kế để bơi nhanh và phóng khỏi mặt nước. KUFish-II đạt 1,79 m/s với chi phí vận chuyển thấp. Robot được thiết kế theo phương pháp dựa trên tỷ lệ cho robot vẫy đuôi và bơi được 5,6 chiều dài thân mỗi giây. Chúng tôi cũng nghiên cứu độ cứng của đuôi ảnh hưởng thế nào đến lực đẩy và hiệu suất bơi.',
            '빠르게 유영하고 수면 위로 도약하는 로봇 물고기입니다. KUFish-II는 낮은 운송 비용으로 1.79 m/s에 도달합니다. 꼬리 진동 로봇을 위한 스케일링 기반 방법으로 설계되었고 초당 몸길이 5.6배를 이동합니다. 또한 꼬리의 강성이 추력과 유영 효율에 미치는 영향을 연구합니다.'],
        ['Robots modelled on flying fish that swim underwater, then glide through the air.',
            'Robot mô phỏng cá chuồn, bơi dưới nước rồi lượn trên không. Mô phỏng bay lượn có hỗ trợ bằng vẫy đuôi cho thấy góc cánh và góc thân phù hợp cùng gió ngược cho phép lượn hiệu quả mà không cần mô men chúc ngóc.',
            '날치를 모방해 물속을 유영한 뒤 공중을 활공하는 로봇입니다. 꼬리 진동 보조 활공 시뮬레이션은 적절한 날개 및 몸체 각도와 맞바람이 피칭 모멘트 없이 효율적인 활공을 가능하게 함을 보여줍니다.'],
        ['Completed the doctoral degree under',
            'Hoàn thành chương trình tiến sĩ dưới sự hướng dẫn của GS. Hoon Cheol Park.',
            '박훈철 교수의 지도로 박사 과정을 마쳤습니다.'],
        ['The Formula SAE (FSAE) student team at HCMUT',
            'Đội đua sinh viên Formula SAE (FSAE) của Trường Đại học Bách khoa TP. Hồ Chí Minh được hỗ trợ bản quyền phần mềm Ansys Fluent và Mechanical thông qua CADFEM SEA và CADFEM Vietnam.',
            '호치민시 공과대학교 Formula SAE(FSAE) 학생팀이 CADFEM SEA와 CADFEM Vietnam을 통해 Ansys Fluent 및 Mechanical 소프트웨어 라이선스를 지원받았습니다.'],
        ['Outcome: Promising preliminary results', 'Kết quả: Kết quả sơ bộ khả quan', '성과: 유망한 예비 결과 확보'],
        ['Outcome: 1 SCIE paper', 'Kết quả: 1 bài báo SCIE', '성과: SCIE 논문 1편'],
        ['Outcome: 2 SCIE papers', 'Kết quả: 2 bài báo SCIE', '성과: SCIE 논문 2편'],
        ['Principal Investigator · Sejong Science Fellowship',
            'Chủ nhiệm · Học bổng Khoa học Sejong, Quỹ Nghiên cứu Quốc gia Hàn Quốc · Đang đề xuất, chưa được cấp',
            '연구책임자 · 세종과학펠로우십, 한국연구재단 · 신청 과제(선정 전)'],
        ['Project lead · With students at Ho Chi M',
            'Chủ nhiệm · Cùng sinh viên Đại học Bách khoa TP.HCM · Dự kiến xin tài trợ năm 2027',
            '연구책임자 · 호치민시 공과대학교 학생들과 공동 수행 · 2027년 연구비 신청 예정'],
        ['Key personnel · Defense Acquisition Program A',
            'Thành viên chủ chốt · Cơ quan Quản lý Chương trình Mua sắm Quốc phòng · Chủ nhiệm: Jihoon Kim',
            '핵심 연구원 · 방위사업청 · 연구책임자: Jihoon Kim'],
        ['Key personnel · National Research Foundation ',
            'Thành viên chủ chốt · Quỹ Nghiên cứu Quốc gia Hàn Quốc · Chủ nhiệm: Hoon Cheol Park',
            '핵심 연구원 · 한국연구재단 · 연구책임자: 박훈철'],
        ['Simulation and performance analysis · Nationa',
            'Mô phỏng và phân tích hiệu năng · Quỹ Nghiên cứu Quốc gia Hàn Quốc · Chủ nhiệm: Hoon Cheol Park',
            '시뮬레이션 및 성능 해석 · 한국연구재단 · 연구책임자: 박훈철'],
        ['CFD and aerodynamic optimization · National R',
            'CFD và tối ưu khí động · Quỹ Nghiên cứu Quốc gia Hàn Quốc · Chủ nhiệm: Hoon Cheol Park',
            'CFD 및 공력 최적화 · 한국연구재단 · 연구책임자: 박훈철'],
        ['CFD and flight dynamics · DAPA and Agency for',
            'CFD và động lực học bay · DAPA và Cơ quan Phát triển Quốc phòng · Chủ nhiệm: Hoon Cheol Park',
            'CFD 및 비행 동역학 · 방위사업청·국방과학연구소 · 연구책임자: 박훈철'],
        ['Started as a BK21 postdoctoral fellow',
            'Bắt đầu làm nghiên cứu viên sau tiến sĩ Brain Korea 21 (BK21) tại Đại học Konkuk.',
            '건국대학교 두뇌한국21(BK21) 박사후연구원으로 부임했습니다.'],
        ['Received the Ph.D. degree from Konkuk',
            'Nhận bằng Tiến sĩ tại Đại học Konkuk dưới sự hướng dẫn của GS. Hoon Cheol Park.',
            '박훈철 교수의 지도로 건국대학교에서 박사 학위를 취득했습니다.'],
        ['Paper on the forward flight of a tri-copter',
            'Bài báo về bay tiến của tri-copter được đăng trên Journal of Advanced Research in Fluid Mechanics and Thermal Sciences (SJR Q3).',
            '트라이콥터의 전진 비행에 관한 논문이 Journal of Advanced Research in Fluid Mechanics and Thermal Sciences(SJR Q3)에 게재되었습니다.'],
        ['Received the B.E. degree and the Excellent',
            'Nhận bằng Kỹ sư và Giải Sinh viên Xuất sắc của Trường Đại học Bách khoa TP. Hồ Chí Minh.',
            '호치민시 공과대학교에서 공학사 학위와 우수 학생상을 받았습니다.'],
        ['Quintessential Student Award from Ho Chi Minh',
            'Giải Sinh viên Tiêu biểu của Trường Đại học Bách khoa TP. Hồ Chí Minh (cả năm 2014).',
            '호치민시 공과대학교 모범 학생상(2014년에도 수상).'],
        ['Quintessential Student Distinction from Tran Phu',
            'Danh hiệu Học sinh Tiêu biểu của Trường THPT Trần Phú, nhờ đạt nhóm 1% cao nhất cả nước trong kỳ thi tuyển sinh đại học.',
            '대학입학시험 전국 상위 1%의 성적으로 쩐푸 고등학교 모범 학생 표창을 받았습니다.'],
        ['For the doctoral dissertation on a scaling-ba',
            'Trao cho luận án tiến sĩ về phương pháp thiết kế dựa trên tỉ lệ cho robot cá bơi tốc độ cao và hiệu quả. Nguyen là người quốc tế duy nhất trong năm tiến sĩ được trao giải, cùng các đại diện từ KIST, KAIST và SNU.',
            '고속·고효율로 유영하는 물고기 모방 로봇의 스케일링 기반 설계에 관한 박사학위논문으로 수상했습니다. Nguyen은 KIST, KAIST, SNU 등 박사 수상자 5명 중 유일한 외국인이었습니다.'],
        ['Recognizes outstanding doctoral research: the',
            'Ghi nhận thành tích nghiên cứu tiến sĩ xuất sắc: luận án về robot cá bơi nhanh, hiệu quả và năm bài báo tạp chí tác giả thứ nhất (2021 đến 2026), với h-index 5, cao nhất trong các tiến sĩ tốt nghiệp của Trường Kỹ thuật.',
            '우수한 박사과정 연구 성과를 인정받았습니다. 빠르고 효율적인 물고기 모방 로봇에 관한 학위논문과 제1저자 학술지 논문 5편(2021~2026), 공과대학 박사 졸업생 중 가장 높은 h-index 5를 기록했습니다.'],
        ['Awarded for exceptional research and presenta',
            'Trao cho nghiên cứu và phần trình bày xuất sắc tại hội nghị ICIUS 2025 ở Bali, Indonesia.',
            '인도네시아 발리에서 열린 ICIUS 2025 학술대회에서 우수한 연구와 발표로 수상했습니다.'],
        ['For a study on the takeoff of an insect-inspi',
            'Trao cho nghiên cứu về khả năng cất cánh của thiết bị cánh vỗ mô phỏng côn trùng trong khí quyển mật độ thấp và trọng lực yếu, do Giheon Ha đứng đầu, Nguyen là tác giả thứ hai. Gangwon, Hàn Quốc.',
            '저밀도 대기 및 저중력 조건에서의 곤충 모방 날갯짓 장치 이륙 연구로, 하기헌이 제1저자, Nguyen이 제2저자입니다. 강원.'],
        ['For “Leaping out of water of the KUFish: Pred',
            'Trao cho bài “Leaping out of water of the KUFish: Prediction and demonstration”, do Tan-Hanh Pham đứng đầu, Nguyen là tác giả thứ hai. Tokushima, Nhật Bản.',
            '“Leaping out of water of the KUFish: Prediction and demonstration” 논문으로, Tan-Hanh Pham이 제1저자, Nguyen이 제2저자입니다. 일본 도쿠시마.'],
        ['We compare the hovering stability of two flap',
            'Chúng tôi so sánh độ ổn định bay treo của hai robot bay cánh vỗ cỡ nhỏ tạo mô-men điều khiển theo hai cách khác nhau. Thiết kế thay đổi mặt phẳng vỗ phản ứng với nhiễu động nhanh hơn, linh hoạt hơn trong không gian nhiều vật cản, dù các mode phân kỳ kém ổn định hơn.',
            '제어 모멘트를 서로 다른 방식으로 만드는 두 플래핑익 초소형 비행체의 정지비행 안정성을 비교했습니다. 스트로크면 변경 방식은 교란에 더 빠르게 반응해 장애물이 많은 공간에서 더 민첩하지만, 발산 모드는 더 불안정합니다.'],
        ['Using computational fluid dynamics, we examin',
            'Bằng tính toán động lực học lưu chất, chúng tôi khảo sát ảnh hưởng của động học cánh, gân sóng và clap-and-fling đến hiệu suất bay treo của KUBeetle. Độ xoắn và độ cong cánh cải thiện tỉ số lực nâng/lực cản khoảng 24%, còn clap-and-fling làm giảm 4%.',
            '전산유체역학으로 날개 운동, 주름 구조, 클랩 앤 플링이 정지비행하는 KUBeetle의 효율에 미치는 영향을 분석했습니다. 날개 비틀림과 캠버는 양항비를 약 24% 높였지만, 클랩 앤 플링은 4% 낮췄습니다.'],
        ['JCR 2021 · Q1 · Top 6% (2/34) in Aerospace Engineering',
            'JCR 2021 · Q1 · Top 6% (2/34) ngành Kỹ thuật Hàng không Vũ trụ',
            'JCR 2021 · Q1 · 항공우주공학 상위 6% (2/34)'],
        ['As second author, at Tokushima, Japan.',
            'Tác giả thứ hai, tại Tokushima, Nhật Bản. Chúc mừng Tan-Hanh Pham với công trình và phần trình bày xuất sắc.',
            '제2저자로 참여, 일본 도쿠시마. 우수한 연구와 발표를 보여준 Tan-Hanh Pham에게 축하를 전합니다.'],
        ['JCR 2025 · Q1 · Top 4% (1/26) in Marine Engineering',
            'JCR 2025 · Q1 · Top 4% (1/26) ngành Kỹ thuật Hàng hải',
            'JCR 2025 · Q1 · 해양공학 상위 4% (1/26)'],
        ['JCR 2025 · Q1 · Top 17% (10/59) in Aerospace Engineering',
            'JCR 2025 · Q1 · Top 17% (10/59) ngành Kỹ thuật Hàng không Vũ trụ',
            'JCR 2025 · Q1 · 항공우주공학 상위 17% (10/59)'],
        ['JCR 2024 · Q3 in Aerospace Engineering',
            'JCR 2024 · Q3 ngành Kỹ thuật Hàng không Vũ trụ',
            'JCR 2024 · 항공우주공학 Q3'],
        ['JCR 2024 · Q1 · Top 11% (6/55) in Aerospace Engineering',
            'JCR 2024 · Q1 · Top 11% (6/55) ngành Kỹ thuật Hàng không Vũ trụ',
            'JCR 2024 · Q1 · 항공우주공학 상위 11% (6/55)'],
        ['JCR 2023 · Q1 · Top 8% (2/25) in Marine Engineering',
            'JCR 2023 · Q1 · Top 8% (2/25) ngành Kỹ thuật Hàng hải',
            'JCR 2023 · Q1 · 해양공학 상위 8% (2/25)'],
        ['We present a scaling-based design approach fo',
            'Chúng tôi đề xuất phương pháp thiết kế dựa trên tỉ lệ cho robot cá tốc độ cao và dùng nó để chế tạo KUFish-II dài 0,32 m. Robot đạt 1,79 m/s (5,6 lần chiều dài thân mỗi giây) với chi phí vận chuyển thấp, phù hợp tốt với dự đoán.',
            '고속 로봇 물고기를 위한 스케일링 기반 설계법을 제시하고, 이를 적용해 길이 0.32 m의 KUFish-II를 제작했습니다. 이 로봇은 낮은 이동 비용으로 1.79 m/s(초당 몸길이의 5.6배)에 도달했으며 예측과 잘 일치했습니다.'],
        ['We study the hovering flight dynamics of the ',
            'Chúng tôi nghiên cứu động lực học bay treo trên Sao Hỏa của robot cánh vỗ mô phỏng côn trùng KUBeetle, với tần số vỗ cần khoảng 113 Hz, nhanh gấp 4,93 lần so với trên Trái Đất. Nhiễu động tăng chậm hơn nhiều so với trên Trái Đất, đủ thời gian để điều khiển phản hồi ổn định robot.',
            '곤충 모방 플래핑익 로봇 KUBeetle의 화성 정지비행 동역학을 연구했으며, 필요한 날갯짓 주파수는 지구의 4.93배인 약 113 Hz입니다. 교란은 지구보다 훨씬 느리게 커지므로 피드백 제어로 안정화할 시간이 충분합니다.'],
        ['We test experimentally whether flapping-wing ',
            'Chúng tôi kiểm chứng bằng thực nghiệm khả năng bay cánh vỗ trong không khí rất loãng và trọng lực giảm. Robot không đuôi 16,8 g bay không dây ở 50% mật độ không khí, và phiên bản 9,5 g cất cánh được dưới trọng lực Sao Hỏa mô phỏng với mật độ không khí thấp đến 8%.',
            '매우 희박한 공기와 낮은 중력에서 플래핑익 비행이 가능한지 실험으로 검증했습니다. 16.8 g 무미익 로봇은 50% 공기 밀도에서 무선 비행에 성공했고, 9.5 g 파생 모델은 모사 화성 중력에서 공기 밀도 8%까지 이륙했습니다.'],
        ['OpenFOAM simulations examine the fixed wing o',
            'Mô phỏng OpenFOAM khảo sát cánh cố định của một UAV lai ba rotor bay bằng ở 15 m/s. Cả phương tiện 3D đạt hệ số lực nâng cực đại khoảng 1,4, thấp hơn mức 1,5 của biên dạng cánh 2D.',
            'OpenFOAM 시뮬레이션으로 15 m/s로 순항하는 하이브리드 트라이콥터 UAV의 고정익을 분석했습니다. 3차원 전체 기체의 최대 양력계수는 약 1.4로, 2차원 익형의 1.5보다 낮았습니다.'],
        ['We add foldable wings to the KUFish design to',
            'Chúng tôi lắp thêm cánh gập cho thiết kế KUFish để nghiên cứu khả năng lượn sau khi rời mặt nước như cá chuồn. Mô phỏng cho thấy khi đuôi vẫn đập dưới nước, góc cánh và góc thân phù hợp cùng gió ngược cho phép lượn hiệu quả mà không sinh mô-men chúc ngóc.',
            '날치처럼 수면 이탈 후 활공하는 것을 연구하기 위해 KUFish 설계에 접이식 날개를 추가했습니다. 시뮬레이션 결과, 꼬리를 물속에서 흔들면서 적절한 날개각·동체각과 맞바람이 있으면 피칭 모멘트 없이 효율적인 활공이 가능했습니다.'],
        ['We develop KUFish, a tail-beating robotic fis',
            'Chúng tôi phát triển KUFish, robot cá quẫy đuôi có thể bơi nhanh và phóng khỏi mặt nước, là bước đầu tiên hướng tới mô phỏng cá chuồn. Trong thí nghiệm, robot bơi 0,68 m rồi rời mặt nước với vận tốc 1,35 m/s (6,1 lần chiều dài thân mỗi giây).',
            '날치 모방을 위한 첫 단계로, 빠르게 헤엄치고 물 밖으로 도약하는 꼬리 구동 로봇 물고기 KUFish를 개발했습니다. 실험에서 0.68 m를 헤엄친 뒤 1.35 m/s(초당 몸길이의 6.1배)로 수면을 벗어났습니다.'],
        ['A numerical analysis of the aerodynamic characteristics',
            'Phân tích số đặc tính khí động lực học của một phương tiện bay không người lái, Nguyen là tác giả thứ hai.',
            '무인 비행체의 공기역학 특성에 대한 수치 해석 연구로, Nguyen이 제2저자로 참여했습니다.'],
        ['The robotic fish swims fast underwater',
            'Robot cá bơi nhanh dưới nước và phóng lên khỏi mặt nước với số Froude cao.',
            '이 로봇 물고기는 수중에서 빠르게 헤엄치며 높은 프루드 수로 수면 위로 도약합니다.'],
        ['Khanh Nguyen is a BK21',
            'Khánh Nguyễn là nghiên cứu viên sau tiến sĩ BK21 tại Đại học Konkuk, nghiên cứu robot phỏng sinh học bay, bơi và đa phương thức. Anh nhận bằng Tiến sĩ tại Đại học Konkuk năm 2026 và bằng Kỹ sư ngành Kỹ thuật Cơ khí (Hàng không Vũ trụ) tại Trường Đại học Bách khoa TP. Hồ Chí Minh năm 2018. Các giải thưởng của anh gồm Giải Luận án Xuất sắc của Hội Kỹ sư Cơ khí Hàn Quốc (2026).',
            'Khanh Nguyen은 건국대학교 BK21 박사후연구원으로, 생체모방 비행·수중·다중 이동 로봇을 연구하고 있습니다. 2026년 건국대학교에서 박사 학위를, 2018년 호치민시 공과대학교에서 기계공학(항공우주) 공학사 학위를 취득했습니다. 주요 수상 경력으로는 대한기계학회 우수 박사학위논문상(2026)이 있습니다.'],
        ['Bioinspired System Laboratory',
            '<i class="pv-ic pv-ic-uni"></i>Phòng thí nghiệm Hệ thống Mô phỏng Sinh học<br>Kỹ thuật Hàng không và Di chuyển<br>Trung tâm Drone Tương lai, Đại học Konkuk<br><i class="pv-ic pv-ic-pin"></i>120 Neungdong-ro, Gwangjin-gu<br>Seoul 05029, Hàn Quốc<br>{0}',
            '<i class="pv-ic pv-ic-uni"></i>생체모방 시스템 연구실<br>항공·모빌리티공학<br>미래드론센터, 건국대학교<br><i class="pv-ic pv-ic-pin"></i>서울특별시 광진구 능동로 120<br>05029, 대한민국<br>{0}'],
        ['Aerodynamics and flight dynamics of insect-inspired',
            'Khí động lực học và động lực học bay của robot cánh vỗ lấy cảm hứng từ côn trùng, bao gồm bay lơ lửng trên sao Hỏa. Chúng tôi so sánh độ ổn định của hai robot cánh vỗ và nghiên cứu ảnh hưởng của các gợn sóng trên cánh và cơ chế clap-and-fling lên hiệu suất khí động học.',
            '곤충 모사 날갯짓 로봇의 공기역학과 비행 동역학을 연구하며, 화성에서의 정지비행도 포함합니다. 두 날갯짓 로봇의 안정성을 비교하고, 날개 주름과 클랩 앤 플링이 공기역학적 효율에 미치는 영향을 연구했습니다.'],
        ['Scaling-based design of fast-swimming',
            'Thiết kế dựa trên tỷ lệ cho robot cá bơi nhanh có thể phóng lên khỏi mặt nước. KUFish-II bơi với tốc độ 1,79 m/s (5,6 chiều dài thân mỗi giây) với chi phí vận chuyển thấp, còn KUFish đời trước phóng khỏi mặt nước với tốc độ 1,35 m/s. Chúng tôi cũng ước tính lực cản thân của robot cá bơi uốn sóng từ động học đo được, và đang chế tạo robot lớn hơn nhắm tới 2,5 m/s, nghiên cứu ảnh hưởng của cơ cấu bốn khâu bản lề lên tần số vẫy đuôi, cùng sự hình thành xoáy và lực do vây đuôi tạo ra. Cùng với sinh viên, chúng tôi còn nghiên cứu thủy động lực học của cánh vỗ trong nước và mô hình hóa, điều khiển robot cá.',
            '물 밖으로 도약할 수 있는 고속 유영 로봇 물고기의 스케일링 기반 설계입니다. KUFish-II는 낮은 운송 비용으로 1.79 m/s(초당 몸길이 5.6배)로 유영하며, 이전 모델 KUFish는 1.35 m/s로 수면 위로 도약합니다. 또한 측정된 운동학으로 물결치듯 유영하는 로봇 물고기의 몸체 항력을 추정했고, 현재 2.5 m/s를 목표로 하는 더 큰 로봇을 제작하며 4절 링크가 꼬리 진동 주파수에 미치는 영향과 꼬리지느러미의 와류 생성 및 힘 발생을 연구하고 있습니다. 학생들과 함께 플래핑 포일의 수력학과 수중 로봇 물고기의 모델링 및 제어도 탐구합니다.'],
        ['Flying-fish-inspired robots',
            'Robot lấy cảm hứng từ cá chuồn, vừa bơi dưới nước vừa lượn trên không. Chúng tôi phân tích tính khả thi của việc lượn sau khi thoát khỏi nước, tận dụng gió ngược và lực từ chuyển động vẫy đuôi.',
            '수중에서 헤엄치고 공중에서 활공하는 날치 모사 로봇입니다. 맞바람과 꼬리 진동으로 발생하는 힘을 이용해 수면 이탈 후 활공의 가능성을 분석했습니다.'],
        ["Nguyen's first experimental study",
            'Nghiên cứu thực nghiệm đầu tiên của Khánh về chuyển động dưới nước nhanh và hiệu quả. Tạp chí xếp hạng 1 ở cả JCR Marine và JCR Ocean Engineering.',
            '빠르고 효율적인 수중 이동에 관한 Nguyen의 첫 실험 연구입니다. 이 저널은 JCR 해양 및 해양공학 분야 모두 1위입니다.'],
        ['Congratulations to Giheon Ha. Nguyen contributed',
            'Chúc mừng Giheon Ha. Khánh tham gia công trình này với vai trò tác giả thứ hai.',
            '하기헌 연구원을 축하합니다. Nguyen은 제2저자로 참여했습니다.'],
        ['Published in a top 10% journal',
            'Công bố trên tạp chí thuộc top 10% JCR Aerospace Engineering.',
            'JCR 항공우주공학 상위 10% 저널에 게재되었습니다.'],
        ['On the dual locomotion of a flying fish robot.',
            'Về khả năng di chuyển kép của robot cá chuồn. Tạp chí xếp hạng 2 ở cả JCR Marine và JCR Ocean Engineering.',
            '날치 로봇의 이중 운동에 관한 연구입니다. 이 저널은 JCR 해양 및 해양공학 분야 모두 2위입니다.'],
        ['Nguyen was the only international recipient',
            'Khánh là người nước ngoài duy nhất trong năm tiến sĩ được trao giải, gồm cả các cơ sở KIST, KAIST và SNU.',
            'KIST, KAIST, SNU 출신 등 박사 수상자 5명 중 Nguyen은 유일한 외국인 수상자였습니다.'],
        ['Five first-authored journal papers',
            'Năm bài báo tạp chí là tác giả chính trong 2021–2026 và chỉ số h là 5, cao nhất trong các tân tiến sĩ của Khoa Kỹ thuật.',
            '2021년부터 2026년까지 제1저자 학술지 논문 5편, h-index 5로 공과대학 박사 졸업생 중 가장 높았습니다.'],
        ['Awarded at Bali, Indonesia.',
            'Trao tại Bali, Indonesia.',
            '인도네시아 발리에서 수상했습니다.'],
        ['As second author, at Gangwon',
            'Với vai trò tác giả thứ hai, tại Gangwon, Hàn Quốc. Chúc mừng Giheon Ha với công trình và phần trình bày xuất sắc.',
            '제2저자로 대한민국 강원에서 수상했습니다. 훌륭한 연구와 발표를 한 하기헌 연구원을 축하합니다.'],        ['Postdoctoral Researcher',
            'Nghiên cứu viên sau tiến sĩ<br>{0|Kỹ thuật Cơ khí (Hàng không Vũ trụ)}',
            '박사후연구원<br>{0|기계공학(항공우주)}'],
        ['Research interests',
            '{0|Hướng nghiên cứu}',
            '{0|연구 분야}'],
        ['My expertise spans numerical',
            'Chuyên môn của tôi gồm <strong>mô phỏng số</strong>, <strong>khí động lực học</strong> và <strong>động lực học bay</strong> của phương tiện bay cánh cố định, cánh vỗ và cánh quay, cũng như <strong>thiết kế</strong>, <strong>chế tạo</strong>, <strong>thử nghiệm thực nghiệm</strong> và <strong>thủy động lực học</strong> của robot cá dưới nước. Tôi cũng thực hiện <strong>tối ưu hình dạng cánh</strong> và <strong>tối ưu động học</strong> cho cánh vỗ và cánh dao động (foil). Hiện tôi tập trung kết hợp <strong>AI</strong> và <strong>học máy</strong> với các phương pháp này cho <strong>thiết kế</strong>, <strong>phân tích ổn định</strong> và <strong>điều khiển</strong> robot phỏng sinh học. Về lâu dài, nghiên cứu của tôi hướng đến khả năng di chuyển hiệu quả của các hệ robot phỏng sinh học, đặc biệt là robot đa phương thức di chuyển. Gần đây tôi nghiên cứu <strong>bay treo trên Sao Hỏa</strong>, <strong>robot cá tốc độ cao</strong> và <strong>thủy động lực học của cánh dao động (foil)</strong>.',
            '전문 분야는 고정익·플래핑익·회전익 비행체의 <strong>수치 시뮬레이션</strong>, <strong>공기역학</strong> 및 <strong>비행 동역학</strong>과, 수중 로봇 물고기의 <strong>설계</strong>, <strong>제작</strong>, <strong>실험</strong> 및 <strong>수력학</strong>입니다. 또한 플래핑 날개와 진동 포일의 <strong>날개 형상</strong> 및 <strong>운동학 최적화</strong>를 연구합니다. 현재는 <strong>AI</strong>와 <strong>머신러닝</strong>을 이러한 방법과 결합하여 생체모방 로봇의 <strong>설계</strong>, <strong>안정성 해석</strong> 및 <strong>제어</strong>에 집중하고 있습니다. 장기적으로는 생체모방 로봇 시스템, 특히 다중 이동 방식 로봇의 효율적인 이동을 목표로 합니다. 최근에는 <strong>화성 정지비행</strong>, <strong>고속 로봇 물고기</strong>, <strong>진동 포일의 수력학</strong>을 연구하고 있습니다.'],
        ['Curriculum Vitae |',
            '{0|Lý lịch khoa học} | {1} | {2} | {3}.',
            '{0|이력서} | {1} | {2} | {3}.'],
        ['Dr. Nguyen earned',
            'TS. Nguyễn Khánh nhận bằng kỹ sư ngành Kỹ thuật Cơ khí (Hàng không Vũ trụ) tại {0|Trường Đại học Bách khoa TP. Hồ Chí Minh (HCMUT)}, Việt Nam, năm 2018, thuộc chương trình chọn lọc Việt–Pháp 5 năm ngành Cơ khí và Hàng không, {1|Chương trình Đào tạo Kỹ sư Chất lượng cao tại Việt Nam (PFIEV)}, phối hợp với {2|Trường Đại học Quốc gia Cơ khí Hàng không (ISAE-ENSMA)} tại Poitiers, Pháp. Chương trình được {3|Ủy ban Bằng Kỹ sư Pháp (CTI)} kiểm định và được công nhận nhãn {4|Kỹ sư được Kiểm định Châu Âu (EUR-ACE)} bậc Master. Anh xếp hạng 2 trên 15 sinh viên chuyên ngành Hàng không (học tại Việt Nam) và đủ điều kiện sang làm đồ án tốt nghiệp tại ISAE-ENSMA. Anh nhận bằng Tiến sĩ tại {5|Đại học Konkuk} dưới sự hướng dẫn của GS. {6} năm 2026.',
            'Nguyen 박사는 2018년 베트남 {0|호치민시 공과대학교(HCMUT)}에서 기계공학(항공우주) 공학사 학위를 취득했습니다. 재학 중 프랑스 푸아티에의 {2|국립고등기계항공공학교(ISAE-ENSMA)}와 공동 운영하는 5년제 베트남–프랑스 기계항공공학 선발 과정인 {1|베트남 우수 엔지니어 양성 프로그램(PFIEV)}을 이수했습니다. 이 과정은 {3|프랑스 공학인증위원회(CTI)}의 인증을 받았으며 {4|유럽 인증 엔지니어(EUR-ACE)} 석사 라벨을 인정받았습니다. 항공 전공(베트남 과정) 15명 중 2위를 차지하여 국립고등기계항공공학교(ISAE-ENSMA) 졸업논문 파견 자격을 얻었습니다. 2026년 {5|건국대학교}에서 {6|박훈철} 교수의 지도로 박사 학위를 취득했습니다.'],
        ['He has been a',
            'Từ năm 2026, anh là {0|nghiên cứu viên sau tiến sĩ BK21} tại Đại học Konkuk. Anh đã nhận nhiều giải thưởng, gồm {1|Giải Luận án Xuất sắc} của Hội Kỹ sư Cơ khí Hàn Quốc (2026), {2|Giải thưởng Học thuật Xuất sắc} (Tân Tiến sĩ xuất sắc nhất) của Khoa Kỹ thuật, Đại học Konkuk (2026), {3|Giải Bài báo Hội nghị Tốt nhất} tại Hội nghị Quốc tế về Hệ thống Không người lái Thông minh (ICIUS) (2025, 2022) và của Hội Khoa học Hàng không Vũ trụ Hàn Quốc (KSAS) (2024), {4|danh hiệu Sinh viên Xuất sắc} của Trường Đại học Bách khoa TP. Hồ Chí Minh (2018) và {5|danh hiệu Sinh viên Tiêu biểu} của trường này (2017, 2014). Anh thuộc top 1% toàn quốc (khoảng 500.000 thí sinh) trong kỳ thi tuyển sinh đại học năm 2013 và nhận {6|danh hiệu Học sinh Tiêu biểu} của Trường THPT Trần Phú (TP. Hồ Chí Minh), dành cho học sinh đỗ đại học xuất sắc nhất trường (top 0,2% trong khoảng 1.000 học sinh).',
            '2026년부터 건국대학교 {0|BK21 박사후연구원}으로 재직 중입니다. 주요 수상 경력으로는 대한기계학회 {1|우수 박사학위논문상}(2026), 건국대학교 공과대학 {2|우수 학술상}(최우수 박사 졸업생, 2026), 지능형 무인시스템 국제학술대회(ICIUS)(2025, 2022) 및 한국항공우주학회(KSAS)(2024)의 {3|우수 학술대회 논문상}, HCMUT {4|우수 학생상}(2018)과 {5|모범 학생상}(2017, 2014)이 있습니다. 2013년 베트남 대학입학시험에서 전국 상위 1%(수험생 약 50만 명)를 기록하여, 호치민시 쩐푸 고등학교에서 가장 우수한 대학 합격생에게 수여하는 {6|모범 학생 표창}을 받았습니다(약 1,000명 중 상위 0.2%).'],
        ['Beyond research,',
            'Ngoài nghiên cứu, Khánh hướng dẫn các nhóm sinh viên tại Trường Đại học Bách khoa TP. Hồ Chí Minh về di chuyển phỏng sinh học. Anh giúp sinh viên khám phá nguyên lý chuyển động trong tự nhiên qua mô phỏng và áp dụng vào các phương tiện không người lái, đồng thời hoan nghênh hợp tác trong các lĩnh vực liên quan. Anh cũng quan tâm đến việc thiết kế và mô phỏng tính toán xe đua cho Formula SAE (FSAE), cuộc thi chế tạo xe đua kiểu công thức dành cho sinh viên.',
            '연구 외에도 Nguyen은 HCMUT에서 생체모방 이동을 주제로 하는 학생 그룹을 이끌고 있습니다. 학생들이 시뮬레이션을 통해 자연의 운동 원리를 탐구하고 이를 무인 이동체에 적용하도록 돕고 있으며, 관련 분야의 협력을 환영합니다. 또한 대학생이 직접 포뮬러 경주차를 만들어 겨루는 대회인 Formula SAE(FSAE)의 차량 설계와 전산 해석에도 관심이 있습니다.'],
        ["Nguyen's first experimental",
            'Nghiên cứu thực nghiệm đầu tiên của Khánh về phát triển robot di chuyển dưới nước nhanh và hiệu quả, {0}, đã được chấp nhận đăng trên Ocean Engineering, tạp chí xếp hạng 1 ở cả hai lĩnh vực JCR Marine và JCR Ocean Engineering.',
            '빠르고 효율적인 수중 로봇 이동 개발에 관한 Nguyen의 첫 실험 연구 {0}가 JCR 해양 및 해양공학 분야 1위 저널인 Ocean Engineering에 게재 승인되었습니다.'],
        ['Congratulations to Giheon Ha on the acceptance',
            'Chúc mừng Giheon Ha có bài báo {0} được chấp nhận đăng trên {1}. Khánh tham gia công trình này với vai trò tác giả thứ hai.',
            '하기헌 연구원의 논문 {0}가 {1}에 게재 승인된 것을 축하합니다. Nguyen은 제2저자로 참여했습니다.'],
        ['Nguyen received the',
            'Khánh nhận {0|Giải Luận án Xuất sắc} của Hội Kỹ sư Cơ khí Hàn Quốc (Phân ban Kỹ thuật Sinh học). Anh là {1|người nước ngoài duy nhất} trong năm tiến sĩ được trao giải đến từ các cơ sở hàng đầu như Viện Khoa học và Công nghệ Hàn Quốc (KIST), Viện Khoa học và Công nghệ Tiên tiến Hàn Quốc (KAIST) và Đại học Quốc gia Seoul (SNU).',
            'Nguyen은 대한기계학회(바이오공학부문) {0|우수 박사학위논문상}을 수상했습니다. 한국과학기술연구원(KIST), 한국과학기술원(KAIST), 서울대학교(SNU) 등 주요 기관 출신 박사 수상자 5명 중 {1|유일한 외국인 수상자}였습니다.'],
        ['His award-winning dissertation,',
            'Luận án đoạt giải, {0}, đề xuất một khung thiết kế có thể mở rộng quy mô cho robot cá. Khung này kết hợp tốc độ bơi, tần số và mô-men động cơ cùng hiệu suất năng lượng để thay thế cách làm thử-sai truyền thống.',
            '수상 논문 {0}는 로봇 물고기를 위한 확장 가능한 설계 체계를 제시합니다. 유영 속도, 모터 주파수와 토크, 에너지 효율을 통합하여 기존의 시행착오 방식을 대체합니다.'],
        ['Nguyen continues his work',
            'Khánh tiếp tục làm nghiên cứu sau tiến sĩ tại Đại học Konkuk, với sự hỗ trợ của {0|Chương trình Brain Korea 21 (BK21)} do chính phủ tài trợ.',
            'Nguyen은 KU에서 박사후연구원으로 연구를 이어가며, 정부 지원 {0|두뇌한국21(BK21) 사업}의 지원을 받습니다.'],
        ['Nguyen is the recipient',
            'Khánh nhận {0|Giải thưởng Học thuật Xuất sắc của Đại học Konkuk}. Giải này trao cho {1|Tân Tiến sĩ xuất sắc nhất}, người đã công bố nhiều bài báo trên các tạp chí {2|top 10%} {3|với vai trò tác giả chính} và có số trích dẫn cao trong năm năm qua tại Đại học Konkuk. Từ 2021 đến 2026, anh công bố {4|năm bài báo tạp chí là tác giả chính}. Tính đến tháng 2/2026, anh có hơn {5} trích dẫn theo {6}, chỉ số h là 5, cao nhất trong số các tân tiến sĩ của Khoa Kỹ thuật, Đại học Konkuk.',
            'Nguyen은 {0|KU 우수 학술상}을 수상했습니다. 이 상은 {2|상위 10%} 저널에 {3|제1저자로} 다수의 논문을 게재하고 최근 5년간 KU에서 높은 피인용 수를 기록한 {1|최우수 박사 졸업생}에게 수여됩니다. 2021년부터 2026년까지 {4|제1저자 저널 논문 5편}을 발표했습니다. 2026년 2월 기준 {6} 피인용 {5}회 이상, h-index 5로 KU 공과대학 박사 졸업생 중 가장 높았습니다.'],
        ["Nguyen's new preprint",
            'Bản preprint mới của Khánh được công bố trên SSRN: {0}.',
            'Nguyen의 새 프리프린트가 SSRN에 공개되었습니다: {0}.'],
        ['Nguyen receives the',
            'Khánh nhận {0|Giải Bài báo Hội nghị Tốt nhất} tại Hội nghị Quốc tế về Hệ thống Không người lái Thông minh (ICIUS).',
            'Nguyen이 지능형 무인시스템 국제학술대회(ICIUS)에서 {0|우수 학술대회 논문상}을 수상했습니다.'],
        ['As second author, Nguyen receives',
            'Với vai trò tác giả thứ hai, Khánh nhận {0|Giải Bài báo Hội nghị Tốt nhất} tại Hội nghị 2024 của Hội Khoa học Hàng không Vũ trụ Hàn Quốc (KSAS). Chúc mừng Giheon Ha với công trình và phần trình bày xuất sắc.',
            'Nguyen이 제2저자로 2024 한국항공우주학회(KSAS) 학술대회에서 {0|우수 학술대회 논문상}을 수상했습니다. 훌륭한 연구와 발표를 한 하기헌 연구원을 축하합니다.']
    ];

    // News page (index_news.html): one entry per item, matched by the start of the English text.
    const newsParagraphs = [
        ['A scaling-based design method builds KUFish-II, which swims at 1.79 m/s with a low cost of transport.',
            'Phương pháp thiết kế theo tỉ lệ được dùng để chế tạo KUFish-II, robot bơi 1,79 m/s với chi phí vận chuyển thấp.',
            '스케일링 설계 방법으로 제작한 KUFish-II는 낮은 운송 비용으로 1.79 m/s로 유영합니다.'],
        ['Takeoff tests show that flapping wings can lift off in very thin air and under simulated Martian gravity.',
            'Thử nghiệm cất cánh cho thấy cánh vỗ vẫn nâng được robot trong không khí rất loãng và trọng lực mô phỏng sao Hỏa.',
            '이륙 실험을 통해 매우 희박한 공기와 모사 화성 중력에서도 날갯짓 비행이 가능함을 보였습니다.'],
        ['On Mars, disturbances grow much more slowly than on Earth, leaving time for feedback control.',
            'Trên sao Hỏa, nhiễu động tăng chậm hơn nhiều so với Trái Đất, đủ thời gian cho điều khiển phản hồi.',
            '화성에서는 교란이 지구보다 훨씬 느리게 커져 피드백 제어에 충분한 시간이 있습니다.'],
        ['OpenFOAM simulations of a hybrid tri-copter wing: the 3D vehicle reaches a maximum lift coefficient of about 1.4.',
            'Mô phỏng OpenFOAM cho cánh của tri-copter lai: cả mô hình 3D đạt hệ số nâng cực đại khoảng 1,4.',
            '하이브리드 트라이콥터 날개를 OpenFOAM으로 해석한 결과, 3차원 기체의 최대 양력계수는 약 1.4입니다.'],
        ['Submerged tail-beating and a head wind allow a flying-fish-like robot to glide after leaving the water.',
            'Vẫy đuôi dưới nước kết hợp gió ngược giúp robot kiểu cá chuồn lượn được sau khi rời mặt nước.',
            '수중 꼬리 진동과 맞바람을 이용하면 날치형 로봇이 수면 이탈 후 활공할 수 있습니다.'],
        ['KUFish leaps out of the water at 1.35 m/s, a first step toward mimicking flying fish.',
            'KUFish phóng khỏi mặt nước với tốc độ 1,35 m/s, bước đầu tiên để mô phỏng cá chuồn.',
            'KUFish는 1.35 m/s로 수면 위로 도약하며, 날치를 모사하기 위한 첫 단계입니다.'],
        ['The stroke-plane-change design reacts faster to disturbances but has more unstable divergence modes.',
            'Thiết kế đổi mặt phẳng vỗ phản ứng nhanh hơn với nhiễu, nhưng các mode phân kỳ kém ổn định hơn.',
            '스트로크 평면 변경 방식은 교란에 더 빠르게 반응하지만 발산 모드는 더 불안정합니다.'],
        ['Wing twist and camber raise the lift-to-drag ratio by about 24%, while clap-and-fling lowers it by 4%.',
            'Độ xoắn và độ cong cánh tăng tỉ số lực nâng trên lực cản khoảng 24%, còn clap-and-fling làm giảm 4%.',
            '날개 비틀림과 캠버는 양항비를 약 24% 높이고, 클랩 앤 플링은 4% 낮춥니다.'],
        ['The only international recipient among five doctoral awardees.',
            'Người nước ngoài duy nhất trong năm tiến sĩ được trao giải.',
            '박사 수상자 5명 가운데 유일한 외국인입니다.'],
        ['For the dissertation and five first-authored journal papers.',
            'Ghi nhận luận án và năm bài báo tạp chí đứng tên đầu.',
            '학위 논문과 제1저자 저널 논문 5편의 성과를 인정받았습니다.'],
        ['Presented at ICIUS 2025 in Bali, Indonesia.',
            'Trình bày tại ICIUS 2025 ở Bali, Indonesia.',
            '인도네시아 발리에서 열린 ICIUS 2025에서 발표했습니다.'],
        ['Takeoff of a flapping-wing device in thin air and low gravity, led by Giheon Ha.',
            'Nghiên cứu cất cánh của thiết bị cánh vỗ trong không khí loãng, trọng lực thấp, do Giheon Ha chủ trì.',
            '희박 대기와 저중력에서의 날갯짓 장치 이륙 연구로, 하기헌이 주도했습니다.'],
        ['On the water leaping of the KUFish, led by Tan-Hanh Pham.',
            'Về khả năng phóng khỏi mặt nước của KUFish, do Tan-Hanh Pham chủ trì.',
            'KUFish의 수면 도약 연구로, Tan-Hanh Pham이 주도했습니다.'],
        ['The Formula Society of Automotive Engineers',
            'Đội đua sinh viên Formula SAE (FSAE, Formula Society of Automotive Engineers – xe công thức của Hiệp hội Kỹ sư Ô tô Hoa Kỳ) thuộc Trường Đại học Bách khoa TP. Hồ Chí Minh trân trọng cảm ơn Ansys, Inc., CADFEM SEA (Đối tác Elite của Ansys tại Đông Nam Á) và đại diện tại Việt Nam là CADFEM Vietnam đã hỗ trợ và cung cấp 5 bản quyền Ansys Academic Teaching CFD (Fluent) và 5 bản quyền Academic Teaching Mechanical trong chương trình dành cho các cuộc thi sinh viên Formula SAE do SAE International tổ chức. Bản quyền có hiệu lực từ tháng 7/2026 đến tháng 7/2027.',
            '호치민시 공과대학교 Formula SAE(FSAE, Formula Society of Automotive Engineers, 미국자동차공학회 학생 포뮬러) 학생팀은 SAE International이 주관하는 Formula SAE 학생 대회 프로그램을 통해 Ansys Academic Teaching CFD(Fluent) 라이선스 5개와 Academic Teaching Mechanical 라이선스 5개를 지원하고 제공해 주신 Ansys, Inc., 동남아시아 Ansys Elite Channel Partner인 CADFEM SEA, 그리고 베트남 대리점인 CADFEM Vietnam에 감사드립니다. 라이선스는 2026년 7월부터 2027년 7월까지 유효합니다.'],
        ["Nguyen's paper,",
            'Bài báo của Khánh, {0}, đã được chấp nhận đăng trên {1}. (Top 10% JCR Aerospace Engineering)',
            'Nguyen의 논문 {0}가 {1}에 게재 승인되었습니다. (JCR 항공우주공학 상위 10%)'],
        ["Nguyen's paper on the dual locomotion",
            'Bài báo của Khánh về khả năng di chuyển kép của robot cá chuồn đã được chấp nhận đăng trên {1}: {0}. (Xếp hạng 2 ở cả JCR Marine Engineering và JCR Ocean Engineering).',
            '날치 로봇의 이중 운동에 관한 Nguyen의 논문 {0}가 {1}에 게재 승인되었습니다. (JCR 해양공학 및 JCR 해양공학(Ocean) 2위).'],
        ['Congratulations to Tan-Hanh Pham',
            'Chúc mừng Tan-Hanh Pham có bản thảo {0} được chấp nhận đăng trên {1}. (Xếp hạng 2 ở cả JCR Marine Engineering và JCR Ocean Engineering). Khánh tham gia công trình này với vai trò tác giả thứ hai.',
            'Tan-Hanh Pham 연구원의 논문 {0}가 {1}에 게재 승인된 것을 축하합니다. (JCR 해양공학 및 JCR 해양공학(Ocean) 2위). Nguyen은 제2저자로 참여했습니다.'],
        ['As second author, Nguyen receives the Best Conference Paper Award at the International Conference',
            'Với vai trò tác giả thứ hai, Khánh nhận {0|Giải Bài báo Hội nghị Tốt nhất} tại Hội nghị Quốc tế về Hệ thống Không người lái Thông minh (ICIUS). Chúc mừng Tan Hanh Pham với công trình và phần trình bày xuất sắc.',
            'Nguyen이 제2저자로 지능형 무인시스템 국제학술대회(ICIUS)에서 {0|우수 학술대회 논문상}을 수상했습니다. 훌륭한 연구와 발표를 한 Tan Hanh Pham 연구원을 축하합니다.'],
        ["Nguyen's second paper",
            'Bài báo thứ hai của Khánh đã được chấp nhận đăng trên {0}: {1}, tạp chí xếp hạng 2 trong JCR Aerospace Engineering.',
            'Nguyen의 두 번째 논문 {1}가 {0}에 게재 승인되었습니다. 이 저널은 JCR 항공우주공학 2위입니다.'],
        ['Effects of wing kinematics',
            '{0}, bài báo đầu tiên của Khánh tại KU, đã được chấp nhận đăng trên {1}, tạp chí xếp hạng 2 trong JCR Aerospace Engineering.',
            '{0}, KU에서의 Nguyen의 첫 논문이 {1}에 게재 승인되었습니다. 이 저널은 JCR 항공우주공학 2위입니다.']
    ];
    // Text pieces on the Research pages (matched by the start of each text node, whitespace ignored).
    const texts = [
        ['Our research fields:', 'Các lĩnh vực nghiên cứu của chúng tôi:', '우리의 연구 분야:'],
        ['Aerial Robotics', 'Robot bay', '공중 로봇'],
        ['Aquatic Robotics', 'Robot dưới nước', '수중 로봇'],
        ['Multi-modal Robots', 'Robot đa phương thức', '다중 모드 로봇'],
        ['Abstract:', 'Tóm tắt:', '초록:'],
        ['View at publisher', 'Xem tại nhà xuất bản', '출판사에서 보기'],
        [': Inspired by the flight capabilities of birds and insects',
            ': Lấy cảm hứng từ khả năng bay của chim và côn trùng, chúng tôi nghiên cứu khí động lực học và động lực học bay để phát triển các robot bay tiên tiến có khả năng bay linh hoạt và hiệu quả. (Xem các công bố)',
            ': 새와 곤충의 비행 능력에서 영감을 받아 공기역학과 비행 동역학을 연구하고, 민첩하고 효율적인 비행이 가능한 첨단 공중 로봇을 개발합니다. (논문 보기)'],
        [': Inspired by the fast-swimming capabilities',
            ': Lấy cảm hứng từ khả năng bơi nhanh của các loài thủy sinh như cá ngừ, chúng tôi phát triển các mô hình robot cá có thể bơi tốc độ cao và phóng lên khỏi mặt nước, đồng thời duy trì chi phí thấp. (Xem các công bố)',
            ': 참치와 같은 수생 동물의 빠른 유영 능력에서 영감을 받아, 저비용을 유지하면서 고속 유영과 수면 위로 도약이 가능한 로봇 물고기 모델을 개발했습니다. (논문 보기)'],
        [': Inspired by the dual aerial and aquatic locomotion',
            ': Lấy cảm hứng từ khả năng di chuyển kép trên không và dưới nước của cá chuồn, chúng tôi đề xuất thiết kế robot lấy cảm hứng sinh học kết hợp lực đẩy tuần hoàn bằng vây đuôi dưới nước với cánh có thể bung ra để lượn trên không mà không có mô-men chúi. (Xem các công bố)',
            ': 날치의 공중과 수중 이중 운동에서 영감을 받아, 수중에서는 꼬리지느러미의 주기적 추진을, 공중에서는 피칭 모멘트 없는 활공을 위한 전개형 날개를 결합한 생체모방 로봇 설계를 제안합니다. (논문 보기)'],
        ['Flapping-wing flight offers a simpler control',
            'Bay bằng cánh vỗ cho phép chiến lược điều khiển đơn giản hơn và cơ cấu điều khiển gọn hơn so với hệ thống cánh quay và cánh cố định, lại có khả năng thích nghi lấy cảm hứng sinh học, nên là một lựa chọn đầy hứa hẹn cho việc thám hiểm trên không ở sao Hỏa. Ở đây, chúng tôi khảo sát bằng thực nghiệm tính khả thi của bay bằng cánh vỗ ở mật độ không khí rất thấp và trọng lực giảm. Một robot cánh vỗ không đuôi lấy cảm hứng từ côn trùng nặng 16,8 g đã bay có điều khiển, không dây, ở mật độ không khí 50% dưới trọng lực Trái Đất; một mô hình phái sinh nặng 9,5 g, không có hệ thống điều khiển và pin, có thể cất cánh dưới trọng lực sao Hỏa mô phỏng với mật độ không khí thấp đến 8%. Một phương trình tỷ lệ đơn giản dự đoán khá tốt tần số vỗ cánh cần thiết khi cất cánh ở các mật độ không khí khác nhau. Dù động học cánh có thay đổi nhẹ khi cất cánh ở mật độ không khí 10% với trọng lực sao Hỏa, mô hình phái sinh vẫn tạo đủ lực nâng để cất cánh, chủ yếu vì hệ số lực nâng trung bình theo chu kỳ lúc cất cánh không giảm trên các điều kiện mật độ không khí và trọng lực. Những kết quả này cung cấp hiểu biết cho việc thiết kế các robot bay lấy cảm hứng sinh học trong tương lai để thám hiểm hành tinh.',
            '날갯짓 비행은 회전익 및 고정익 시스템에 비해 더 단순한 제어 전략과 더 소형의 제어 기구를 제공하고 생체모방적 적응성도 갖추고 있어, 화성 공중 탐사의 유망한 대안입니다. 본 연구에서는 매우 낮은 공기 밀도와 감소된 중력에서 날갯짓 비행의 가능성을 실험적으로 조사했습니다. 무게 16.8 g의 꼬리 없는 곤충 모사 날갯짓 로봇은 지구 중력에서 공기 밀도 50%로 무선 제어 비행에 성공했고, 제어 시스템과 배터리를 제거한 9.5 g 파생 모델은 모사된 화성 중력과 최저 8%의 공기 밀도에서 이륙할 수 있었습니다. 간단한 스케일링 식은 다양한 공기 밀도에서 필요한 이륙 날갯짓 주파수를 합리적으로 예측했습니다. 화성 중력과 공기 밀도 10%에서 이륙 시 날개 운동학에 약간의 변화가 있었음에도 파생 모델은 이륙에 충분한 양력을 발생시켰으며, 이는 이륙 시 주기 평균 양력 계수가 공기 밀도와 중력 조건에 따라 감소하지 않았기 때문입니다. 이러한 결과는 행성 탐사를 위한 향후 생체모방 비행 로봇 설계에 시사점을 제공합니다.'],
        ['In efforts to search for life-form',
            'Trong nỗ lực tìm kiếm sự sống trên các hành tinh khác ngoài Trái Đất, nhiều dự án đã được triển khai để đo và phân tích điều kiện bề mặt và khí quyển của sao Hỏa. Để mở rộng việc thám hiểm sao Hỏa, các nhà khoa học đã thử bay trong môi trường không khí cực loãng của hành tinh này. Lấy cảm hứng từ chuyến bay có điều khiển thành công của trực thăng NASA trên sao Hỏa, trong nghiên cứu này chúng tôi khảo sát động lực học bay lơ lửng sáu bậc tự do của một robot cánh vỗ giống côn trùng, gọi là KUBeetle. Để KUBeetle bay lơ lửng trên sao Hỏa, dựa trên tỷ lệ mật độ không khí và trọng lực giữa Trái Đất và sao Hỏa, chúng tôi thấy tần số vỗ cánh cần khoảng 113,48 Hz, nhanh gấp 4,93 lần so với trên Trái Đất, còn lực nâng cần thiết trên sao Hỏa khoảng 38% so với Trái Đất. Phân tích động lực học chất lưu tính toán (CFD) cho thấy lực nâng do cánh vỗ tạo ra ở tần số trên sao Hỏa gần với giá trị dự đoán theo tỷ lệ. Một loạt mô phỏng được dùng để tính các đạo hàm ổn định nhằm hoàn thiện hệ phương trình chuyển động. Phân tích trị riêng và vectơ riêng xác định một mode tắt dần nhanh, một mode tắt dần chậm và một mode dao động phân kỳ trong chuyển động dọc và ngang trên sao Hỏa, giống như trên Trái Đất. Đáp ứng động của robot dưới ba nhiễu loạn ban đầu về vận tốc tịnh tiến cho thấy, do phần thực của nghiệm phức trong các mode dao động phân kỳ của chuyển động dọc và ngang trên sao Hỏa nhỏ hơn 94%, nhiễu loạn bay phát triển chậm hơn nhiều so với trên Trái Đất. Do đó KUBeetle có thể bay lơ lửng trên sao Hỏa vì có đủ thời gian để dùng điều khiển phản hồi ổn định hệ thống. Công trình này có thể hỗ trợ các nghiên cứu điều khiển bay của robot cánh vỗ trong điều kiện khí quyển sao Hỏa và mở rộng cho các ứng dụng phi trái đất khác trong khí quyển của các hành tinh và/hoặc vệ tinh của chúng.',
            '지구 밖 행성에서 생명체를 찾기 위해 화성의 표면과 대기 조건을 측정·분석하는 많은 프로젝트가 진행되어 왔습니다. 화성 탐사를 확장하기 위해 과학자들은 화성의 극히 희박한 대기에서의 비행을 시도해 왔습니다. NASA 화성 헬리콥터의 성공적인 제어 비행에서 영감을 받아, 본 연구에서는 KUBeetle이라 불리는 곤충 모사 날갯짓 로봇의 6자유도 정지비행 동역학을 조사합니다. 지구와 화성의 공기 밀도 및 중력 스케일링 비율을 이용해 KUBeetle을 화성에서 정지비행시키려면 날갯짓 주파수가 약 113.48 Hz로 지구보다 4.93배 빨라야 하고, 필요한 양력은 지구의 약 38%임을 확인했습니다. 전산유체역학(CFD) 해석 결과, 화성에서의 주파수로 날갯짓할 때 발생하는 양력은 스케일링 비율로 예측한 값에 가깝습니다. 일련의 시뮬레이션으로 안정성 미계수를 계산해 운동 방정식을 완성했습니다. 고유값 및 고유벡터 분석으로 화성의 종방향·횡방향 운동에서 지구와 동일한 빠른 감쇠 모드 1개, 느린 감쇠 모드 1개, 발산 진동 모드 1개를 확인했습니다. 병진 속도에 대한 세 가지 초기 외란에서의 동적 응답은, 화성에서 종·횡방향 발산 진동 모드의 복소근 실수부가 94% 작기 때문에 비행 외란의 성장이 지구보다 훨씬 느림을 보여줍니다. 따라서 KUBeetle은 피드백 제어로 시스템을 안정화할 시간이 충분하므로 화성에서 정지비행이 가능합니다. 이 연구는 화성 대기 조건에서의 날갯짓 로봇 비행 제어 연구를 지원하고, 다른 행성 및 위성 대기에서의 비지구 응용으로 확장하는 데 활용될 수 있습니다.'],
        ['In this paper, we compare the characteristics',
            'Trong bài báo này, chúng tôi so sánh đặc tính ổn định khi bay lơ lửng của hai phương tiện bay siêu nhỏ cánh vỗ (FW-MAV) lấy cảm hứng từ côn trùng, với các chiến lược khác nhau để tạo mô-men điều khiển cho điều khiển tư thế dọc và ngang. Hai robot được đặt tên theo cơ cấu điều khiển: Thay đổi mặt phẳng vỗ (SPC) và Thay đổi mép sau (TEC). Lực và mô-men do cánh vỗ tạo ra được tính bằng phương pháp động lực học chất lưu tính toán (CFD). Đặc tính bay dọc và ngang được xác định gồm một mode tắt dần nhanh, một mode tắt dần chậm và một mode dao động phân kỳ. Kết quả cho thấy các mode tắt dần nhanh và chậm trong chuyển động dọc và ngang của SPC ổn định nhanh hơn của TEC, trong khi cả hai mode phân kỳ dọc và ngang của SPC kém ổn định hơn của TEC. Ngoài ra, ảnh hưởng của các đạo hàm dọc và ngang lên các cực của hệ thống SPC cũng được khảo sát. Nguồn mất ổn định chính trong chuyển động dọc là đạo hàm chúi theo vận tốc ngang, M_u, còn trong chuyển động ngang là đạo hàm lăn theo vận tốc ngang bên, L_v. Nhìn chung, đáp ứng theo thời gian của SPC khi thân bị lực ngoài làm nhiễu nhanh hơn của TEC. Vì vậy, cơ cấu SPC có thể giúp FW-MAV linh hoạt hơn khi hoạt động trong không gian hỗn độn nhiều chướng ngại vật.',
            '본 논문에서는 종방향 및 횡방향 자세 제어를 위한 제어 모멘트 생성 전략이 서로 다른 두 곤충 모사 날갯짓 초소형 비행체(FW-MAV)의 정지비행 안정성 특성을 비교합니다. 두 로봇은 제어 기구에 따라 스트로크 평면 변경(SPC)과 뒷전 변경(TEC)으로 명명되었습니다. 날갯짓으로 발생하는 힘과 모멘트는 전산유체역학(CFD)으로 계산했습니다. 종·횡방향 비행 특성은 빠른 감쇠 모드 1개, 느린 감쇠 모드 1개, 발산 진동 모드 1개로 확인되었습니다. 결과는 SPC의 종·횡방향 빠른/느린 감쇠 모드가 TEC보다 빠르게 안정화되는 반면, SPC의 종·횡방향 발산 모드는 TEC보다 더 불안정함을 보여줍니다. 또한 종·횡방향 미계수가 SPC 시스템 극점에 미치는 영향을 조사했습니다. 종방향 운동의 주된 불안정 요인은 수평 속도에 대한 피칭 미계수 M_u였고, 횡방향 운동에서는 수평 측방 속도에 대한 롤링 미계수 L_v였습니다. 전반적으로 외력으로 몸체가 교란될 때 SPC의 시간 응답은 TEC보다 비교적 빨랐습니다. 따라서 SPC 기구는 장애물이 많은 복잡한 공간에서 FW-MAV가 운용될 때 더 높은 민첩성을 제공할 수 있습니다.'],
        ['A flapping-wing micro air vehicle (FW-MAV) operating',
            'Một phương tiện bay siêu nhỏ cánh vỗ (FW-MAV) hoạt động với cấu hình và động học cánh tối ưu khí động học có thể tiết kiệm năng lượng và kéo dài thời gian bay. Trong nghiên cứu này, chúng tôi dùng phương pháp động lực học chất lưu tính toán để khảo sát ảnh hưởng của động học cánh, cấu trúc gợn sóng và cơ chế clap-and-fling lên hiệu suất khí động học của FW-MAV hai cánh bay lơ lửng (KUBeetle). Từ động học cánh tham chiếu đo được, chúng tôi tạo ra nhiều động học cánh khác nhau, xét đến ảnh hưởng của độ xoắn theo sải và độ cong theo dây cung tạo ra tỷ số lực nâng trên lực cản (L/D) cao. Trong các trường hợp khảo sát, động học cánh cải tiến phiên bản 3, gồm cả độ cong và độ xoắn với góc tấn trung bình khoảng 37°, được chọn vì cải thiện L/D khoảng 24% trong khi giữ lực nâng tương đương động học tham chiếu. Kết quả cũng cho thấy độ cong cải thiện cả lực nâng và L/D, lần lượt khoảng (16,7 và 10,6)%. Sau đó chúng tôi dùng động học cánh phiên bản 3 để khảo sát các cấu trúc gợn sóng ở mép trước. Dựa trên lực nâng và L/D, chúng tôi đề xuất cánh có các gợn sóng phân bố dọc sải cánh, tăng nhẹ L/D thêm 2%. Ngoài ra, để xem clap-and-fling đóng góp thế nào vào hiệu suất khí động học, chúng tôi khảo sát ảnh hưởng của nó lên lực nâng và lực cản. Clap-and-fling tăng lực nâng 5% nhưng tăng lực cản 9%, làm L/D giảm 4% cho cả động học đo được và động học cải tiến. Do đó clap-and-fling tăng cường lực nâng là kém hiệu quả đối với FW-MAV. Cuối cùng, nghiên cứu khẳng định cánh có gợn sóng phân bố dùng động học cánh phiên bản 3 và không có clap-and-fling ở các điểm đảo hành trình là lựa chọn tốt cho hiệu suất khí động học cao của robot KUBeetle, với L/D cải thiện 31%.',
            '공기역학적으로 최적인 날개 형상과 운동학으로 작동하는 날갯짓 초소형 비행체(FW-MAV)는 에너지를 절약하여 비행 시간을 늘릴 수 있습니다. 본 연구에서는 전산유체역학 기법을 사용하여 날개 운동학, 주름 구조, 그리고 클랩 앤 플링(clap-and-fling)이 정지비행하는 쌍날개 FW-MAV(KUBeetle)의 공기역학적 효율에 미치는 영향을 조사했습니다. 측정된 기준 날개 운동학으로부터, 높은 양항비(L/D)를 만드는 스팬 방향 비틀림과 시위 방향 캠버의 효과를 고려하여 여러 날개 운동학을 생성했습니다. 조사한 경우 중 캠버와 비틀림을 모두 포함하고 평균 받음각이 약 37°인 개선 운동학 3이 기준 운동학과 비슷한 양력을 유지하면서 L/D가 약 24% 향상되어 선정되었습니다. 또한 캠버가 양력과 L/D를 모두 향상시키며, 향상 폭은 각각 약 (16.7 및 10.6)%임을 확인했습니다. 이어서 운동학 3으로 다양한 앞전 주름 구조의 영향을 조사했고, 양력과 L/D 결과를 바탕으로 날개 길이 방향으로 주름을 분산 배치한 날개를 제안했으며 L/D가 2% 소폭 증가했습니다. 클랩 앤 플링이 공기역학적 효율에 기여하는 방식을 확인하기 위해 양력과 항력 발생에 미치는 영향도 조사했습니다. 클랩 앤 플링은 양력을 5% 높였지만 항력을 9% 증가시켜, 측정 및 개선 운동학 모두에서 L/D가 4% 감소했습니다. 따라서 양력을 증대시키는 클랩 앤 플링은 FW-MAV에 비효율적입니다. 결론적으로, 운동학 3에 분산 주름 날개를 적용하고 스트로크 반전 시 클랩 앤 플링을 쓰지 않는 구성이 KUBeetle 로봇의 높은 공기역학적 효율에 바람직하며 L/D가 31% 향상됩니다.'],
        ['The synchronous integration of multiple parameters',
            'Việc tích hợp đồng bộ nhiều tham số khi phát triển robot cá tốc độ cao vẫn là một thách thức. Do đó, hầu hết robot giống cá hiện nay được tạo ra bằng phương pháp thử-sai. Bài báo này trình bày phương pháp thiết kế toàn diện dựa trên tỷ lệ để phát triển robot dài 0,32 m, KUFish-II, có thể đạt tốc độ mục tiêu 1,75 m/s hay 5,5 chiều dài thân mỗi giây (BL/s). Tốc độ này được dự đoán dựa trên ba tham số vật lý: số Froude, số Strouhal và tần số rút gọn. Để thiết kế robot đạt tốc độ đó, định luật tỷ lệ đề xuất xác định biên độ hành trình, diện tích vây, tần số vẫy đuôi và mô-men cần thiết để tạo lực đẩy yêu cầu và hiệu suất bơi cao. Các thí nghiệm sau đó cho thấy lực đẩy, tần số và tốc độ bơi đo được phù hợp tốt với dự đoán. Bơi với tốc độ tối đa 1,79 m/s (5,6 BL/s), với số Strouhal thấp và biên độ đỉnh-đỉnh của đuôi hẹp, KUFish-II có thể xem là một trong số ít robot bơi nhanh đạt được chuyển động hiệu quả với chi phí vận chuyển thấp. Những kết quả này khẳng định độ tin cậy của phương pháp đề xuất và nêu bật tiềm năng ứng dụng để thiết kế robot cá bơi nhanh, hiệu quả, cỡ lớn.',
            '고속 로봇 물고기를 개발할 때 여러 매개변수를 동시에 통합하는 일은 여전히 어려운 과제입니다. 그 결과 대부분의 기존 물고기형 로봇은 시행착오 방식으로 만들어져 왔습니다. 본 논문은 목표 속도 1.75 m/s, 즉 초당 몸길이 5.5배(BL/s)를 달성할 수 있는 길이 0.32 m의 로봇 KUFish-II를 개발하기 위한 종합적인 스케일링 기반 설계 접근법을 제시합니다. 이 속도는 프루드 수, 스트로할 수, 무차원 주파수의 세 가지 물리 매개변수를 바탕으로 예측되었습니다. 해당 속도를 낼 수 있는 로봇을 설계하기 위해, 제안한 스케일링 법칙은 필요한 추력 발생과 높은 유영 효율에 필요한 스트로크 진폭, 지느러미 면적, 꼬리 진동 주파수, 토크를 규정했습니다. 이후 실험에서 측정된 추력, 주파수, 유영 속도는 예측과 잘 일치했습니다. 낮은 스트로할 수와 좁은 꼬리 피크-투-피크 진폭으로 최대 1.79 m/s(5.6 BL/s)로 유영한 KUFish-II는 낮은 운송 비용으로 효율적인 운동을 달성한 몇 안 되는 고속 유영 로봇이라 할 수 있습니다. 이 결과는 제안한 접근법의 신뢰성을 확인하며, 효율적이고 대형인 고속 로봇 물고기 설계에 활용될 가능성을 보여줍니다.'],
        ['Natural underwater species outperform',
            'Các loài thủy sinh tự nhiên vượt trội các phương tiện dưới nước nhân tạo ở nhiều khía cạnh. Trong nghiên cứu này, như nỗ lực đầu tiên hướng tới mô phỏng cá chuồn, một robot cá có thể bơi nhanh và phóng lên khỏi mặt nước đã được phát triển, tên là KUFish. Lực đẩy của KUFish được tạo ra bởi cơ cấu vẫy đuôi dẫn động bằng động cơ DC kết hợp bánh răng giảm tốc, cơ cấu bốn khâu bản lề và cơ cấu ròng rọc-dây. Ổn định động thụ động được thực hiện nhờ phân bố khối lượng đối xứng, lực nổi dương và trọng tâm thấp. Một loạt thí nghiệm bơi cho thấy KUFish có thể bơi 0,68 m và phóng khỏi mặt nước với tốc độ 1,35 m/s (6,1 BL/s) tại thời điểm 0,68 s sau khi thả. Ngoài thực nghiệm, một mô hình động lực học hai chiều đã được xây dựng để dự đoán hành vi bơi của robot, và mô hình này nắm bắt khá tốt hiệu suất bơi đo được trước khi phóng khỏi nước. Khả năng phóng khỏi nước của KUFish được hỗ trợ tốt bởi số Froude tính được là (1,08 hoặc 0,92) tương ứng theo chiều dài thân khí động hoặc chiều dài robot. Kết quả của nghiên cứu này có thể hữu ích cho việc phát triển robot bơi giống cá chuồn trong tương lai.',
            '자연의 수중 생물은 여러 면에서 인공 수중 이동체를 능가합니다. 본 연구에서는 궁극적으로 날치를 모사하기 위한 첫걸음으로, 빠르게 유영하고 수면 위로 도약할 수 있는 로봇 물고기 KUFish를 개발했습니다. KUFish의 추력은 DC 모터, 감속기어, 4절 링크, 풀리-스트링 기구와 결합된 꼬리 진동 기구로 만들어집니다. 수동 동적 안정성은 대칭 질량 분포, 양의 부력, 낮은 무게중심으로 구현했습니다. 일련의 유영 실험에서 KUFish는 0.68 m를 유영하고 방출 후 0.68 s 시점에 1.35 m/s(6.1 BL/s)의 속도로 수면 위로 도약할 수 있음을 보였습니다. 실험과 더불어 로봇의 유영 거동을 예측하는 2차원 동역학 모델을 개발했으며, 이 모델은 도약 전 측정된 유영 성능을 합리적으로 재현했습니다. KUFish의 수면 도약 능력은 유선형 몸체 길이 또는 로봇 길이 기준으로 각각 계산된 프루드 수 (1.08 또는 0.92)로 잘 뒷받침됩니다. 본 연구 결과는 향후 날치형 유영 로봇 개발에 유용할 수 있습니다.'],
        ['Mimicking the unpowered gliding capabilities',
            'Việc mô phỏng khả năng lượn không động cơ của cá chuồn là một thách thức do nhiều hạn chế kỹ thuật khi tạo ra robot lưỡng dụng vừa bơi dưới nước vừa bay trên không. Trong nghiên cứu này, chúng tôi đề xuất thiết kế KUFish cải tiến được trang bị một cặp cánh gập để lượn trên không. Dù tốc độ phóng khỏi nước hiện tại của KUFish thấp hơn cá chuồn, robot vẫn có thể cất cánh bằng cách tận dụng gió ngược và lực sinh ra từ chuyển động vẫy đuôi để bù trọng lượng và thắng lực cản. Loạt mô phỏng động lực học chất lưu tính toán của chúng tôi cho thấy với cánh mở và đuôi vẫy chìm hoàn toàn, khi góc cánh và góc thân được giữ trong các khoảng nhất định dưới tốc độ gió ngược (9,5 và 6,5) m/s, robot cá sau khi phóng khỏi nước có thể lượn hiệu quả mà không sinh mô-men chúi. Công trình này cũng có thể dùng để giải thích cách cá chuồn lượn nhờ chuyển động vẫy đuôi và để phát triển mô hình thực của robot lưỡng dụng mô phỏng cá chuồn trong tương lai.',
            '날치의 무동력 활공 능력을 모사하는 것은 수중에서 헤엄치고 공중에서 비행할 수 있는 이중 모드 로봇을 만드는 데 따르는 여러 기술적 한계 때문에 어렵습니다. 본 연구에서는 공중 활공을 위한 접이식 날개 한 쌍을 장착한 개량형 KUFish 설계를 제안합니다. 현재 KUFish의 수면 도약 속도는 날치보다 낮지만, 맞바람과 꼬리 진동 운동으로 발생하는 힘을 이용해 무게를 상쇄하고 항력을 극복하면 이륙할 수 있습니다. 일련의 전산유체역학 시뮬레이션 결과, 날개를 펼치고 꼬리를 완전히 물에 잠기게 진동시킨 상태에서 날개각과 몸체각을 특정 범위로 유지하면 (9.5 및 6.5) m/s의 맞바람 속도에서 수면 도약 후 로봇 물고기가 피칭 모멘트 없이 효율적으로 활공할 수 있음을 확인했습니다. 이 연구는 날치가 꼬리 진동으로 활공하는 방식을 설명하고, 향후 날치를 모사하는 이중 모드 로봇의 실제 모델을 개발하는 데에도 활용될 수 있습니다.']
    ];
    // Headings that the Publications page builds with JavaScript.
    const pubHeadings = {
        'Journal Publications': ['Công bố trên tạp chí', '학술지 논문'],
        'Conference Publications': ['Công bố hội nghị', '학회 논문'],
        'In Review': ['Đang thẩm định', '심사 중']
    };
    // Journal and conference names (VIE and KOR). "journals" apply everywhere; "conferences" only in the Publications list
    // (the other texts already spell the conference names out by hand).
    const journals = [
        ['Journal of Advanced Research in Fluid Mechanics and Thermal Sciences', 'Tạp chí Nghiên cứu Tiên tiến về Cơ học Chất lưu và Khoa học Nhiệt', '유체역학 및 열과학 첨단연구 저널', 'J. Adv. Res. Fluid Mech.'],
        ['Journal of Aeronautics, Astronautics and Aviation', 'Tạp chí Hàng không, Vũ trụ và Vận tải Hàng không', '항공·우주·항공운송 저널', 'J. Aeronaut. Astronaut. Aviat.'],
        ['Aerospace Science and Technology', 'Khoa học và Công nghệ Hàng không Vũ trụ', '항공우주 과학기술', 'Aerosp. Sci. Technol.'],
        ['Acta Astronautica', 'Tạp chí Du hành Vũ trụ', '우주항공학 저널', 'Acta Astronautica'],
        ['Ocean Engineering', 'Kỹ thuật Đại dương', '해양공학', 'Ocean Eng.']
    ];
    const conferences = [
        ['Proceedings of the Korean Society of Mechanical Engineers Annual Meeting', 'Kỷ yếu Hội nghị thường niên Hội Kỹ sư Cơ khí Hàn Quốc', '대한기계학회 연차학술대회 논문집'],
        ['Proceedings of KSAS', 'Kỷ yếu Hội Khoa học Hàng không Vũ trụ Hàn Quốc (KSAS)', '한국항공우주학회(KSAS) 학술대회 논문집'],
        ['ICIUS', 'Hội nghị Quốc tế về Hệ thống Không người lái Thông minh (ICIUS)', '지능형 무인시스템 국제학술대회(ICIUS)']
    ];
    const renameVenues = (text, lang, list) => {
        if (lang === 'en') return text;
        let result = text.replace(/JCR Ocean Engineering/g, 'JCR Ocean\u0001Engineering');
        // Proper names: the translation first, then the original name or abbreviation in brackets.
        const tokens = [];
        list.forEach(([english, vi, ko, abbr], i) => {
            const local = lang === 'vi' ? vi : ko;
            const token = `\u0002${i}\u0003`;
            tokens.push([token, abbr ? `${local} (${abbr})` : local]);
            result = result.split(english).join(token);
            if (abbr && abbr !== english) result = result.split(abbr).join(token);
            if (abbr && english !== 'Ocean Engineering') {
                result = result.replace(new RegExp(local.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?! \\()', 'g'), token);
            }
        });
        tokens.forEach(([token, label]) => { result = result.split(token).join(label); });
        return result.replace(/\u0001/g, ' ');
    };
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const places = { 'South Korea': ['Hàn Quốc', '대한민국'], 'Tokushima, Japan': ['Tokushima, Nhật Bản', '일본 도쿠시마'] };
    // Whole text pieces (exact match after trimming) that sit outside the paragraphs and labels above.
    const exact = {
        'By journal': ['Theo tạp chí', '저널 기준'],
        'By citations': ['Theo số trích dẫn', '피인용 기준'],
        'publications in journals in the top 10% of their JCR category': ['bài báo đăng ở tạp chí thuộc top 10% trong nhóm ngành JCR của tạp chí', 'JCR 분야 내 상위 10% 저널에 게재된 논문'],
        'publications in journals in the top 10% of their JCR category (highlighted below on hover)': ['bài báo đăng ở tạp chí thuộc top 10% trong nhóm ngành JCR (sáng lên bên dưới khi rê chuột)', 'JCR 분야 내 상위 10% 저널에 게재된 논문 (아래에서 마우스를 올리면 강조)'],
        'publication in the top 10% most cited publications worldwide (field-weighted)': ['bài báo thuộc nhóm 10% được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành)', '전 세계 피인용 상위 10% 논문 (분야 가중)'],
        'publication in the top 10% most cited publications worldwide (field-weighted; marked': ['bài báo thuộc nhóm 10% được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành; đánh dấu', '전 세계 피인용 상위 10% 논문 (분야 가중; 표시:'],
        'below)': ['bên dưới)', '아래)'],
        'publications in the top 25% most cited publications worldwide (field-weighted)': ['bài báo thuộc nhóm 25% được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành)', '전 세계 피인용 상위 25% 논문 (분야 가중)'],
        'Award': ['Giải thưởng', '수상'],
        'KU Excellent Academic Award, Best PhD Graduate': ['Giải Học thuật Xuất sắc của KU, Nghiên cứu sinh Tiến sĩ Xuất sắc nhất', 'KU 우수 학술상, 최우수 박사 졸업생'],
        'Best Conference Paper Award, ICIUS': ['Giải Bài báo Hội nghị Tốt nhất, ICIUS', '최우수 학회 논문상, ICIUS'],
        'Best Conference Paper Award, KSAS': ['Giải Bài báo Hội nghị Tốt nhất, KSAS', '최우수 학회 논문상, KSAS'],
        'Outstanding Dissertation Award, Korean Society of Mechanical Engineers (Bioengineering Division)': ['Giải Luận án Xuất sắc, Hội Kỹ sư Cơ khí Hàn Quốc (Phân ban Kỹ thuật Sinh học)', '우수 학위논문상, 대한기계학회 (바이오공학부문)'],
        'Ansys sponsorship for the FSAE team': ['Ansys tài trợ cho đội đua xe công thức sinh viên (Formula SAE)', '포뮬러 SAE 학생팀(Formula SAE)에 대한 Ansys 후원'],
        'BK21 postdoctoral fellowship': ['Học bổng sau tiến sĩ Brain Korea 21 (BK21)', '두뇌한국21(BK21) 박사후연구원 펠로십'],
        'Ph.D. from Konkuk University': ['Bằng Tiến sĩ tại Đại học Konkuk', '건국대학교 박사 학위'],
        'Aerosp. Sci. Technol.': ['Khoa học và Công nghệ Hàng không Vũ trụ (Aerosp. Sci. Technol.)', '항공우주 과학기술 (Aerosp. Sci. Technol.)'],
        'J. Aeronaut. Astronaut. Aviat.': ['Tạp chí Hàng không, Vũ trụ và Vận tải Hàng không (J. Aeronaut. Astronaut. Aviat.)', '항공·우주·항공운송 저널 (J. Aeronaut. Astronaut. Aviat.)'],
        'Fluid Flow & Transfer': ['Dòng chảy và Truyền', '유체 유동 및 전달'],
        'J. Adv. Res. Fluid Mech.': ['Tạp chí Nghiên cứu Tiên tiến về Cơ học Chất lưu (J. Adv. Res. Fluid Mech.)', '유체역학 첨단연구 저널 (J. Adv. Res. Fluid Mech.)'],
        'Aerial': ['Trên không', '공중'],
        'Aquatic': ['Dưới nước', '수중'],
        'Multi-modal': ['Đa phương thức', '다중 모드'],
        'Download full CV (PDF)': ['Tải CV đầy đủ (PDF)', '전체 CV 다운로드 (PDF)'],
        'Open the CV in a new tab': ['Mở CV trong tab mới', '새 탭에서 CV 열기'],
        'Mechanical Engineering (Aerospace)': ['Kỹ thuật Cơ khí (Hàng không Vũ trụ)', '기계공학 (항공우주)'],
        'Postdoctoral Researcher': ['Nghiên cứu viên sau tiến sĩ', '박사후연구원'],
        'Bioinspired System Laboratory': ['Phòng thí nghiệm Hệ thống Mô phỏng Sinh học', '생체모방 시스템 연구실'],
        'Aerospace and Mobility Engineering': ['Kỹ thuật Hàng không Vũ trụ và Di chuyển', '항공우주·모빌리티공학'],
        'Future Drone Center, Konkuk University': ['Trung tâm Drone Tương lai, Đại học Konkuk', '건국대학교 미래드론센터'],
        'Seoul 05029, Republic of Korea': ['Seoul 05029, Hàn Quốc', '대한민국 서울 05029'],
        '120 Neungdong-ro, Gwangjin-gu': ['120 Neungdong-ro, quận Gwangjin', '광진구 능동로 120'],
        'Unsteady fluid dynamics of oscillating foils': ['Động lực học chất lưu không ổn định của các cánh dao động', '진동 포일의 비정상 유체역학'],
        'Development of a biomimetic underwater robot platform': ['Phát triển nền tảng robot dưới nước mô phỏng sinh học', '생체모방 수중 로봇 플랫폼 개발'],
        'Flapping-Wing Aerodynamics, Stability and Control in Low-Air Density, Low-Gravity Environments': ['Khí động học, ổn định và điều khiển cánh vỗ trong môi trường mật độ không khí thấp, trọng lực thấp', '저밀도·저중력 환경에서의 날갯짓 공기역학, 안정성 및 제어'],
        'Mars Atmospheric Flying Robot Laboratory': ['Phòng thí nghiệm Robot bay trong khí quyển sao Hỏa', '화성 대기 비행 로봇 연구실'],
        'Development of key technologies for a flying-fish-inspired robot': ['Phát triển các công nghệ cốt lõi cho robot lấy cảm hứng từ cá chuồn', '날치 모사 로봇 핵심 기술 개발'],
        'Vortex Physics-driven Flight Innovation': ['Đổi mới bay dựa trên vật lý xoáy', '와류 물리 기반 비행 혁신'],
        'Basic study for flapping-wing micro air vehicles': ['Nghiên cứu cơ bản về phương tiện bay siêu nhỏ cánh vỗ', '날갯짓 초소형 비행체 기초 연구']
    };
    // "Mar 2023 – Feb 2028" / "Jan 2026 – present" on the Research page.
    const rangeMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dateRangeEntry = (text) => {
        const m = text.match(/^([A-Z][a-z]{2}) (\d{4}) [–-] (?:([A-Z][a-z]{2}) (\d{4})|present)$/);
        if (!m || rangeMonths.indexOf(m[1]) < 0 || (m[3] && rangeMonths.indexOf(m[3]) < 0)) return null;
        const a = rangeMonths.indexOf(m[1]) + 1;
        const b = m[3] ? rangeMonths.indexOf(m[3]) + 1 : 0;
        return [text,
            `Tháng ${a}/${m[2]} – ` + (b ? `Tháng ${b}/${m[4]}` : 'nay'),
            `${m[2]}년 ${a}월 – ` + (b ? `${m[4]}년 ${b}월` : '현재')];
    };
    // Short phrases inside the citations on the Publications page (journal names are handled by renameVenues).
    const pubPhrases = [
        ['in Marine Engineering and Ocean Engineering', 'ngành Kỹ thuật Hàng hải và Kỹ thuật Đại dương', '해양공학 및 해양플랜트 분야'],
        ['in Marine Engineering', 'ngành Kỹ thuật Hàng hải', '해양공학 분야'],
        ['in Aerospace Engineering', 'ngành Kỹ thuật Hàng không Vũ trụ', '항공우주공학 분야'],
        ['in Ocean Engineering', 'ngành Kỹ thuật Đại dương', '해양공학 분야'],
        ['Top 10% most cited publications worldwide (field-weighted)', 'Top 10% bài báo được trích dẫn nhiều nhất thế giới (đã điều chỉnh theo ngành)', '전 세계 피인용 상위 10% 논문 (분야 가중)'],
        ['Highly cited research article', 'Bài báo nghiên cứu được trích dẫn nhiều', '피인용 상위 연구 논문'],
        ['Rank:', 'Hạng:', '순위:']
    ];


    // Paper titles shown in Vietnamese on the Home and News pages (VIE only). Key = English title, case ignored.
    const titles = {
        'Scaling-Based Design Approach for Tailbeat Fish-Inspired Robots Swimming at High Speed and Propulsive Efficiency':
            'Phương pháp thiết kế dựa trên tỷ lệ cho robot lấy cảm hứng từ cá bơi bằng vẫy đuôi với tốc độ cao và hiệu suất đẩy cao',
        'Scaling-based Approach for Designing Fish-inspired Robots Swimming at High Speed and Propulsive Efficiency':
            'Phương pháp tiếp cận dựa trên tỷ lệ để thiết kế robot lấy cảm hứng từ cá bơi với tốc độ cao và hiệu suất đẩy cao',
        'Aerodynamic characteristics of flapping wings at takeoff under very low air density and low gravity':
            'Đặc tính khí động lực học của cánh vỗ khi cất cánh trong điều kiện mật độ không khí rất thấp và trọng lực thấp',
        'Analysis of hovering flight stability of an insect-like flapping-wing robot in Martian condition':
            'Phân tích ổn định bay lơ lửng của robot cánh vỗ giống côn trùng trong điều kiện sao Hỏa',
        'Feasibility study on mimicking the tail-beating supported gliding flight of flying fish':
            'Nghiên cứu khả thi về việc mô phỏng chuyến bay lượn có hỗ trợ bằng vẫy đuôi của cá chuồn',
        'A robotic fish capable of fast underwater swimming and water leaping with high Froude number':
            'Robot cá có khả năng bơi nhanh dưới nước và nhảy vọt khỏi mặt nước ở số Froude cao',
        'Comparative dynamic flight stability of insect-inspired flapping-wing micro air vehicles in hover: Longitudinal and lateral motions':
            'So sánh ổn định động học bay của phương tiện bay siêu nhỏ cánh vỗ lấy cảm hứng từ côn trùng ở chế độ bay lơ lửng: chuyển động dọc và ngang',
        'Effects of wing kinematics, corrugation, and clap-and-fling on aerodynamic efficiency of a hovering insect-inspired flapping-wing micro air vehicle':
            'Ảnh hưởng của động học cánh, độ gấp nếp và cơ chế vỗ–tách đến hiệu suất khí động của phương tiện bay siêu nhỏ cánh vỗ lấy cảm hứng từ côn trùng ở chế độ bay lơ lửng',
        'Best Conference Paper Award': 'Giải Bài báo Hội nghị Tốt nhất'
    };
    const titleKey = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();
    const titleMap = new Map(Object.entries(titles).map(([english, vi]) => [titleKey(english), vi]));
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

    const fill = (template, links, i) => template.replace(/\{(\d+)(?:\|([^}]*))?\}/g, (match, index, text) => {
        const link = links[Number(index)];
        if (!link) return text || '';
        const copy = link.cloneNode(true);
        if (text) copy.textContent = text;
        else if (i === 0 && titleMap.has(titleKey(copy.textContent))) copy.textContent = titleMap.get(titleKey(copy.textContent));
        return copy.outerHTML;
    });

    document.addEventListener('DOMContentLoaded', () => {
        // Remember the English version of everything that can change.
        const items = [];
        document.querySelectorAll('nav a, .pv-drawer a, .pv-foot-col a, #pvq0, #pvl1, #pvl2, .pv-chart-title, .pv-metrics-src, .pv-all, .pv-sub, .pv-tag, .pv-stats span, .pv-src, .pv-card h3, .bottom-info p, .funders-title, main h2, .pv-st-table th a, .pv-gs-box h2, .pv-st-title, .pv-fig figcaption > span:first-child, .pv-st-cat, .pv-st-table th, .pv-st-label, .pv-st-title, .pv-st-name, .pv-gs-box summary span, .pv-feature-note, .pv-grant-when, .pv-jump a, .pv-chip, .pv-mini h4, .pv-rk, .pv-gs-nums span, .pv-gs-cap span, .pv-story h3, .pv-news-row h3, .pv-cat, .pv-bio-switch button, .pv-feature h3, .pv-feature-btn, .inline-btn a[href="index.html"], .sidebar-column p a[href="index_news.html"]').forEach((element) => {
            const entry = labels[clean(element)];
            if (entry) items.push({ element, english: element.innerHTML, translate: (i) => entry[i] });
        });
        // Paragraph translations are written for the home page only (it is the page with the visitor map).
        const isHome = document.querySelector('.visitor-map, .pv') !== null;
        const isNews = window.location.pathname.toLowerCase().endsWith('index_news.html');
        const entries = isNews ? paragraphs.concat(newsParagraphs) : paragraphs;
        document.querySelectorAll(isHome || isNews ? 'main p' : 'main p.no-translation').forEach((element) => {
            if (element.querySelector('button')) return;
            if (element.closest('.pv-contact-col')) return; // Contact lines are translated one by one, not as the home-page block
            const english = element.innerHTML;
            const text = clean(element);
            if (element.classList.contains('italic')) {
                items.push({ element, english, translate: (i, lang) => translateDate(english, lang) });
                return;
            }
            const entry = entries.find(([start]) => text.startsWith(start));
            if (!entry) return;
            const links = Array.from(element.querySelectorAll('a')).map((a) => a.cloneNode(true));
            items.push({ element, english, translate: (i) => fill(entry[i + 1], links, i) });
        });

        // Titles in links outside translated paragraphs: Home and News pages only.
        const pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
        {
            document.querySelectorAll('main a, .sidebar-column a').forEach((link) => {
                const vi = titleMap.get(titleKey(link.textContent));
                if (!vi || items.some((item) => item.element.contains(link))) return;
                const english = link.innerHTML;
                items.push({ element: link, english, translate: (i) => (i === 0 ? vi : english) });
            });
        }
        // Full name: Vietnamese order and accents in VI, unchanged in KR (every page, header block and footer).
        document.querySelectorAll('main h1, main p, .bottom-info p').forEach((element) => {
            if (clean(element) !== 'Khanh Nguyen') return;
            const english = element.innerHTML;
            items.push({ element, english, translate: (i) => (i === 0 ? 'Nguyễn Khánh' : english) });
        });

        // Plain text pieces (Research pages): replace the text node itself, so the links around it stay intact.
        const textItems = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const text = node.nodeValue.replace(/\s+/g, ' ').trim();
            if (!text) continue;
            const entry = (exact[text] ? [text, exact[text][0], exact[text][1]] : null) || dateRangeEntry(text)
                || texts.find(([start]) => text.startsWith(start)) || (() => { const j = journals.find(([name]) => text === name); return j ? [j[0], `${j[1]} (${j[3]})`, `${j[2]} (${j[3]})`] : null; })();
            if (!entry) continue;
            textItems.push({ node, english: node.nodeValue, entry, open: text.endsWith('(') });
        }
        // Headings the Publications page adds after loading.
        let currentLang = 'en';
        const pubOriginal = new WeakMap();
        const translatePublications = () => {
            document.querySelectorAll('#journal-publications-list h2, #conference-publications-list h2, #journal-publications-list h3, #conference-publications-list h3').forEach((heading) => {
                if (!heading.dataset.en) heading.dataset.en = heading.textContent.trim();
                const entry = pubHeadings[heading.dataset.en];
                if (entry) heading.textContent = currentLang === 'en' ? heading.dataset.en : entry[currentLang === 'vi' ? 0 : 1];
            });
            // Journal and conference names inside the citations.
            const pubNodes = [];
            ['journal-publications-list', 'conference-publications-list'].forEach((id) => {
                const box = document.getElementById(id);
                if (!box) return;
                const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
                let n;
                while ((n = w.nextNode())) pubNodes.push(n);
            });
            pubNodes.forEach((n) => {
                if (n.parentNode.tagName === 'U') return;
                if (!pubOriginal.has(n)) pubOriginal.set(n, n.nodeValue);
                const original = pubOriginal.get(n);
                let phrased = original;
                if (currentLang !== 'en') pubPhrases.forEach(([english, vi, ko]) => { phrased = phrased.split(english).join(currentLang === 'vi' ? vi : ko); });
                n.nodeValue = renameVenues(phrased, currentLang, journals.concat(conferences));
            });
            // Paper titles in the list (Vietnamese only).
            document.querySelectorAll('#journal-publications-list a u, #conference-publications-list a u').forEach((u) => {
                if (!u.dataset.en) u.dataset.en = u.innerHTML;
                const tail = /\.\s*$/.test(u.dataset.en) ? '.' : '';
                const vi = titleMap.get(titleKey(u.dataset.en.replace(/\.\s*$/, '')));
                u.innerHTML = currentLang === 'vi' && vi ? vi + tail : u.dataset.en;
            });
        };
        // Home cards: abbreviated dates ("Sep 2026") and the Read more / Show less button.
        const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        document.querySelectorAll('.pv-date, .pv-news-year').forEach((element) => {
            const english = element.innerHTML;
            items.push({ element, english, translate: (i) => english.replace(/([A-Z][a-z]{2}) (\d{4})/, (m, mon, year) => {
                const number = shortMonths.indexOf(mon) + 1;
                return number ? (i === 0 ? `Tháng ${number}/${year}` : `${year}년 ${number}월`) : m;
            }) });
        });
        const moreButton = document.getElementById('pvbtn');
        if (moreButton) {
            const original = { more: moreButton.dataset.more, less: moreButton.dataset.less };
            const texts2 = { vi: { more: 'Đọc thêm &#8594;', less: '&#8592; Quay lại' }, ko: { more: '더 보기 &#8594;', less: '&#8592; 처음으로' } };
            items.push({ element: moreButton, english: moreButton.innerHTML, translate: (i, lang) => {
                const set = texts2[lang === 'ko' ? 'ko' : 'vi'];
                moreButton.dataset.more = set.more; moreButton.dataset.less = set.less;
                const collapsed = document.getElementById('pvbio') && document.getElementById('pvbio').classList.contains('pv-collapsed');
                return collapsed ? set.more : set.less;
            } });
            moreButton.dataset.original = JSON.stringify(original);
        }
        // Funder logos: the name shown on hover (title) and read aloud (alt).
        const funderNames = {
            'National Research Foundation of Korea (NRF)': ['Quỹ Nghiên cứu Quốc gia Hàn Quốc (NRF)', '한국연구재단 (NRF)'],
            'Ministry of Science and ICT (MSIT)': ['Bộ Khoa học và ICT (MSIT)', '과학기술정보통신부 (MSIT)'],
            'Brain Korea 21 FOUR (BK21)': ['Chương trình Brain Korea 21 giai đoạn 4 (BK21 FOUR)', '4단계 두뇌한국21 사업 (BK21 FOUR)'],
            'Defense Acquisition Program Administration (DAPA)': ['Cục Quản lý Chương trình Mua sắm Quốc phòng (DAPA)', '방위사업청 (DAPA)'],
            'Agency for Defense Development (ADD)': ['Cơ quan Phát triển Quốc phòng (ADD)', '국방과학연구소 (ADD)'],
            'Korea Research Institute for Defense Technology Planning and Advancement (KRIT)': ['Viện Nghiên cứu Hoạch định và Phát triển Công nghệ Quốc phòng Hàn Quốc (KRIT)', '국방기술진흥연구소 (KRIT)'],
            'Ho Chi Minh City University of Technology (HCMUT)': ['Trường Đại học Bách khoa TP. Hồ Chí Minh (HCMUT)', '호치민시 공과대학교 (HCMUT)'],
            'High Performance Computing Center (HPCC), HCMUT': ['Trung tâm Tính toán Hiệu năng cao (HPCC), HCMUT', '고성능 컴퓨팅 센터 (HPCC), HCMUT'],
            'Faculty of Transportation Engineering, HCMUT': ['Khoa Kỹ thuật Giao thông, HCMUT', 'HCMUT 교통공학부'],
            'ISAE-ENSMA, Poitiers, France': ['ISAE-ENSMA, Poitiers, Pháp', 'ISAE-ENSMA, 프랑스 푸아티에']
        };
        const funderImages = Array.from(document.querySelectorAll('.funder img')).map((img) => ({ img, en: img.getAttribute('title') || img.alt }));
        const switcher = document.createElement('div');
        switcher.className = 'lang-switch';

        const apply = (lang) => {
            items.forEach(({ element, english, translate }) => {
                element.innerHTML = lang === 'en' ? english : renameVenues(translate(lang === 'vi' ? 0 : 1, lang), lang, journals);
            });
            if (lang === 'en' && moreButton && moreButton.dataset.original) {
                const o = JSON.parse(moreButton.dataset.original);
                moreButton.dataset.more = o.more; moreButton.dataset.less = o.less;
                const col = document.getElementById('pvbio') && document.getElementById('pvbio').classList.contains('pv-collapsed');
                moreButton.innerHTML = col ? o.more : o.less;
            }
            textItems.forEach(({ node, english, entry, open }) => {
                const lead = english.match(/^\s*/)[0];
                const trail = english.match(/\s*$/)[0];
                node.nodeValue = lang === 'en' ? english : lead + entry[lang === 'vi' ? 1 : 2] + (open ? ' (' : '') + trail;
            });
            currentLang = lang;
            funderImages.forEach(({ img, en }) => {
                const names = funderNames[en];
                const text = lang === 'en' || !names ? en : names[lang === 'vi' ? 0 : 1];
                img.setAttribute('title', text);
                img.alt = text;
            });
            translatePublications();
            document.documentElement.lang = lang;
            // Only offer the languages that are not currently shown.
            switcher.querySelectorAll('button').forEach((b) => { b.hidden = b.dataset.lang === lang; });
            // Language names are written in the language of the page.
            const langNames = {
                en: { en: 'ENG', vi: 'VIE', ko: 'KOR' },
                vi: { en: 'Tiếng Anh', vi: 'Tiếng Việt', ko: 'Tiếng Hàn' },
                ko: { en: '영어', vi: '베트남어', ko: '한국어' }
            };
            // On narrow phones the short form is shown, so the buttons stay on the logo row.
            const shortNames = {
                en: { en: 'ENG', vi: 'VIE', ko: 'KOR' },
                vi: { en: 'Anh', vi: 'Việt', ko: 'Hàn' },
                ko: { en: '영어', vi: '베트남', ko: '한국' }
            };
            switcher.querySelectorAll('button').forEach((b) => {
                const longName = langNames[lang][b.dataset.lang];
                const shortName = shortNames[lang][b.dataset.lang];
                b.setAttribute('aria-label', longName);
                b.innerHTML = shortName === longName ? longName : `<span class="ln-long">${longName}</span><span class="ln-short">${shortName}</span>`;
            });
        };

        ['journal-publications-list', 'conference-publications-list'].forEach((id) => {
            const box = document.getElementById(id);
            if (box) new MutationObserver(() => translatePublications()).observe(box, { childList: true });
        });

        [['en', 'ENG'], ['vi', 'VIE'], ['ko', 'KOR']].forEach(([lang, name]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.lang = lang;
            button.textContent = name;
            button.addEventListener('click', () => {
                apply(lang);
                try { localStorage.setItem(KEY, lang); } catch (error) { /* ignore */ }
                // Every language has its own shareable link: ?lang=vi / ?lang=ko / ?lang=en
                try {
                    const url = new URL(window.location.href);
                    url.searchParams.set('lang', lang);
                    window.history.replaceState(null, '', url.toString());
                } catch (error) { /* ignore */ }
            });
            switcher.appendChild(button);
        });
        (document.querySelector('.header-tools') || (() => {
            const box = document.createElement('div');
            box.className = 'header-tools';
            (document.querySelector('.custom-background > nav') || document.querySelector('.custom-background .bottom-meta') || document.body).appendChild(box);
            return box;
        })()).appendChild(switcher);

        // The link decides the language (?lang=vi); otherwise the last choice on this browser; otherwise English.
        let saved = 'en';
        try { saved = localStorage.getItem(KEY) || 'en'; } catch (error) { /* ignore */ }
        let fromLink = '';
        try { fromLink = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase(); } catch (error) { /* ignore */ }
        if (['en', 'vi', 'ko'].includes(fromLink)) saved = fromLink;
        apply(['vi', 'ko'].includes(saved) ? saved : 'en');

        // Keep the language when moving to another page of the site by a link.
        document.addEventListener('click', (event) => {
            const link = event.target.closest && event.target.closest('a[href]');
            if (!link || currentLang === 'en') return;
            try {
                const url = new URL(link.getAttribute('href'), window.location.href);
                if (url.origin !== window.location.origin || !/\.html?$|\/$/.test(url.pathname)) return;
                url.searchParams.set('lang', currentLang);
                link.href = url.toString();
            } catch (error) { /* ignore */ }
        }, true);
    });
})();
