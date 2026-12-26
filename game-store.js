/*! 푸드스토리 단독 웹판(PWA) — 브라우저 localStorage 게임 엔진
 *  피클 미니앱 백엔드(/api/...) 대신 이 브라우저 안에서만 게임 규칙을 계산하고
 *  진행도는 localStorage 에 저장한다. 외부 서버·외부 네트워크 요청은 0건이다.
 *  포함: 순수 게임 데이터(13월드 · 16종 펫 · 보스 13 · 무기 8 · 마이홈 · 농장 · 상식 16)
 */
(function () {
  'use strict';

  var VERSION = '1.0.0';
  var SAVE_KEY = 'foodstory_web_save_v1';
  var DATA = {"items":{"potato":{"name":"감자","kind":"ingredient","color":"#E9C46A","desc":"흙 속에서 캔 감자"},"carrot":{"name":"당근","kind":"ingredient","color":"#F4845F","desc":"주황색 달콤한 당근"},"spinach":{"name":"시금치","kind":"ingredient","color":"#4F9E57","desc":"초록빛 잎채소"},"apple":{"name":"사과","kind":"ingredient","color":"#EF4B4B","desc":"아삭아삭 빨간 사과"},"tangerine":{"name":"귤","kind":"ingredient","color":"#FFA22E","desc":"새콤달콤 주황 귤"},"strawberry":{"name":"딸기","kind":"ingredient","color":"#F2545B","desc":"향긋한 빨간 딸기"},"grape":{"name":"포도","kind":"ingredient","color":"#9B6BD4","desc":"톡톡 터지는 포도"},"banana":{"name":"바나나","kind":"ingredient","color":"#FFE066","desc":"부드러운 노란 바나나"},"egg":{"name":"계란","kind":"ingredient","color":"#FFF1D6","desc":"동글동글 계란"},"rice":{"name":"쌀","kind":"ingredient","color":"#F4F1DE","desc":"하얀 쌀알"},"flour":{"name":"밀가루","kind":"ingredient","color":"#F2E8CF","desc":"폭신폭신 밀가루"},"milk":{"name":"우유","kind":"ingredient","color":"#FFFFFF","desc":"고소한 우유"},"cheese":{"name":"치즈","kind":"ingredient","color":"#FFD166","desc":"노란 치즈"},"fish":{"name":"생선","kind":"ingredient","color":"#7FB3D5","desc":"바다에서 잡은 생선"},"fishcake":{"name":"어묵","kind":"ingredient","color":"#F8C471","desc":"쫄깃한 어묵"},"seaweed":{"name":"김","kind":"ingredient","color":"#2F4A3A","desc":"바삭한 김"},"honey":{"name":"꿀","kind":"ingredient","color":"#F9A825","desc":"달콤한 꿀"},"wood":{"name":"나무","kind":"material","color":"#A9744F","desc":"튼튼한 나무 조각"},"stone":{"name":"돌","kind":"material","color":"#9AA5B1","desc":"단단한 돌"},"gold_ore":{"name":"금빛 광석","kind":"material","color":"#FFC83D","desc":"반짝이는 금빛 광석"},"crystal":{"name":"수정","kind":"material","color":"#7C4DFF","desc":"영롱한 보라 수정"},"pearl":{"name":"진주","kind":"material","color":"#E8F1F8","desc":"바다가 준 진주"},"stardust":{"name":"별가루","kind":"material","color":"#FFE082","desc":"반짝반짝 별가루"},"seed_carrot":{"name":"당근 씨앗","kind":"seed","color":"#F4845F","desc":"당근을 심을 수 있어요"},"seed_potato":{"name":"감자 씨앗","kind":"seed","color":"#E9C46A","desc":"감자를 심을 수 있어요"},"seed_strawberry":{"name":"딸기 씨앗","kind":"seed","color":"#F2545B","desc":"딸기를 심을 수 있어요"},"seed_rice":{"name":"쌀 씨앗","kind":"seed","color":"#F4F1DE","desc":"벼를 심을 수 있어요"},"seed_apple":{"name":"사과 씨앗","kind":"seed","color":"#EF4B4B","desc":"사과나무를 심을 수 있어요"},"sunny_window":{"name":"햇살 창문","kind":"furniture","color":"#FFD166","desc":"햇살이 스며드는 노란 커튼 창문"},"mushroom_stool":{"name":"버섯 의자","kind":"furniture","color":"#E8564A","desc":"빨간 갓이 폭신한 버섯 의자"},"rainbow_rug":{"name":"무지개 양탄자","kind":"furniture","color":"#7C4DFF","desc":"알록달록 무지개 양탄자"},"wood_floor":{"name":"원목 마루","kind":"furniture","color":"#C68B59","desc":"따뜻한 꿀빛 원목 마루"},"cloud_bed":{"name":"구름솜 침대","kind":"furniture","color":"#A8D5FF","desc":"구름처럼 폭신한 솜사탕 침대"},"seashell_shelf":{"name":"조개 책장","kind":"furniture","color":"#FFB3C9","desc":"진주가 반짝이는 조개 모양 책장"},"star_lamp":{"name":"별빛 등불","kind":"furniture","color":"#FFC83D","desc":"별 모양 전등이 빛나는 등불"},"honey_table":{"name":"꿀단지 탁자","kind":"furniture","color":"#E9B85C","desc":"꿀단지와 찻잔이 놓인 아늑한 탁자"},"starry_wall":{"name":"별빛 벽지","kind":"furniture","color":"#3B3F8C","desc":"밤하늘 별이 반짝이는 벽지"},"cactus_plant":{"name":"선인장 화분","kind":"furniture","color":"#6FBF5A","desc":"웃고 있는 동글 선인장 화분"},"basic_window":{"name":"기본 창문","kind":"furniture","color":"#FFE9B8","desc":"동그란 나무 창문"},"dish_potato_fries":{"name":"감자튀김","kind":"dish","color":"#F6BD60","desc":"바삭바삭 노란 감자튀김"},"dish_potato_pancake":{"name":"감자전","kind":"dish","color":"#F6BD60","desc":"노릇노릇 감자전"},"dish_potato_braised":{"name":"감자조림","kind":"dish","color":"#F6BD60","desc":"달콤 짭짤 감자조림"},"dish_potato_stirfry":{"name":"감자볶음","kind":"dish","color":"#F6BD60","desc":"채썬 감자와 당근 볶음"},"dish_potato_steamed":{"name":"찐 감자","kind":"dish","color":"#F6BD60","desc":"포근포근 찐 감자"},"dish_potato_baked":{"name":"구운 감자","kind":"dish","color":"#F6BD60","desc":"노릇하게 구운 감자"},"dish_potato_mash":{"name":"으깬 감자","kind":"dish","color":"#F6BD60","desc":"부드러운 으깬 감자"},"dish_egg_gimbap":{"name":"김밥 속 계란","kind":"dish","color":"#F6BD60","desc":"김밥 속 노란 계란지단"},"dish_egg_gimbap_veg":{"name":"채소 섞인 김밥용 계란","kind":"dish","color":"#F6BD60","desc":"잘게 다진 채소를 섞은 계란"},"dish_egg_roll":{"name":"계란말이","kind":"dish","color":"#F6BD60","desc":"돌돌 말아 만든 계란말이"},"dish_egg_fry":{"name":"계란후라이","kind":"dish","color":"#F6BD60","desc":"노른자가 반짝이는 계란후라이"},"dish_egg_steam":{"name":"계란찜","kind":"dish","color":"#F6BD60","desc":"폭신폭신 계란찜"},"dish_egg_boiled":{"name":"삶은 계란","kind":"dish","color":"#F6BD60","desc":"꼬르륵 삶은 계란"},"dish_rice_bowl":{"name":"흰쌀밥","kind":"dish","color":"#F6BD60","desc":"하얗고 폭신한 흰쌀밥"},"dish_rice_gimbap":{"name":"김밥","kind":"dish","color":"#F6BD60","desc":"돌돌 말아 썰어 먹는 김밥"},"dish_rice_ball":{"name":"주먹밥","kind":"dish","color":"#F6BD60","desc":"동글동글 주먹밥"},"dish_rice_scorch":{"name":"누룽지","kind":"dish","color":"#F6BD60","desc":"바삭한 냄비 누룽지"},"dish_rice_fried":{"name":"볶음밥","kind":"dish","color":"#F6BD60","desc":"고슬고슬 볶음밥"},"dish_rice_yubu":{"name":"유부초밥","kind":"dish","color":"#F6BD60","desc":"새콤달콤 유부초밥"},"dish_rice_porridge":{"name":"죽","kind":"dish","color":"#F6BD60","desc":"부드럽게 끓인 죽"},"dish_fish_grilled":{"name":"구운 생선","kind":"dish","color":"#F6BD60","desc":"노릇하게 구운 생선"},"dish_fish_pancake":{"name":"생선전","kind":"dish","color":"#F6BD60","desc":"노릇노릇 생선전"},"dish_fish_braised":{"name":"생선조림","kind":"dish","color":"#F6BD60","desc":"양념이 밴 생선조림"},"dish_fish_steamed":{"name":"생선찜","kind":"dish","color":"#F6BD60","desc":"촉촉한 생선찜"},"dish_dumpling_steamed":{"name":"찐만두","kind":"dish","color":"#F6BD60","desc":"폭신폭신 찐만두"},"dish_dumpling_soup":{"name":"만둣국","kind":"dish","color":"#F6BD60","desc":"뜨끈한 만둣국"},"dish_dumpling_fried":{"name":"군만두","kind":"dish","color":"#F6BD60","desc":"바삭바삭 군만두"},"dish_dumpling_water":{"name":"물만두","kind":"dish","color":"#F6BD60","desc":"말랑말랑 물만두"},"dish_fishcake_soup":{"name":"어묵국","kind":"dish","color":"#F6BD60","desc":"따뜻한 어묵국"},"dish_fishcake_stirfry":{"name":"어묵볶음","kind":"dish","color":"#F6BD60","desc":"매콤달콤 어묵볶음"},"dish_fishcake_grilled":{"name":"구운 어묵","kind":"dish","color":"#F6BD60","desc":"노릇하게 구운 어묵"},"dish_fishcake_braised":{"name":"어묵조림","kind":"dish","color":"#F6BD60","desc":"달콤한 어묵조림"},"dish_fruit_apple":{"name":"사과","kind":"dish","color":"#F6BD60","desc":"아삭아삭 사과"},"dish_fruit_tangerine":{"name":"귤","kind":"dish","color":"#F6BD60","desc":"새콤달콤 귤"},"dish_fruit_apple_juice":{"name":"사과 주스","kind":"dish","color":"#F6BD60","desc":"달콤한 사과 주스"},"dish_fruit_tangerine_juice":{"name":"귤 주스","kind":"dish","color":"#F6BD60","desc":"상큼한 귤 주스"},"dish_fruit_strawberry_juice":{"name":"딸기 주스","kind":"dish","color":"#F6BD60","desc":"새콤한 딸기 주스"},"dish_fruit_grape_juice":{"name":"포도 주스","kind":"dish","color":"#F6BD60","desc":"알록달록 포도 주스"},"dish_fruit_banana_milk":{"name":"바나나 우유","kind":"dish","color":"#F6BD60","desc":"부드러운 바나나 우유"},"dish_fruit_salad":{"name":"과일 샐러드","kind":"dish","color":"#F6BD60","desc":"알록달록 과일 샐러드"},"wood_chair":{"name":"나무 의자","kind":"furniture","color":"#C68B59","desc":"포근한 나무 의자"},"wood_table":{"name":"나무 탁자","kind":"furniture","color":"#B07A4A","desc":"가족이 둘러앉는 나무 탁자"},"flowerpot":{"name":"꽃 화분","kind":"furniture","color":"#F28482","desc":"알록달록 꽃이 핀 화분"},"lamp":{"name":"반짝 등불","kind":"furniture","color":"#FFC83D","desc":"밤을 밝혀 주는 등불"},"white_fence":{"name":"하얀 울타리","kind":"furniture","color":"#F4F1DE","desc":"하얗고 귀여운 울타리"},"bookshelf":{"name":"나무 책장","kind":"furniture","color":"#8D6E63","desc":"동화책이 꽂힌 책장"},"star_rug":{"name":"별빛 양탄자","kind":"furniture","color":"#7C4DFF","desc":"별이 반짝이는 양탄자"},"teddy":{"name":"곰 인형","kind":"furniture","color":"#C68B59","desc":"폭신폭신 곰 인형"},"pet_ball":{"name":"신나는 공","kind":"pet_item","color":"#F28482","desc":"펫과 함께 놀 수 있는 공"},"pet_snack":{"name":"가상 펫 간식","kind":"pet_item","color":"#F6BD60","desc":"가상의 펫이 좋아하는 간식"},"pet_bed":{"name":"포근 침대","kind":"pet_item","color":"#A8D5BA","desc":"펫이 쉬기 좋은 포근한 침대"},"frame_garland":{"name":"별가랜드","kind":"furniture","color":"#FFD166","desc":"별 모양 깃발이 반짝이는 가랜드"},"moon_frame":{"name":"달님 액자","kind":"furniture","color":"#FFE082","desc":"초승달 그림이 든 나무 액자"},"cat_tower":{"name":"포근 캣타워","kind":"furniture","color":"#F7C59F","desc":"고양이 친구들이 좋아할 폭신한 캣타워"},"pet_cushion":{"name":"구름 방석","kind":"furniture","color":"#A8D5FF","desc":"구름처럼 폭신한 반려펫 방석"},"dino_doll":{"name":"공룡 인형","kind":"furniture","color":"#7BC47F","desc":"우리 아이가 좋아하는 공룡 인형"},"toy_robot":{"name":"장난감 로봇","kind":"furniture","color":"#9AA5B1","desc":"삐걱삐걱 걷는 장난감 로봇"},"yard_fence":{"name":"하늘 울타리","kind":"furniture","color":"#F4F1DE","desc":"마당을 예쁘게 둘러 주는 울타리"},"flower_bed":{"name":"알록 꽃 화단","kind":"furniture","color":"#F28482","desc":"알록달록 꽃이 핀 마당 화단"},"garden_swing":{"name":"나무 그네","kind":"furniture","color":"#C68B59","desc":"살랑살랑 흔들리는 마당 그네"},"yard_pond":{"name":"수정 연못","kind":"furniture","color":"#63C4FF","desc":"수정처럼 맑은 마당 연못"},"pinwheel":{"name":"바람개비","kind":"furniture","color":"#FF9EC4","desc":"바람이 불면 빙글빙글 도는 바람개비"}},"recipes":[{"key":"potato_fries","name":"감자튀김","sub_dex":"감자","ingredients":{"potato":2},"desc":"바삭바삭 노란 감자튀김"},{"key":"potato_pancake","name":"감자전","sub_dex":"감자","ingredients":{"potato":2,"flour":1},"desc":"노릇노릇 감자전"},{"key":"potato_braised","name":"감자조림","sub_dex":"감자","ingredients":{"potato":2,"honey":1},"desc":"달콤 짭짤 감자조림"},{"key":"potato_stirfry","name":"감자볶음","sub_dex":"감자","ingredients":{"potato":2,"carrot":1},"desc":"채썬 감자와 당근 볶음"},{"key":"potato_steamed","name":"찐 감자","sub_dex":"감자","ingredients":{"potato":1},"desc":"포근포근 찐 감자"},{"key":"potato_baked","name":"구운 감자","sub_dex":"감자","ingredients":{"potato":2},"desc":"노릇하게 구운 감자"},{"key":"potato_mash","name":"으깬 감자","sub_dex":"감자","ingredients":{"potato":2,"milk":1},"desc":"부드러운 으깬 감자"},{"key":"egg_gimbap","name":"김밥 속 계란","sub_dex":"계란","ingredients":{"egg":1,"rice":1},"desc":"김밥 속 노란 계란지단"},{"key":"egg_gimbap_veg","name":"채소 섞인 김밥용 계란","sub_dex":"계란","ingredients":{"egg":1,"spinach":1},"desc":"잘게 다진 채소를 섞은 계란"},{"key":"egg_roll","name":"계란말이","sub_dex":"계란","ingredients":{"egg":2},"desc":"돌돌 말아 만든 계란말이"},{"key":"egg_fry","name":"계란후라이","sub_dex":"계란","ingredients":{"egg":1},"desc":"노른자가 반짝이는 계란후라이"},{"key":"egg_steam","name":"계란찜","sub_dex":"계란","ingredients":{"egg":2},"desc":"폭신폭신 계란찜"},{"key":"egg_boiled","name":"삶은 계란","sub_dex":"계란","ingredients":{"egg":1},"desc":"꼬르륵 삶은 계란"},{"key":"rice_bowl","name":"흰쌀밥","sub_dex":"쌀","ingredients":{"rice":1},"desc":"하얗고 폭신한 흰쌀밥"},{"key":"rice_gimbap","name":"김밥","sub_dex":"쌀","ingredients":{"rice":2,"egg":1},"desc":"돌돌 말아 썰어 먹는 김밥"},{"key":"rice_ball","name":"주먹밥","sub_dex":"쌀","ingredients":{"rice":1,"egg":1},"desc":"동글동글 주먹밥"},{"key":"rice_scorch","name":"누룽지","sub_dex":"쌀","ingredients":{"rice":2},"desc":"바삭한 냄비 누룽지"},{"key":"rice_fried","name":"볶음밥","sub_dex":"쌀","ingredients":{"rice":2,"egg":1,"carrot":1},"desc":"고슬고슬 볶음밥"},{"key":"rice_yubu","name":"유부초밥","sub_dex":"쌀","ingredients":{"rice":2,"honey":1},"desc":"새콤달콤 유부초밥"},{"key":"rice_porridge","name":"죽","sub_dex":"쌀","ingredients":{"rice":2,"carrot":1},"desc":"부드럽게 끓인 죽"},{"key":"fish_grilled","name":"구운 생선","sub_dex":"생선","ingredients":{"fish":1},"desc":"노릇하게 구운 생선"},{"key":"fish_pancake","name":"생선전","sub_dex":"생선","ingredients":{"fish":1,"flour":1},"desc":"노릇노릇 생선전"},{"key":"fish_braised","name":"생선조림","sub_dex":"생선","ingredients":{"fish":1,"honey":1},"desc":"양념이 밴 생선조림"},{"key":"fish_steamed","name":"생선찜","sub_dex":"생선","ingredients":{"fish":1,"carrot":1},"desc":"촉촉한 생선찜"},{"key":"dumpling_steamed","name":"찐만두","sub_dex":"만두","ingredients":{"flour":2},"desc":"폭신폭신 찐만두"},{"key":"dumpling_soup","name":"만둣국","sub_dex":"만두","ingredients":{"flour":2,"fishcake":1},"desc":"뜨끈한 만둣국"},{"key":"dumpling_fried","name":"군만두","sub_dex":"만두","ingredients":{"flour":2},"desc":"바삭바삭 군만두"},{"key":"dumpling_water","name":"물만두","sub_dex":"만두","ingredients":{"flour":2,"rice":1},"desc":"말랑말랑 물만두"},{"key":"fishcake_soup","name":"어묵국","sub_dex":"어묵","ingredients":{"fishcake":1},"desc":"따뜻한 어묵국"},{"key":"fishcake_stirfry","name":"어묵볶음","sub_dex":"어묵","ingredients":{"fishcake":2,"carrot":1},"desc":"매콤달콤 어묵볶음"},{"key":"fishcake_grilled","name":"구운 어묵","sub_dex":"어묵","ingredients":{"fishcake":1},"desc":"노릇하게 구운 어묵"},{"key":"fishcake_braised","name":"어묵조림","sub_dex":"어묵","ingredients":{"fishcake":2,"honey":1},"desc":"달콤한 어묵조림"},{"key":"fruit_apple","name":"사과","sub_dex":"과일","ingredients":{"apple":1},"desc":"아삭아삭 사과"},{"key":"fruit_tangerine","name":"귤","sub_dex":"과일","ingredients":{"tangerine":1},"desc":"새콤달콤 귤"},{"key":"fruit_apple_juice","name":"사과 주스","sub_dex":"과일","ingredients":{"apple":2},"desc":"달콤한 사과 주스"},{"key":"fruit_tangerine_juice","name":"귤 주스","sub_dex":"과일","ingredients":{"tangerine":2},"desc":"상큼한 귤 주스"},{"key":"fruit_strawberry_juice","name":"딸기 주스","sub_dex":"과일","ingredients":{"strawberry":2},"desc":"새콤한 딸기 주스"},{"key":"fruit_grape_juice","name":"포도 주스","sub_dex":"과일","ingredients":{"grape":2},"desc":"알록달록 포도 주스"},{"key":"fruit_banana_milk","name":"바나나 우유","sub_dex":"과일","ingredients":{"banana":1,"milk":1},"desc":"부드러운 바나나 우유"},{"key":"fruit_salad","name":"과일 샐러드","sub_dex":"과일","ingredients":{"apple":1,"tangerine":1,"strawberry":1},"desc":"알록달록 과일 샐러드"}],"craft":[{"key":"wood_chair","name":"나무 의자","kind":"furniture","color":"#C68B59","materials":{"wood":3},"desc":"포근한 나무 의자"},{"key":"wood_table","name":"나무 탁자","kind":"furniture","color":"#B07A4A","materials":{"wood":5},"desc":"가족이 둘러앉는 나무 탁자"},{"key":"flowerpot","name":"꽃 화분","kind":"furniture","color":"#F28482","materials":{"seed_carrot":1,"stone":1},"desc":"알록달록 꽃이 핀 화분"},{"key":"lamp","name":"반짝 등불","kind":"furniture","color":"#FFC83D","materials":{"stone":2,"gold_ore":1},"desc":"밤을 밝혀 주는 등불"},{"key":"white_fence","name":"하얀 울타리","kind":"furniture","color":"#F4F1DE","materials":{"wood":2},"desc":"하얗고 귀여운 울타리"},{"key":"bookshelf","name":"나무 책장","kind":"furniture","color":"#8D6E63","materials":{"wood":4,"gold_ore":1},"desc":"동화책이 꽂힌 책장"},{"key":"star_rug","name":"별빛 양탄자","kind":"furniture","color":"#7C4DFF","materials":{"crystal":1,"seed_strawberry":1},"desc":"별이 반짝이는 양탄자"},{"key":"teddy","name":"곰 인형","kind":"furniture","color":"#C68B59","materials":{"crystal":1,"wood":1},"desc":"폭신폭신 곰 인형"},{"key":"pet_ball","name":"신나는 공","kind":"pet_item","color":"#F28482","materials":{"wood":1,"seed_carrot":1},"desc":"펫과 함께 놀 수 있는 공"},{"key":"pet_snack","name":"가상 펫 간식","kind":"pet_item","color":"#F6BD60","materials":{"honey":1,"apple":1},"desc":"가상의 펫이 좋아하는 간식"},{"key":"pet_bed","name":"포근 침대","kind":"pet_item","color":"#A8D5BA","materials":{"wood":3,"seed_strawberry":1},"desc":"펫이 쉬기 좋은 포근한 침대"},{"key":"moon_frame","name":"달님 액자","kind":"furniture","color":"#FFE082","materials":{"wood":2,"stardust":1},"desc":"초승달 그림이 든 나무 액자"},{"key":"cat_tower","name":"포근 캣타워","kind":"furniture","color":"#F7C59F","materials":{"wood":4,"seed_strawberry":2},"desc":"고양이 친구들이 좋아할 폭신한 캣타워"},{"key":"dino_doll","name":"공룡 인형","kind":"furniture","color":"#7BC47F","materials":{"wood":2,"crystal":1},"desc":"우리 아이가 좋아하는 공룡 인형"},{"key":"yard_fence","name":"하늘 울타리","kind":"furniture","color":"#F4F1DE","materials":{"wood":3,"stone":2},"desc":"마당을 예쁘게 둘러 주는 울타리"},{"key":"garden_swing","name":"나무 그네","kind":"furniture","color":"#C68B59","materials":{"wood":5,"gold_ore":1},"desc":"살랑살랑 흔들리는 마당 그네"}],"home_slot_order":[["wall","벽지","room"],["floor","바닥","room"],["window","창문","room"],["bed","침대","room"],["shelf","책장","room"],["table","테이블","room"],["chair","의자","room"],["plant","식물","room"],["lamp","조명","room"],["rug","양탄자","room"],["frame","액자·가랜드","room"],["toy","인형·장난감","room"],["petbed","반려펫 방석","room"],["deco","장식 소품","room"],["fence","울타리","yard"],["yardplant","화단","yard"],["bench","그네·벤치","yard"],["pond","연못","yard"],["deco2","마당 소품","yard"]],"home_rooms":[{"key":"room","name":"내 방","bg":"assets/img/bg/room.webp","desc":"벽지·침대·가구·인형으로 아늑하게 꾸며요"},{"key":"yard","name":"마당·정원","bg":"assets/img/bg/home.webp","desc":"울타리·화단·그네·연못으로 야외를 꾸며요"}],"home_item_slot":{"wood_chair":"chair","mushroom_stool":"chair","wood_table":"table","honey_table":"table","flowerpot":"plant","cactus_plant":"plant","lamp":"lamp","star_lamp":"lamp","teddy":"deco","white_fence":"deco2","bookshelf":"shelf","seashell_shelf":"shelf","star_rug":"rug","rainbow_rug":"rug","cloud_bed":"bed","sunny_window":"window","basic_window":"window","starry_wall":"wall","wood_floor":"floor","frame_garland":"frame","moon_frame":"frame","cat_tower":"petbed","pet_cushion":"petbed","dino_doll":"toy","toy_robot":"toy","yard_fence":"fence","flower_bed":"yardplant","garden_swing":"bench","yard_pond":"pond","pinwheel":"deco2"},"home_slot_pos":[["window",50,24],["wall",50,30],["floor",50,78],["bed",70,58],["shelf",24,50],["table",50,72],["chair",26,78],["plant",86,70],["lamp",8,56],["rug",50,84],["frame",80,20],["toy",14,82],["petbed",68,88],["deco",90,52],["deco2",12,86],["fence",50,72],["yardplant",20,82],["bench",70,80],["pond",45,90]],"home_extra_items":{"frame_garland":{"name":"별가랜드","color":"#FFD166","desc":"별 모양 깃발이 반짝이는 가랜드","slot":"frame","price":{"gold":60}},"moon_frame":{"name":"달님 액자","color":"#FFE082","desc":"초승달 그림이 든 나무 액자","slot":"frame","craft":{"wood":2,"stardust":1}},"cat_tower":{"name":"포근 캣타워","color":"#F7C59F","desc":"고양이 친구들이 좋아할 폭신한 캣타워","slot":"petbed","craft":{"wood":4,"seed_strawberry":2}},"pet_cushion":{"name":"구름 방석","color":"#A8D5FF","desc":"구름처럼 폭신한 반려펫 방석","slot":"petbed","price":{"gold":40}},"dino_doll":{"name":"공룡 인형","color":"#7BC47F","desc":"우리 아이가 좋아하는 공룡 인형","slot":"toy","craft":{"wood":2,"crystal":1}},"toy_robot":{"name":"장난감 로봇","color":"#9AA5B1","desc":"삐걱삐걱 걷는 장난감 로봇","slot":"toy","price":{"gold":50}},"yard_fence":{"name":"하늘 울타리","color":"#F4F1DE","desc":"마당을 예쁘게 둘러 주는 울타리","slot":"fence","craft":{"wood":3,"stone":2}},"flower_bed":{"name":"알록 꽃 화단","color":"#F28482","desc":"알록달록 꽃이 핀 마당 화단","slot":"yardplant","price":{"gold":45}},"garden_swing":{"name":"나무 그네","color":"#C68B59","desc":"살랑살랑 흔들리는 마당 그네","slot":"bench","craft":{"wood":5,"gold_ore":1}},"yard_pond":{"name":"수정 연못","color":"#63C4FF","desc":"수정처럼 맑은 마당 연못","slot":"pond","price":{"starlight":2}},"pinwheel":{"name":"바람개비","color":"#FF9EC4","desc":"바람이 불면 빙글빙글 도는 바람개비","slot":"deco2","price":{"gold":30}}},"shop_items":[{"key":"frame_garland","name":"별가랜드","price":{"gold":60},"slot":"frame","desc":"별 모양 깃발이 반짝이는 가랜드"},{"key":"pet_cushion","name":"구름 방석","price":{"gold":40},"slot":"petbed","desc":"구름처럼 폭신한 반려펫 방석"},{"key":"toy_robot","name":"장난감 로봇","price":{"gold":50},"slot":"toy","desc":"삐걱삐걱 걷는 장난감 로봇"},{"key":"flower_bed","name":"알록 꽃 화단","price":{"gold":45},"slot":"yardplant","desc":"알록달록 꽃이 핀 마당 화단"},{"key":"yard_pond","name":"수정 연못","price":{"starlight":2},"slot":"pond","desc":"수정처럼 맑은 마당 연못"},{"key":"pinwheel","name":"바람개비","price":{"gold":30},"slot":"deco2","desc":"바람이 불면 빙글빙글 도는 바람개비"}],"pets":[{"key":"slime","name":"슬라임","starter":true,"color":"#6FD3C7","accent":"#B8F2E6","ability":"gather","ability_name":"채집량 +","ability_desc":"재료를 캘 때 하나 더 받아요.","stage_names":["몽글 슬라임","반짝 슬라임","무지개 슬라임"],"hint":"처음 함께할 친구로 고를 수 있어요.","attack_name":"말랑 젤리 공격","attack_desc":"통통 튀는 젤리 덩어리를 발사해요!","effect":"jelly","passive_name":"쫀득한 연타","passive_desc":"공격 간격이 짧아 빠르게 공격해요.","atk":7,"interval":1.7,"crit":0.05,"hits":1,"flags":{}},{"key":"rabbit","name":"토끼","starter":true,"color":"#FFF1E6","accent":"#FFD6E0","ability":"harvest","ability_name":"수확량 +","ability_desc":"농장에서 수확할 때 하나 더 받아요.","stage_names":["솜털 토끼","깡총 토끼","달빛 토끼"],"hint":"처음 함께할 친구로 고를 수 있어요.","attack_name":"깡총 당근 킥","attack_desc":"깡총 뛰어오르며 당근을 차서 날려요!","effect":"carrot","passive_name":"빠른 발차기","passive_desc":"공격이 빠르고 크리티컬도 조금 잘 터져요.","atk":8,"interval":1.6,"crit":0.12,"hits":1,"flags":{}},{"key":"cat","name":"고양이","starter":true,"color":"#F4A259","accent":"#FFE8CC","ability":"gold","ability_name":"골드 +","ability_desc":"모험에서 골드를 더 많이 받아요.","stage_names":["냐옹 고양이","호랑 고양이","황금 고양이"],"hint":"처음 함께할 친구로 고를 수 있어요.","attack_name":"냥냥 할퀴기","attack_desc":"날카로운 발톱으로 사각사각 할퀴어요!","effect":"scratch","passive_name":"날카로운 발톱","passive_desc":"크리티컬 확률이 아주 높아요.","atk":8,"interval":2.0,"crit":0.3,"hits":1,"flags":{}},{"key":"hamster","name":"햄스터","starter":false,"color":"#E9B872","accent":"#FFF0D4","ability":"seed","ability_name":"씨앗 발견 +","ability_desc":"씨앗을 캘 때 하나 더 받아요.","stage_names":["볼주머니 햄스터","부지런 햄스터","씨앗왕 햄스터"],"hint":"초록빛 채소 숲에 숨어 있어요.","attack_name":"볼주머니 씨앗 폭탄","attack_desc":"볼주머니에 모은 씨앗을 후르륵 날려요!","effect":"seed","passive_name":"알 단서 탐정","passive_desc":"악당을 이기면 알 조각을 하나 더 찾을 때가 있어요.","atk":7,"interval":1.9,"crit":0.08,"hits":1,"flags":{"clue":1}},{"key":"lizard","name":"도마뱀","starter":false,"color":"#7BC47F","accent":"#C8F0C0","ability":"exp","ability_name":"경험치 +","ability_desc":"모험에서 경험치를 더 많이 받아요.","stage_names":["아기 도마뱀","민첩 도마뱀","보석 도마뱀"],"hint":"감자 광산 깊은 곳에 숨어 있어요.","attack_name":"번쩍 꼬리 채찍","attack_desc":"재빨리 꼬리를 휘둘러 후려쳐요!","effect":"whip","passive_name":"날렵한 꼬리","passive_desc":"공격 간격이 가장 짧아요.","atk":6,"interval":1.45,"crit":0.1,"hits":1,"flags":{}},{"key":"frog","name":"개구리","starter":false,"color":"#8FD16A","accent":"#D9F7C0","ability":"jump","ability_name":"점프력 +","ability_desc":"함께 있으면 점프를 더 높이 뛸 수 있어요.","stage_names":["개굴 개구리","높이뛰기 개구리","연꽃 개구리"],"hint":"햇살 마을 연못가에 숨어 있어요.","attack_name":"거품 공격","attack_desc":"동그란 거품 방울을 팡팡 쏘아요!","effect":"bubble","passive_name":"거품 연타","passive_desc":"거품을 한 번에 두 방울 날려요.","atk":6,"interval":2.0,"crit":0.05,"hits":2,"flags":{}},{"key":"axolotl","name":"아홀로틀","starter":false,"color":"#FF9EC4","accent":"#FFD9E8","ability":"water","ability_name":"바다 재료 +","ability_desc":"바다 왕국에서 재료를 캘 때 하나 더 받아요.","stage_names":["아기 아홀로틀","분홍 아홀로틀","바다의 아홀로틀"],"hint":"바다 왕국 깊은 물가에 숨어 있어요.","attack_name":"물 공격","attack_desc":"시원한 물줄기와 물방울을 쏘아요!","effect":"water","passive_name":"물방울 연발","passive_desc":"물 공격이 빠르고 농장 물 주기에도 보너스!","atk":7,"interval":1.7,"crit":0.08,"hits":1,"flags":{"bonus_water":1}},{"key":"turtle","name":"거북이","starter":false,"color":"#79C2A0","accent":"#CDEBD9","ability":"harvest","ability_name":"수확량 +","ability_desc":"농장에서 수확할 때 하나 더 받아요.","stage_names":["아기 거북이","느긋 거북이","등껍질 섬 거북이"],"hint":"농장의 밭 옆에 숨어 있어요.","attack_name":"등껍질 공격","attack_desc":"빙글빙글 회전하는 등껍질로 돌진해요!","effect":"shell","passive_name":"단단한 한 방","passive_desc":"느리지만 아주 강한 한 방! 농장 물·햇살 주기에도 보너스!","atk":17,"interval":3.0,"crit":0.15,"hits":1,"flags":{"bonus_water":1,"bonus_sun":1}},{"key":"slime_rabbit","name":"슬라임 토끼","starter":false,"color":"#B8E6D9","accent":"#FFD6E0","ability":"gather","ability_name":"채집량 +","ability_desc":"동물과 슬라임이 합쳐진 친구! 재료를 캘 때 하나 더 받아요.","stage_names":["말랑 토끼","반짝 슬라임 토끼","무지개 슬라임 토끼"],"hint":"과일 왕국에 숨어 있어요.","attack_name":"말랑 깡총 킥","attack_desc":"젤리처럼 말랑하게 튀어올라 차요!","effect":"carrot","passive_name":"별빛 수집가","passive_desc":"전투에서 별빛을 더 많이 얻어요.","atk":8,"interval":1.7,"crit":0.1,"hits":1,"flags":{"starlight":1}},{"key":"slime_cat","name":"슬라임 고양이","starter":false,"color":"#F7C59F","accent":"#FFF0D9","ability":"gold","ability_name":"골드 +","ability_desc":"동물과 슬라임이 합쳐진 친구! 골드를 더 많이 받아요.","stage_names":["말랑 냥이","반짝 슬라임 고양이","황금 슬라임 고양이"],"hint":"치즈 산맥에 숨어 있어요.","attack_name":"젤리 냥냥 할퀴기","attack_desc":"말랑한 발톱으로 사각사각 할퀴어요!","effect":"scratch","passive_name":"젤리 발톱","passive_desc":"크리티컬이 잘 터지고 골드를 더 줘요.","atk":8,"interval":1.9,"crit":0.28,"hits":1,"flags":{"gold":1}},{"key":"slime_frog","name":"슬라임 개구리","starter":false,"color":"#A8E6A1","accent":"#E0F7D8","ability":"seed","ability_name":"씨앗 발견 +","ability_desc":"동물과 슬라임이 합쳐진 친구! 씨앗을 더 많이 받아요.","stage_names":["말랑 개굴이","반짝 슬라임 개구리","연꽃 슬라임 개구리"],"hint":"나만의 집 마당에 숨어 있어요.","attack_name":"젤리 거품 공격","attack_desc":"젤리빛 거품 방울을 두 개씩 날려요!","effect":"bubble","passive_name":"신나는 응원단","passive_desc":"함께 응원하면 필살 게이지가 빨리 차요.","atk":6,"interval":1.9,"crit":0.06,"hits":2,"flags":{"cheer":1}},{"key":"slime_dragon","name":"슬라임 드래곤","starter":false,"color":"#B39DDB","accent":"#E6DDF8","ability":"exp","ability_name":"경험치 +","ability_desc":"동물과 슬라임이 합쳐진 전설의 친구! 경험치를 더 많이 받아요.","stage_names":["말랑 드래곤","반짝 슬라임 드래곤","전설의 슬라임 드래곤"],"hint":"신비한 동굴 가장 깊은 곳에 숨어 있어요.","attack_name":"전설의 별빛 브레스","attack_desc":"반짝이는 별빛 숨결을 뿜어요!","effect":"starlight","passive_name":"전설의 별빛","passive_desc":"강력한 한 방에 크리티컬이 터져요. 별빛도 더 많이!","atk":14,"interval":2.6,"crit":0.25,"hits":1,"flags":{"starlight":1}},{"key":"baby_bird","name":"아기 새","starter":false,"color":"#8FD3FF","accent":"#E3F6FF","ability":"jump","ability_name":"점프력 +","ability_desc":"함께 있으면 점프를 더 높이 뛸 수 있어요.","stage_names":["파닥 아기 새","하늘빛 아기 새","무지개 하늘새"],"hint":"구름 하늘섬에 숨어 있어요.","attack_name":"바람 깃털","attack_desc":"부드러운 하늘색 깃털을 가볍게 두 번 날려요!","effect":"feather","passive_name":"깃털 가속","passive_desc":"바람을 타고 깃털이 연달아 날아가요! (2연타)","atk":6,"interval":1.7,"crit":0.08,"hits":2,"flags":{}},{"key":"baby_bear","name":"아기 곰","starter":false,"color":"#D8A25E","accent":"#FFE8C7","ability":"harvest","ability_name":"수확량 +","ability_desc":"농장에서 수확할 때 하나 더 받아요.","stage_names":["폭신 아기 곰","꿀단지 아기 곰","숲의 곰 대장"],"hint":"눈꽃 설원에 숨어 있어요.","attack_name":"폭신 곰발바닥","attack_desc":"뽀송한 곰발바닥으로 묵직하게 한 방 먹여요!","effect":"paw","passive_name":"폭신 체력 +","passive_desc":"푹신푹신한 털 덕분에 체력이 아주 든든해요! (체력 +20)","atk":15,"interval":2.7,"crit":0.1,"hits":1,"flags":{},"hp_bonus":20},{"key":"dolphin","name":"돌고래","starter":false,"color":"#6FBFFF","accent":"#C9F0FF","ability":"water","ability_name":"바다 재료 +","ability_desc":"바다 재료를 캘 때 하나 더 받아요.","stage_names":["아기 돌고래","무지개 돌고래","심해의 돌고래 왕"],"hint":"심해 산호섬에 숨어 있어요.","attack_name":"무지개 물결","attack_desc":"무지개빛 물줄기를 시원하게 세 번 연달아 쏘아요!","effect":"wave","passive_name":"물주기 보너스","passive_desc":"농장에 물을 줄 때 보너스! 무지개 물결이 세 번 연달아 밀려와요!","atk":5,"interval":2.0,"crit":0.08,"hits":3,"flags":{"bonus_water":1}},{"key":"baby_trex","name":"꼬마 티라노","starter":false,"color":"#E8734A","accent":"#FFD6B8","ability":"cheer","ability_name":"응원 보너스","ability_desc":"함께 응원하면 응원 한 방의 공격력이 더 세져요! (+2)","stage_names":["꼬마 티라노","씩씩 티라노","화산 티라노 대장"],"hint":"공룡 화산섬에 숨어 있어요.","attack_name":"쿵쿵 꼬리","attack_desc":"커다란 꼬리를 쿵쿵! 강력한 한 방에 화면이 살짝 흔들려요!","effect":"quake","passive_name":"응원 공격력 +","passive_desc":"함께 응원하면 필살 게이지도 빨리 차고 응원 한 방이 더 묵직해져요!","atk":18,"interval":2.9,"crit":0.14,"hits":1,"flags":{"cheer":1}}],"worlds":[{"key":"village","name":"햇살 마을","desc":"따뜻한 햇살이 내려앉은 우리 마을","level":1,"kind":"adventure","pet":"frog","theme":{"sky":"#BFE8FF","sky2":"#8FD3F4","ground":"#8BC34A","ground2":"#6BA83A","hill":"#A5D6A7","accent":"#FFD166"},"nodes":["wood","stone","seed_carrot","chest"],"npc":{"name":"촌장 할아버지","lines":["어서 오너라, 푸드스토리 모험가여!","재료를 모아 요리를 만들면 마을이 점점 풍요로워진단다.","길을 걷다 보물상자를 만나면 꼭 열어 보거라!"],"fact":"fact_village"},"villain":{"name":"투정 도깨비","title":"햇살 마을의 투정 도깨비","hp":500,"desc":"투정을 부리며 마을 표지판을 몰래 돌려 놓았어요!","quote":["흥! 표지판은 내가 다 바꿔 놨지!","어라? 너 꽤 용감한 걸?"]},"furniture":"sunny_window","drops":["wood","stone","seed_carrot"],"stars":1,"explore_need":8,"counter":{"dmg":6,"every":2.8},"field":[{"key":"v_slime","name":"몽글 슬라임","img":"fruit","hp":100,"dmg":3},{"key":"v_mush","name":"꼬마 버섯","img":"cheese","hp":110,"dmg":3},{"key":"v_leaf","name":"잎새 요정","img":"veggie","hp":105,"dmg":3}],"hint":"발판 8개 · 비밀 별 · 보물상자 · 넓은 마을 길"},{"key":"veggie","name":"초록빛 채소 숲","desc":"초록 잎사귀가 바람에 춤추는 숲","level":1,"kind":"adventure","pet":"hamster","theme":{"sky":"#D4F1D0","sky2":"#9ED9A0","ground":"#4E9F4A","ground2":"#3A7D38","hill":"#7BC47F","accent":"#F4845F"},"nodes":["carrot","spinach","seed_carrot","seed_rice","wood","chest"],"npc":{"name":"채소 요정 콩이","lines":["안녕! 채소 숲에 온 걸 환영해!","당근은 땅속에서 쏙 뽑아 주고, 시금치는 잎을 살짝 뜯어 와.","여기 어딘가에 겁 많은 햄스터가 숨어 산단다."],"fact":"fact_veggie"},"villain":{"name":"콕콕 두더지","title":"채소 숲의 콕콕 두더지","hp":520,"desc":"땅을 콕콕 파고 다니며 당근 씨앗을 숨겨 놨어요!","quote":["콕콕! 여기 씨앗은 내 거야!","앗, 정원사 친구가 나타났다!"]},"furniture":"mushroom_stool","drops":["carrot","spinach","seed_rice"],"stars":1,"explore_need":8,"counter":{"dmg":6,"every":2.8},"field":[{"key":"g_mole","name":"콕콕 아기 두더지","img":"veggie","hp":110,"dmg":3},{"key":"g_slime","name":"잎새 슬라임","img":"fruit","hp":120,"dmg":4},{"key":"g_pea","name":"콩콩 완두","img":"farm","hp":115,"dmg":3}],"hint":"발판 8개 · 높은 곳 보물상자 · 넓은 숲 길"},{"key":"fruit","name":"과일 왕국","desc":"달콤한 향기가 가득한 과일 나라","level":2,"kind":"adventure","pet":"slime_rabbit","theme":{"sky":"#FFE3EC","sky2":"#FFB3C9","ground":"#F28482","ground2":"#D96C6A","hill":"#F7C6D0","accent":"#FFD166"},"nodes":["apple","tangerine","strawberry","grape","banana","honey","chest"],"npc":{"name":"과일 왕비","lines":["어서 와요, 작은 모험가님!","사과는 빨갛고 귤은 주황색이지. 색깔을 눈으로 잘 살펴보렴.","우리 왕국에는 말랑말랑한 친구가 살고 있어요."],"fact":"fact_fruit"},"villain":{"name":"새콤 딸기 슬라임","title":"과일 왕국의 새콤 딸기 슬라임","hp":660,"desc":"새콤달콤 딸기향을 풀풀 날리며 과일을 훔쳐 갔어요!","quote":["냠냠! 이 과일은 모두 내 거!","새콤하게 물러설 생각은 없어~"]},"furniture":"rainbow_rug","drops":["apple","strawberry","tangerine"],"stars":2,"explore_need":9,"counter":{"dmg":7,"every":2.6},"field":[{"key":"f_slime","name":"딸기 슬라임","img":"fruit","hp":140,"dmg":4},{"key":"f_fairy","name":"단맛 요정","img":"farm","hp":150,"dmg":4},{"key":"f_grape","name":"포도 젤리","img":"veggie","hp":145,"dmg":4},{"key":"f_banana","name":"바나나 도깨비","img":"cheese","hp":150,"dmg":4}],"hint":"발판 8개 · 구름 발판 비밀 별 · 보물상자 2개"},{"key":"potato","name":"감자 광산","desc":"반짝이는 감자와 광석이 가득한 동굴 광산","level":2,"kind":"adventure","pet":"lizard","theme":{"sky":"#4A3B2A","sky2":"#6B543B","ground":"#8D6E63","ground2":"#6D4C41","hill":"#A1887F","accent":"#FFC83D"},"nodes":["potato","stone","gold_ore","seed_potato","chest"],"npc":{"name":"광산 두더지 아저씨","lines":["쿵쿵! 나는 감자 광산의 두더지야.","감자는 흙 속에서 동그랗게 자란단다. 꺼내서 바구니에 담아 가!"],"fact":"fact_potato"},"villain":{"name":"먼지 도깨비","title":"감자 광산의 먼지 도깨비","hp":700,"desc":"먼지를 부옇게 일으키며 광산 길을 잃게 만들어요!","quote":["쿨럭쿨럭! 먼지 속에서 뭐가 보여?","한 번 더 도전해 볼 테야?"]},"furniture":"wood_floor","drops":["potato","stone","gold_ore"],"stars":2,"explore_need":9,"counter":{"dmg":8,"every":2.5},"field":[{"key":"p_dust","name":"먼지 도깨비","img":"potato","hp":150,"dmg":4},{"key":"p_rock","name":"돌멩이 도깨비","img":"cheese","hp":160,"dmg":5},{"key":"p_chip","name":"감자칩 도깨비","img":"potato","hp":155,"dmg":4},{"key":"p_mole","name":"수정 두더지","img":"cave","hp":160,"dmg":5}],"hint":"바위 발판 8개 · 광산 보물상자 2개"},{"key":"cheese","name":"치즈 산맥","desc":"노란 치즈 냄새가 솔솔 나는 산맥","level":3,"kind":"adventure","pet":"slime_cat","theme":{"sky":"#FFF6D6","sky2":"#FFE08A","ground":"#E6B85C","ground2":"#C99B3F","hill":"#F3D98B","accent":"#FFFDF0"},"nodes":["milk","cheese","egg","flour","seed_apple","chest"],"npc":{"name":"치즈 소 엄마","lines":["음메~ 안녕, 꼬마 모험가!","우유를 데워서 굳히면 치즈가 된단다. 계란과 밀가루도 모아 가렴."],"fact":"fact_cheese"},"villain":{"name":"노란 치즈버섯","title":"치즈 산맥의 노란 치즈버섯","hp":780,"desc":"치즈 냄새 솔솔! 우유 항아리를 몽땅 굳혀 버렸어요!","quote":["꿀꺽! 치즈는 내가 다 먹을 거야!","으앙, 창피해라~"]},"furniture":"cloud_bed","drops":["cheese","milk","egg"],"stars":2,"explore_need":9,"counter":{"dmg":8,"every":2.4},"field":[{"key":"c_mush","name":"치즈버섯","img":"cheese","hp":165,"dmg":5},{"key":"c_slime","name":"우유 슬라임","img":"sea","hp":175,"dmg":5},{"key":"c_cheese","name":"치즈 조각 도깨비","img":"cheese","hp":170,"dmg":5},{"key":"c_drop","name":"우유 방울 요정","img":"sea","hp":175,"dmg":5}],"hint":"치즈 발판 8개 · 높은 별 · 보물상자 2개"},{"key":"sea","name":"바다 왕국","desc":"파란 파도가 반짝이는 바닷속 나라","level":4,"kind":"adventure","pet":"axolotl","theme":{"sky":"#A7D8F0","sky2":"#6BB7E0","ground":"#4F8FC0","ground2":"#3A72A0","hill":"#8CC8E8","accent":"#E8F1F8"},"nodes":["fish","fishcake","seaweed","pearl","chest"],"npc":{"name":"바다 거북 할머니","lines":["어서 오렴, 바다 왕국에 온 걸 환영해!","생선은 바다 깊은 곳에서 헤엄치고, 어묵은 생선살로 만든단다.","물속에서 미끄러지지 않게 발을 조심히 디뎌!","아주 분홍색 아홀로틀이 숨어 살고 있어."],"fact":"fact_sea"},"villain":{"name":"소금 슬라임","title":"바다 왕국의 소금 슬라임","hp":880,"desc":"바닷물을 짭짤하게 흔들며 물고기들을 놀라게 했어요!","quote":["짭짤! 바다가 내 맛이야!","물결이 출렁출렁~"]},"furniture":"seashell_shelf","drops":["fish","seaweed","pearl"],"stars":3,"explore_need":10,"counter":{"dmg":9,"every":2.3},"field":[{"key":"s_slime","name":"소금 슬라임","img":"sea","hp":190,"dmg":5},{"key":"s_fairy","name":"물방울 요정","img":"cave","hp":205,"dmg":6},{"key":"s_wave","name":"파도 슬라임","img":"sea","hp":195,"dmg":5},{"key":"s_shell","name":"조개 도깨비","img":"home","hp":200,"dmg":6}],"hint":"산호 발판 8개 · 깊은 바다 보물 2개 · 비밀 별"},{"key":"cave","name":"신비한 동굴","desc":"수정과 별가루가 반짝이는 신비한 동굴","level":5,"kind":"adventure","pet":"slime_dragon","theme":{"sky":"#2B1B4A","sky2":"#4B2E83","ground":"#5E4B8B","ground2":"#44356B","hill":"#7C5DBA","accent":"#FFE082"},"nodes":["crystal","gold_ore","stardust","stone","chest"],"npc":{"name":"동굴 마법사 부엉이","lines":["부엉! 신비한 동굴에 잘 왔어.","수정과 별가루는 반짝이는 마법 재료란다.","가장 깊은 곳에는 전설의 슬라임 드래곤이 잠들어 있지."],"fact":"fact_cave"},"villain":{"name":"깜빡 마법사","title":"신비한 동굴의 깜빡 마법사","hp":1050,"desc":"별가루를 잃어버려 다급해진 깜빡 마법사가 장난을 쳤어요!","quote":["깜빡깜빡… 내 별가루 어디 갔지?","반짝이는 별빛은 내 차지야!"]},"furniture":"star_lamp","drops":["crystal","stardust","gold_ore"],"stars":3,"explore_need":10,"counter":{"dmg":10,"every":2.2},"field":[{"key":"k_mage","name":"깜빡 꼬마 마법사","img":"cave","hp":220,"dmg":6},{"key":"k_mush","name":"수정 버섯","img":"cheese","hp":235,"dmg":6},{"key":"k_slime","name":"보랏빛 슬라임","img":"cave","hp":225,"dmg":6},{"key":"k_star","name":"별가루 도깨비","img":"sea","hp":230,"dmg":6}],"hint":"수정 발판 8개 · 동굴 위 비밀 별 · 보물상자 2개"},{"key":"farm","name":"농장","desc":"씨앗을 심고 물 주며 기르는 우리 농장","level":1,"kind":"farm","pet":"turtle","theme":{"sky":"#D9F2FF","sky2":"#A7D8F0","ground":"#D7B56D","ground2":"#B8964E","hill":"#E6CF9C","accent":"#8BC34A"},"nodes":["seed_carrot","seed_potato","seed_strawberry","seed_rice","seed_apple","chest"],"npc":{"name":"농부 할머니","lines":["어서 오렴! 씨앗을 심고 잠시 기다리면 열매가 열린단다.","수확한 채소와 과일로 맛있는 요리를 만들어 보렴!"],"fact":"fact_farm"},"villain":{"name":"심술 잡초 요정","title":"농장의 심술 잡초 요정","hp":500,"desc":"밭에 민들레 씨를 후후 불며 잡초를 퍼뜨렸어요!","quote":["후후! 잡초는 금방 다시 자라!","정원사 친구, 기특하구나!"]},"furniture":"honey_table","drops":["honey","seed_strawberry","seed_potato"],"stars":1,"explore_need":8,"counter":{"dmg":6,"every":2.8},"field":[{"key":"r_weed","name":"잡초 요정","img":"farm","hp":110,"dmg":3},{"key":"r_mole","name":"씨앗 두더지","img":"veggie","hp":115,"dmg":4},{"key":"r_crow","name":"허수아비 까마귀","img":"farm","hp":112,"dmg":3}],"hint":"헛간 발판 8개 · 마당 보물 · 비밀 별"},{"key":"home","name":"나만의 집","desc":"내가 만든 가구로 꾸미는 포근한 우리 집","level":1,"kind":"home","pet":"slime_frog","theme":{"sky":"#FFE9D6","sky2":"#FFC9A8","ground":"#C68B59","ground2":"#A9744F","hill":"#F3D2B3","accent":"#F28482"},"nodes":["wood","apple","seed_carrot","chest"],"npc":{"name":"집 지키는 고양이","lines":["야옹! 우리 집에 온 걸 환영해.","만들기에서 가구를 만들어 집에 놓아 보렴."],"fact":"fact_home"},"villain":{"name":"까칠 먼지 요정","title":"우리 집의 까칠 먼지 요정","hp":480,"desc":"먼지떨이를 들고 마룻바닥을 몽글몽글 흐리게 했어요!","quote":["먼지야 몽글몽글~ 깨끗해지면 심심해!","앗, 먼지떨이가 부러워라!"]},"furniture":"starry_wall","drops":["apple","honey","stardust"],"stars":1,"explore_need":8,"counter":{"dmg":6,"every":2.8},"field":[{"key":"h_dust","name":"먼지 요정","img":"home","hp":105,"dmg":3},{"key":"h_sock","name":"양말 도깨비","img":"potato","hp":110,"dmg":3},{"key":"h_cush","name":"쿠션 도깨비","img":"home","hp":108,"dmg":3}],"hint":"나무 발판 8개 · 다락 비밀 별 · 보물상자"},{"key":"sky","name":"구름 하늘섬","desc":"구름 위에 둥둥 떠 있는 알록달록 하늘섬","level":7,"kind":"adventure","pet":"baby_bird","theme":{"sky":"#D3EEFF","sky2":"#A4D8FF","ground":"#BFE6FF","ground2":"#8CC8F0","hill":"#E8F6FF","accent":"#FFE66D"},"nodes":["honey","apple","milk","flour","stardust","wood","chest"],"npc":{"name":"구름 할아버지","lines":["어서 오렴! 구름 하늘섬에 잘 왔어.","구름은 아주 작은 물방울이 모여 만들어진단다.","무지개 다리 건너 구름 상어가 장난을 치고 있지. 보스 문을 열어 멋지게 이겨 보렴!"],"fact":"fact_sky"},"villain":{"name":"구름 상어","title":"구름 하늘섬의 구름 상어","hp":1250,"desc":"둥실둥실 구름 지느러미로 하늘섬의 무지개 다리를 몰래 흔들어 놨어요!","quote":["히히! 구름을 뭉게뭉게 흔들어 볼까?","앗, 하늘을 나는 모험가다!"]},"furniture":"pinwheel","drops":["honey","milk","stardust"],"stars":3,"explore_need":10,"counter":{"dmg":10,"every":2.3},"field":[{"key":"y_cloud","name":"몽글 구름슬라임","img":"sea","hp":245,"dmg":6},{"key":"y_puff","name":"솜사탕 아기새","img":"fruit","hp":250,"dmg":6},{"key":"y_wind","name":"바람 도깨비","img":"village","hp":248,"dmg":7},{"key":"y_star","name":"별빛 나비","img":"cave","hp":255,"dmg":7}],"hint":"구름 발판 8개 · 무지개 다리 비밀 별 · 보물상자 2개"},{"key":"snow","name":"눈꽃 설원","desc":"눈송이가 반짝반짝 내리는 포근한 설원","level":9,"kind":"adventure","pet":"baby_bear","theme":{"sky":"#E3F0FF","sky2":"#B9D8F7","ground":"#FFFFFF","ground2":"#C9DDF2","hill":"#EDF5FF","accent":"#A8D5FF"},"nodes":["milk","cheese","rice","flour","honey","stone","chest"],"npc":{"name":"눈사람 아저씨","lines":["안녕! 눈꽃 설원에 온 걸 환영해!","눈은 물방울이 얼어서 만들어진 작은 얼음 결정이란다.","뽀송뽀송한 매머드가 눈보라를 불고 있으니, 보스 문으로 가서 멋지게 이겨 보렴!"],"fact":"fact_snow"},"villain":{"name":"눈보라 매머드","title":"눈꽃 설원의 눈보라 매머드","hp":1450,"desc":"뽀송뽀송한 털로 눈보라를 후후 불어 설원 길을 하얗게 덮었어요!","quote":["후후! 눈보라가 솔솔~","내 동글동글 코를 따라와 봐!"]},"furniture":"moon_frame","drops":["milk","cheese","egg"],"stars":3,"explore_need":10,"counter":{"dmg":11,"every":2.2},"field":[{"key":"n_snow","name":"눈송이 요정","img":"home","hp":265,"dmg":7},{"key":"n_bunny","name":"뽀송 눈토끼","img":"fruit","hp":260,"dmg":6},{"key":"n_ice","name":"꽁꽁 얼음 도깨비","img":"sea","hp":275,"dmg":7},{"key":"n_yeti","name":"꼬마 설인","img":"cheese","hp":270,"dmg":7}],"hint":"눈꽃 발판 8개 · 눈사람 언덕 비밀 별 · 보물상자 2개"},{"key":"abyss","name":"심해 산호섬","desc":"에메랄드빛 바다 깊은 곳에 반짝이는 산호섬","level":11,"kind":"adventure","pet":"dolphin","theme":{"sky":"#0E5C6B","sky2":"#177E8C","ground":"#1F8A8A","ground2":"#136B70","hill":"#3FB5B0","accent":"#FF9EC4"},"nodes":["fish","seaweed","pearl","crystal","fishcake","stardust","chest"],"npc":{"name":"산호 할머니","lines":["어서 오렴, 심해 산호섬의 작은 모험가님!","산호는 돌처럼 보이지만 작은 동물들이 모여 사는 거란다.","장난꾸러기 모사사우르스가 진주를 숨겼어. 보스 문을 열고 되찾아 오렴!"],"fact":"fact_abyss"},"villain":{"name":"모사사우르스","title":"심해 산호섬의 장난꾸러기 모사사우르스","hp":1700,"desc":"에메랄드빛 꼬리로 산호 진주를 몰래 숨겨 두었어요!","quote":["히히, 진주는 내가 다 숨겼지!","심해까지 내려온 용감한 모험가구나!"]},"furniture":"yard_pond","drops":["pearl","fish","crystal"],"stars":4,"explore_need":11,"counter":{"dmg":12,"every":2.1},"field":[{"key":"a_jelly","name":"반짝 해파리","img":"sea","hp":295,"dmg":7},{"key":"a_crab","name":"산호 게","img":"village","hp":290,"dmg":7},{"key":"a_claw","name":"집게 도깨비","img":"potato","hp":300,"dmg":8},{"key":"a_eel","name":"전기 장어","img":"cave","hp":305,"dmg":8}],"hint":"산호 발판 8개 · 심해 동굴 비밀 별 · 보물상자 2개"},{"key":"volcano","name":"공룡 화산섬","desc":"용암이 콩콩 끓는 신나는 공룡 화산섬","level":13,"kind":"adventure","pet":"baby_trex","theme":{"sky":"#FFD1A6","sky2":"#FF9F6E","ground":"#8A4B3A","ground2":"#5E3126","hill":"#E8734A","accent":"#FFD166"},"nodes":["potato","stone","gold_ore","crystal","honey","stardust","wood","chest"],"npc":{"name":"공룡 탐험가","lines":["우와! 공룡 화산섬까지 왔구나!","땅속 깊은 곳의 뜨거운 녹은 돌이 밖으로 나오면 용암이 된단다.","용암 왕상어가 공룡 알을 굴려 놨어. 보물상자와 비밀 별을 모아 보스 문을 열어 보렴!"],"fact":"fact_volcano"},"villain":{"name":"용암 왕상어","title":"공룡 화산섬의 용암 왕상어","hp":1950,"desc":"빨강·주황 반짝 지느러미로 화산섬의 공룡 알을 몰래 굴려 놨어요!","quote":["반짝반짝! 용암이 내 왕관이야!","으라차차! 한 판 붙어 볼까?"]},"furniture":"dino_doll","drops":["gold_ore","crystal","stardust"],"stars":4,"explore_need":12,"counter":{"dmg":13,"every":2.0},"field":[{"key":"v_ember","name":"콧김 화산 도깨비","img":"potato","hp":325,"dmg":8},{"key":"v_raptor","name":"꼬마 랩터","img":"veggie","hp":330,"dmg":8},{"key":"v_sparrow","name":"불꽃 참새","img":"farm","hp":320,"dmg":8},{"key":"v_magma","name":"마그마 슬라임","img":"cheese","hp":340,"dmg":9}],"hint":"용암 바위 발판 8개 · 화산 정상 비밀 별 · 보물상자 2개"}],"weapons":[{"key":"sprout_sword","name":"새싹 나무검","atk":4,"crit":0,"effect":"leaf","rarity":"기본","color":"#7BC47F","desc":"새싹이 돋아난 나무검. 처음부터 쥐고 시작하는 든든한 친구예요.","recipe":{"materials":{"wood":2,"seed_carrot":1},"gold":0,"starlight":0}},{"key":"carrot_hammer","name":"당근 뿅망치","atk":7,"crit":2,"effect":"carrot","rarity":"일반","color":"#F4845F","desc":"쭉쭉 뻗은 당근으로 뿅! 맞으면 말랑말랑 기분이 좋아져요.","recipe":{"materials":{"wood":3,"carrot":3,"stone":1},"gold":10,"starlight":0}},{"key":"bubble_wand","name":"물방울 완드","atk":10,"crit":5,"effect":"water","rarity":"일반","color":"#63C4FF","desc":"물방울이 반짝반짝 날아가는 요술 지팡이.","recipe":{"materials":{"pearl":2,"crystal":1,"wood":1},"gold":15,"starlight":0}},{"key":"mushroom_blade","name":"바삭 버섯 방패검","atk":13,"crit":0,"effect":"seed","rarity":"고급","color":"#E8564A","desc":"버섯 모양 방패가 달린 든든한 검. 막아 주는 느낌이에요.","recipe":{"materials":{"wood":4,"stone":3,"cheese":1},"gold":25,"starlight":0}},{"key":"cheese_star_staff","name":"치즈 별빛 지팡이","atk":16,"crit":4,"effect":"starlight","rarity":"고급","color":"#FFD166","desc":"별빛 가루가 폴폴 날리는 치즈 달 지팡이.","recipe":{"materials":{"cheese":2,"stardust":3,"crystal":2},"gold":40,"starlight":1}},{"key":"coral_trident","name":"산호 트라이던트","atk":19,"crit":5,"effect":"water","rarity":"희귀","color":"#FF9EC4","desc":"바다 산호로 만든 반짝이는 세갈래 창.","recipe":{"materials":{"pearl":3,"crystal":2,"gold_ore":2},"gold":60,"starlight":2}},{"key":"rainbow_blade","name":"무지개 용사 대검","atk":24,"crit":8,"effect":"sparkle","rarity":"희귀","color":"#B39DDB","desc":"무지개빛이 번쩍번쩍! 용사 모험가의 커다란 검.","recipe":{"materials":{"stardust":4,"crystal":3,"gold_ore":3,"honey":2},"gold":90,"starlight":3}},{"key":"legend_star_sword","name":"전설의 별빛 검","atk":30,"crit":12,"effect":"starlight","rarity":"전설","color":"#FFE082","desc":"별빛을 모아 만든 전설의 검. 한 방이 무척 묵직해요!","recipe":{"materials":{"crystal":5,"stardust":6,"gold_ore":5,"pearl":3},"gold":150,"starlight":5}}],"weapon_packs":[{"key":"wood_pack","name":"나무·돌 꾸러미","items":{"wood":3,"stone":3}},{"key":"star_pack","name":"별빛 재료 꾸러미","items":{"stardust":2,"crystal":2,"gold_ore":2}},{"key":"sea_pack","name":"바다 재료 꾸러미","items":{"pearl":2,"fish":2,"seaweed":1}}],"facts":[{"key":"fact_village","title":"음식은 몸의 연료","text":"우리가 먹는 음식은 몸을 움직이고 생각하게 하는 힘이 돼요."},{"key":"fact_veggie","title":"채소의 초록색","text":"시금치 같은 잎채소의 초록색은 잎 속의 초록색 성분 때문이에요."},{"key":"fact_fruit","title":"사과 단면의 별","text":"사과를 가로로 자르면 씨방이 별 모양으로 보여요."},{"key":"fact_potato","title":"감자의 전분","text":"감자는 전분이 많아서 뜨거운 기름에 튀기면 겉이 바삭해져요."},{"key":"fact_cheese","title":"치즈는 우유로","text":"치즈는 우유에 있는 단백질이 뭉쳐서 만들어져요."},{"key":"fact_sea","title":"어묵은 생선살","text":"어묵은 생선살을 으깨서 소금과 밀가루를 넣고 치대어 만든 음식이에요."},{"key":"fact_cave","title":"수정의 반짝임","text":"수정은 빛이 들어가면 반짝반짝 빛을 여러 방향으로 비춰 줘요."},{"key":"fact_farm","title":"씨앗의 여행","text":"씨앗은 흙과 물, 햇빛을 만나 싹을 틔우고 열매를 맺어요."},{"key":"fact_home","title":"밥알이 붙는 까닭","text":"밥알은 수분이 있어서 손으로 누르면 서로 착 붙어 동그란 주먹밥이 돼요."},{"key":"fact_egg","title":"계란을 익히면","text":"계란은 열을 받으면 액체에서 폭신한 덩어리로 변해요."},{"key":"fact_rice","title":"쌀이 익는 법","text":"쌀알은 전분이 많아 뜨거운 물을 만나면 불어나 폭신한 밥이 돼요."},{"key":"fact_fish","title":"생선살이 하얀 까닭","text":"생선살의 단백질은 열을 받으면 하얗게 변해요."},{"key":"fact_sky","title":"구름은 물방울","text":"구름은 아주 작은 물방울이 잔뜩 모여 만들어져요. 물방울이 무거워지면 비가 되어 내려온답니다."},{"key":"fact_snow","title":"눈은 물의 결정","text":"눈은 물방울이 얼어서 만들어진 작은 얼음 결정이에요. 여섯 갈래로 반짝이는 모양이 많아요."},{"key":"fact_abyss","title":"산호는 동물","text":"산호는 돌처럼 보이지만 아주 작은 동물들이 모여 살며 바닷속 집을 만든 거예요."},{"key":"fact_volcano","title":"화산과 용암","text":"땅속 깊은 곳의 뜨거운 녹은 돌이 화산 밖으로 흘러나오면 용암이 돼요."}],"seed_to_crop":{"seed_carrot":"carrot","seed_potato":"potato","seed_strawberry":"strawberry","seed_rice":"rice","seed_apple":"apple"},"farm_care":{"water":[14,8],"sun":[12,8],"pat":[6,4]},"farm_rate_div":2.5,"farm_stages":[[0,"seed","씨앗"],[12,"sprout","새싹"],[35,"stem","줄기·잎"],[60,"flower","꽃"],[88,"ripe","열매"]],"hatch_stage":[[0,"흔들림"],[25,"금 가기"],[50,"반짝"],[75,"반짝반짝"],[100,"부화!"]],"egg_care":{"warm":{"gain":6,"msg":"알을 두 손으로 감싸 온기를 불어넣었어요!"},"pet":{"gain":5,"msg":"알을 살살 쓰다듬었어요! 알이 살랑살랑 흔들려요."},"song":{"gain":8,"msg":"노래를 불러 주었어요! 알 속에서 콧노래가 들려요."}},"sub_dex_meta":[{"key":"감자","label":"감자 도감","color":"#E9C46A"},{"key":"계란","label":"계란 도감","color":"#FFD166"},{"key":"쌀","label":"쌀 도감","color":"#E8E4C9"},{"key":"생선","label":"생선 도감","color":"#7FB3D5"},{"key":"만두","label":"만두 도감","color":"#F5CBA7"},{"key":"어묵","label":"어묵 도감","color":"#F8C471"},{"key":"과일","label":"과일 도감","color":"#F28482"}],"pet_max_level":20,"pet_stage_levels":[5,10],"pet_atk_scale":1.5,"max_level":30,"explore_need_default":4,"villain_repeat_step":0.2,"villain_repeat_cap":5,"starter_weapon":"sprout_sword","growth_labels":["아기","어린이","멋진 성장"]};

  // ───────────────────────── 데이터 인덱스 ─────────────────────────
  var ITEMS = DATA.items, RECIPES = DATA.recipes, CRAFT = DATA.craft, PETS = DATA.pets, WORLDS = DATA.worlds,
      WEAPONS = DATA.weapons, WEAPON_PACKS = DATA.weapon_packs, FACTS = DATA.facts, SHOP_ITEMS = DATA.shop_items;
  var RECIPE_BY_KEY = {}, CRAFT_BY_KEY = {}, PET_BY_KEY = {}, WORLD_BY_KEY = {}, WEAPON_BY_KEY = {}, FACT_BY_KEY = {}, PACK_BY_KEY = {};
  RECIPES.forEach(function (r) { RECIPE_BY_KEY[r.key] = r; });
  CRAFT.forEach(function (c) { CRAFT_BY_KEY[c.key] = c; });
  PETS.forEach(function (p) { PET_BY_KEY[p.key] = p; });
  WORLDS.forEach(function (w) { WORLD_BY_KEY[w.key] = w; });
  WEAPONS.forEach(function (w) { WEAPON_BY_KEY[w.key] = w; });
  FACTS.forEach(function (f) { FACT_BY_KEY[f.key] = f; });
  WEAPON_PACKS.forEach(function (p) { PACK_BY_KEY[p.key] = p; });
  var HOME_ITEM_SLOT = DATA.home_item_slot, HOME_SLOT_ROOM = {};
  DATA.home_slot_order.forEach(function (row) { HOME_SLOT_ROOM[row[0]] = row[2]; });
  var HOME_SLOT_POS = {};
  DATA.home_slot_pos.forEach(function (row) { HOME_SLOT_POS[row[0]] = [row[1], row[2]]; });
  var SEED_TO_CROP = DATA.seed_to_crop, FARM_CARE = DATA.farm_care, FARM_STAGES = DATA.farm_stages, HATCH_STAGE = DATA.hatch_stage, EGG_CARE = DATA.egg_care;
  var FARM_RATE_DIV = DATA.farm_rate_div, PET_MAX_LEVEL = DATA.pet_max_level, PET_STAGE_LEVELS = DATA.pet_stage_levels, PET_ATK_SCALE = DATA.pet_atk_scale;
  var MAX_LEVEL = DATA.max_level, GROWTH_LABELS = DATA.growth_labels, STARTER_WEAPON = DATA.starter_weapon;
  var HOME_ROOMS = DATA.home_rooms;
  var CHEST_MATS = ['gold_ore', 'crystal', 'pearl', 'stardust', 'seed_apple', 'seed_rice', 'honey', 'flour'];

  // ───────────────────────── 작은 도우미 ─────────────────────────
  function nowIso() { return new Date().toISOString(); }
  function todayStr() { return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); }
  function parseTs(v) { var t = Date.parse(v || ''); return isNaN(t) ? null : t; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(arr) { return arr[rnd(arr.length)]; }
  function hasBatchim(word) {
    var w = String(word == null ? '' : word).trim();
    for (var i = w.length - 1; i >= 0; i--) {
      var ch = w[i], code = ch.charCodeAt(0);
      if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;
      if (/[A-Za-z]/.test(ch)) return false;
    }
    return false;
  }
  function josa(word, wb, wob) { return String(word) + (hasBatchim(word) ? wb : wob); }
  function iya(word) { return josa(word, '이야', '야'); }
  function itemName(key) { return (ITEMS[key] || {}).name || key; }

  // ───────────────────────── 저장소 ─────────────────────────
  var memStore = null;
  function storageAvailable() {
    try { var k = '__fs_probe__'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); return true; } catch (e) { return false; }
  }
  var hasLS = storageAvailable();
  var S = null;

  function readRaw() {
    try { return hasLS ? window.localStorage.getItem(SAVE_KEY) : memStore; } catch (e) { return memStore; }
  }
  function writeRaw(text) {
    memStore = text;
    if (hasLS) { try { window.localStorage.setItem(SAVE_KEY, text); } catch (e) { /* 저장 공간이 가득 차면 메모리만 사용 */ } }
  }

  function freshState() {
    var ts = nowIso();
    var world_state = {}, eggs = {}, egg_order = [];
    WORLDS.forEach(function (w) {
      world_state[w.key] = { explore_steps: 0, defeats: 0, last_win_at: '' };
      var ek = 'egg_' + w.key;
      eggs[ek] = { egg_key: ek, world_key: w.key, pet_key: w.pet, kind: 'world', clues: 0, need: 4, in_nest: 0, progress: 0, hatched: 0, warm_count: 0 };
      egg_order.push(ek);
    });
    ['rabbit', 'cat'].forEach(function (pk) {
      var ek = 'egg_rainbow_' + pk;
      eggs[ek] = { egg_key: ek, world_key: '', pet_key: pk, kind: 'rainbow', clues: 0, need: 4, in_nest: 0, progress: 0, hatched: 0, warm_count: 0 };
      egg_order.push(ek);
    });
    var farm = [];
    for (var p = 1; p <= 6; p++) farm.push({ plot: p, seed_key: '', planted_at: '', ready_at: '', progress: 0, progress_at: '', water_at: '', sun_at: '', pat_at: '' });
    var weapons = {}; weapons[STARTER_WEAPON] = 1;
    return {
      v: 1, created_at: ts, updated_at: ts, seq: 1,
      player: { name: '', level: 1, exp: 0, gold: 0, coins: 0, growth: 0, setup_done: 0, active_pet_id: 0, starlight: 0, equipped_weapon: STARTER_WEAPON },
      pets: [], next_pet_id: 1, pet_care: {},
      inventory: {}, game_dex: {}, world_state: world_state, eggs: eggs, egg_order: egg_order,
      farm: farm, home_items: [], home_next_id: 1, weapons: weapons, weapon_order: [STARTER_WEAPON]
    };
  }

  function ensureShape(st) {
    if (!st || st.v !== 1 || !st.player) return freshState();
    var base = freshState();
    if (!Array.isArray(st.pets)) st.pets = [];
    if (!st.pet_care) st.pet_care = {};
    if (!st.inventory) st.inventory = {};
    if (!st.game_dex) st.game_dex = {};
    if (!st.world_state) st.world_state = {};
    if (!st.eggs) st.eggs = {};
    if (!st.farm || !st.farm.length) st.farm = base.farm;
    if (!st.home_items) st.home_items = [];
    if (!st.home_next_id) st.home_next_id = 1;
    if (!st.weapons) st.weapons = {};
    if (!st.weapon_order) st.weapon_order = Object.keys(st.weapons);
    if (!st.egg_order) st.egg_order = Object.keys(st.eggs);
    WORLDS.forEach(function (w) {
      if (!st.world_state[w.key]) st.world_state[w.key] = { explore_steps: 0, defeats: 0, last_win_at: '' };
      var ek = 'egg_' + w.key;
      if (!st.eggs[ek]) { st.eggs[ek] = { egg_key: ek, world_key: w.key, pet_key: w.pet, kind: 'world', clues: 0, need: 4, in_nest: 0, progress: 0, hatched: 0, warm_count: 0 }; st.egg_order.push(ek); }
    });
    ['rabbit', 'cat'].forEach(function (pk) {
      var ek = 'egg_rainbow_' + pk;
      if (!st.eggs[ek]) { st.eggs[ek] = { egg_key: ek, world_key: '', pet_key: pk, kind: 'rainbow', clues: 0, need: 4, in_nest: 0, progress: 0, hatched: 0, warm_count: 0 }; st.egg_order.push(ek); }
    });
    Object.keys(base.player).forEach(function (k) { if (st.player[k] == null) st.player[k] = base.player[k]; });
    return st;
  }

  function loadState() {
    var raw = readRaw();
    if (!raw) return freshState();
    try { return ensureShape(JSON.parse(raw)); } catch (e) { return freshState(); }
  }
  function persist() { try { writeRaw(JSON.stringify(S)); } catch (e) { /* ignore */ } }
  function touch() { S.seq = (S.seq || 0) + 1; S.updated_at = nowIso(); persist(); }
  function stamp() { return String(S.seq || 1) + '|' + (S.updated_at || ''); }

  S = loadState();
  persist();

  // ───────────────────────── 성장·능력 ─────────────────────────
  function expNeeded(level) { var lv = Math.max(1, Math.floor(level)); return Math.floor(55 + (lv - 1) * 40 + (lv - 1) * (lv - 1) * 4); }
  function petExpStep(lv) { lv = clamp(Math.floor(lv), 1, PET_MAX_LEVEL); return 40 + (lv - 1) * 10; }
  function petExpTotal(lv) { lv = clamp(Math.floor(lv), 1, PET_MAX_LEVEL); var t = 0; for (var k = 1; k < lv; k++) t += petExpStep(k); return t; }
  function petLevel(exp) { exp = Math.max(0, Math.floor(exp || 0)); var lv = 1; while (lv < PET_MAX_LEVEL && exp >= petExpTotal(lv + 1)) lv++; return lv; }
  function petStage(lv) { return lv >= PET_STAGE_LEVELS[1] ? 3 : (lv >= PET_STAGE_LEVELS[0] ? 2 : 1); }
  function intimacyOf(p) { return clamp(Math.floor((p && p.intimacy) || 0), 0, 100); }

  function petBattleStats(sp, stage, intimacy) {
    sp = sp || {};
    var st = clamp(stage || 1, 1, 3), it = clamp(intimacy || 0, 0, 100);
    var atk = (sp.atk != null ? sp.atk : 7) * (1 + 0.35 * (st - 1)) * (1 + it / 250.0) * PET_ATK_SCALE;
    var interval = (sp.interval != null ? sp.interval : 2.0) * (1 - 0.06 * (st - 1)) * (1 - 0.10 * (it / 100.0));
    var crit = (sp.crit != null ? sp.crit : 0.05) + 0.03 * (st - 1) + 0.05 * (it / 100.0);
    var cheer = 3 + st + Math.floor(it / 25) + ((sp.flags || {}).cheer ? 2 : 0);
    var hits = (sp.hits || 1) + (st === 3 ? 1 : 0);
    var hp = 60 + 20 * (st - 1) + Math.floor(it / 5) + (sp.hp_bonus || 0);
    return { atk: Math.round(atk * 10) / 10, interval: Math.round(Math.max(1.0, interval) * 100) / 100, crit: Math.round(Math.min(0.6, crit) * 100) / 100, cheer: cheer, hits: hits, hp: hp };
  }

  function petPublic(p) {
    var sp = PET_BY_KEY[p.key];
    var lv = petLevel(p.exp), st = petStage(lv), it = intimacyOf(p);
    var expIn = Math.max(0, (p.exp || 0) - petExpTotal(lv));
    return {
      id: p.id, key: p.key, name: p.name, exp: p.exp || 0, level: lv,
      exp_next: lv < PET_MAX_LEVEL ? petExpTotal(lv + 1) : petExpTotal(PET_MAX_LEVEL),
      exp_in: expIn, exp_step: lv < PET_MAX_LEVEL ? petExpStep(lv) : 0, exp_total: petExpTotal(lv),
      stage: st, slot: p.slot || 0,
      stage_name: sp ? sp.stage_names[st - 1] : p.name, growth_label: GROWTH_LABELS[st - 1],
      ability: sp ? sp.ability : '', ability_name: sp ? sp.ability_name : '', ability_desc: sp ? sp.ability_desc : '',
      color: sp ? sp.color : '#CCC', accent: sp ? sp.accent : '#FFFFFF',
      attack_name: sp ? (sp.attack_name || '') : '', attack_desc: sp ? (sp.attack_desc || '') : '',
      effect: sp ? (sp.effect || 'sparkle') : 'sparkle',
      passive_name: sp ? (sp.passive_name || '') : '', passive_desc: sp ? (sp.passive_desc || '') : '',
      battle: petBattleStats(sp, st, it), intimacy: it, intimacy_max: 100,
      feed_count: p.feed_count || 0, play_count: p.play_count || 0, pet_count: p.pet_count || 0,
      active: (p.slot || 0) === 1
    };
  }

  function ownedPets() { return S.pets.filter(function (p) { return p.owned; }).sort(function (a, b) { return a.id - b.id; }); }
  function activePet() {
    var p1 = S.pets.filter(function (p) { return p.owned && p.slot === 1; }).sort(function (a, b) { return a.id - b.id; })[0];
    if (p1) return p1;
    var pid = S.player.active_pet_id || 0;
    if (pid) { var p = S.pets.filter(function (x) { return x.id === pid && x.owned; })[0]; if (p) return p; }
    return ownedPets()[0] || null;
  }
  function partyPets() {
    var rows = S.pets.filter(function (p) { return p.owned && (p.slot === 1 || p.slot === 2); }).sort(function (a, b) { return (a.slot - b.slot) || (a.id - b.id); });
    if (!rows.length) {
      var p = activePet();
      if (p) { p.slot = 1; p.active = 1; rows = [p]; touch(); }
    }
    var out = [null, null];
    rows.slice(0, 2).forEach(function (r) { var s = r.slot || 1; if (s === 1 || s === 2) out[s - 1] = r; });
    if (out[0] === null && out[1] !== null) return [out[1], null];
    return out;
  }
  function partyAbilities() {
    var out = [];
    partyPets().forEach(function (p) {
      if (!p) return;
      var sp = PET_BY_KEY[p.key];
      if (sp && sp.ability) out.push({ ability: sp.ability, stage: petStage(petLevel(p.exp)), pet: p });
    });
    return out;
  }
  function abilityBest(ab, name) {
    var best = 0;
    ab.forEach(function (a) { if (a.ability === name) best = Math.max(best, a.stage); });
    return best;
  }
  function syncPartyState() {
    var p1 = S.pets.filter(function (p) { return p.owned && p.slot === 1; }).sort(function (a, b) { return a.id - b.id; })[0];
    if (!p1) {
      var p2 = S.pets.filter(function (p) { return p.owned && p.slot === 2; }).sort(function (a, b) { return a.id - b.id; })[0];
      if (p2) { p2.slot = 1; p1 = p2; }
    }
    S.pets.forEach(function (p) { p.active = p.slot === 1 ? 1 : 0; });
    if (p1) S.player.active_pet_id = p1.id;
    return p1;
  }
  function setPetSlot(p, slot) {
    var cur = S.pets.filter(function (x) { return x.owned && x.slot === slot && x.id !== p.id; })[0] || null;
    var other = p.slot || 0;
    if (other === slot) return cur;
    p.slot = slot; p.active = slot === 1 ? 1 : 0;
    if (cur) {
      if (other === 1 || other === 2) { cur.slot = other; cur.active = other === 1 ? 1 : 0; }
      else { cur.slot = 0; cur.active = 0; }
    }
    syncPartyState();
    return cur;
  }
  function newPet(key, name, ts, active) {
    var p = { id: S.next_pet_id++, key: key, name: name, exp: 0, level: 1, stage: 1, owned: 1, active: active ? 1 : 0, slot: 0,
              intimacy: 0, feed_count: 0, play_count: 0, pet_count: 0, joined_at: ts, updated_at: ts };
    S.pets.push(p);
    return p;
  }

  // ───────────────────────── 가방·도감·재화 ─────────────────────────
  function addInventory(key, qty) { if (!(qty > 0)) return; S.inventory[key] = (S.inventory[key] || 0) + qty; }
  function useInventory(key, qty) {
    var have = S.inventory[key] || 0;
    if (have < qty) return false;
    S.inventory[key] = have - qty;
    if (S.inventory[key] <= 0) delete S.inventory[key];
    return true;
  }
  function dexAdd(kind, key, count) {
    count = count || 1;
    if (!S.game_dex[kind]) S.game_dex[kind] = {};
    S.game_dex[kind][key] = (S.game_dex[kind][key] || 0) + count;
  }
  function dexHas(kind, key) { return !!(S.game_dex[kind] && S.game_dex[kind][key]); }
  function dexList(kind) { return Object.keys(S.game_dex[kind] || {}); }
  function addExp(amount) {
    var k = S.player, lv = k.level || 1, exp = (k.exp || 0) + Math.floor(amount), ups = 0;
    while (exp >= expNeeded(lv) && lv < MAX_LEVEL) { exp -= expNeeded(lv); lv += 1; ups += 1; }
    k.level = lv; k.exp = exp;
    return ups;
  }
  function addGold(amount) { S.player.gold = (S.player.gold || 0) + Math.floor(amount); }
  function addStarlight(amount) { S.player.starlight = (S.player.starlight || 0) + Math.floor(amount); }

  // ───────────────────────── 무기 ─────────────────────────
  function weaponOwned(key) { return S.weapons[key] || 0; }
  function equippedWeaponKey() {
    var v = S.player.equipped_weapon || '';
    if (v && WEAPON_BY_KEY[v] && weaponOwned(v) > 0) return v;
    for (var i = 0; i < S.weapon_order.length; i++) { var k = S.weapon_order[i]; if (weaponOwned(k) > 0) return k; }
    return '';
  }
  function grantWeapon(key) {
    var w = WEAPON_BY_KEY[key];
    if (!w) return null;
    if (weaponOwned(key) > 0) {
      S.weapons[key] = weaponOwned(key) + 1;
      addStarlight(3); addGold(20);
      return { kind: 'weapon_dup', key: key, name: w.name + ' 강화', qty: 1, detail: '이미 가진 무기라 강화 별빛 +3, 골드 +20으로 바꿨어요!' };
    }
    S.weapons[key] = 1;
    if (S.weapon_order.indexOf(key) < 0) S.weapon_order.push(key);
    if (!equippedWeaponKey()) S.player.equipped_weapon = key;
    dexAdd('weapon', key);
    return { kind: 'weapon', key: key, name: w.name, qty: 1, atk: w.atk };
  }
  function weaponsPublic() {
    var eq = equippedWeaponKey(), gold = S.player.gold || 0, star = S.player.starlight || 0;
    var out = WEAPONS.map(function (w) {
      var owned = weaponOwned(w.key), rec = w.recipe;
      var mats = Object.keys(rec.materials).map(function (mk) {
        return { key: mk, qty: rec.materials[mk], name: itemName(mk), have: S.inventory[mk] || 0 };
      });
      var enough = mats.every(function (m) { return m.have >= m.qty; }) && gold >= rec.gold && star >= rec.starlight;
      return { key: w.key, name: w.name, atk: w.atk, crit: w.crit, effect: w.effect, rarity: w.rarity, color: w.color, desc: w.desc,
               owned: owned, equipped: w.key === eq, can_craft: !!(enough && owned === 0),
               recipe: { materials: mats, gold: rec.gold, starlight: rec.starlight } };
    });
    return [out, eq];
  }

  // ───────────────────────── 월드·알·농장 ─────────────────────────
  function worldState(key) {
    if (!S.world_state[key]) S.world_state[key] = { explore_steps: 0, defeats: 0, last_win_at: '' };
    return S.world_state[key];
  }
  function villainHp(w, defeats) {
    var base = (w.villain || {}).hp || 480;
    var d = clamp(defeats || 0, 0, DATA.villain_repeat_cap);
    return Math.round(Math.round(base * (1.0 + DATA.villain_repeat_step * d) / 5.0) * 5);
  }
  function hatchStage(p) {
    var cur = HATCH_STAGE[0];
    HATCH_STAGE.forEach(function (st) { if ((p || 0) >= st[0]) cur = st; });
    return cur;
  }
  function eggPublic(e) {
    var sp = PET_BY_KEY[e.pet_key] || {}, hs = hatchStage(e.progress);
    return { egg_key: e.egg_key, world_key: e.world_key, pet_key: e.pet_key, kind: e.kind,
             clues: e.clues || 0, need: e.need || 4, in_nest: e.in_nest || 0, progress: e.progress || 0, hatched: e.hatched || 0,
             pet_name: sp.name || e.pet_key, egg_img: e.kind === 'rainbow' ? 'egg_rainbow' : 'egg_normal',
             hatch_stage: hs[0], hatch_name: hs[1], world_name: (WORLD_BY_KEY[e.world_key] || {}).name || '' };
  }
  function giveEggClue(egg, bonus) {
    var add = 1 + (bonus ? 1 : 0);
    var clues = Math.min(egg.need, (egg.clues || 0) + add);
    if (clues >= egg.need) { egg.clues = clues; egg.in_nest = 1; egg.progress = 0; return { clues: clues, in_nest: true }; }
    egg.clues = clues;
    return { clues: clues, in_nest: false };
  }
  function firstClueEgg() {
    var rows = S.egg_order.map(function (k) { return S.eggs[k]; }).filter(function (e) { return e && !e.hatched && !e.in_nest; });
    rows.sort(function (a, b) {
      var ka = a.kind === 'world' ? 0 : 1, kb = b.kind === 'world' ? 0 : 1;
      if (ka !== kb) return ka - kb;
      var na = a.need - a.clues, nb = b.need - b.clues;
      if (na !== nb) return na - nb;
      return a.egg_key < b.egg_key ? -1 : (a.egg_key > b.egg_key ? 1 : 0);
    });
    return rows[0] || null;
  }
  function hatchEgg(egg) {
    var ts = nowIso();
    egg.hatched = 1; egg.in_nest = 0; egg.progress = 100;
    var sp = PET_BY_KEY[egg.pet_key];
    if (!sp) return null;
    var pet = S.pets.filter(function (p) { return p.key === sp.key; })[0];
    if (pet) {
      if (!pet.owned) { pet.owned = 1; pet.name = sp.name; pet.joined_at = ts; pet.updated_at = ts; }
    } else {
      pet = newPet(sp.key, sp.name, ts, false);
    }
    dexAdd('pet', sp.key);
    var anyActive = S.pets.filter(function (p) { return p.owned && p.active === 1; })[0];
    if (!anyActive) { pet.active = 1; S.player.active_pet_id = pet.id; }
    return petPublic(pet);
  }

  function farmEffective(f, nowMs) {
    if (!f.seed_key) return 0;
    var p = f.progress || 0;
    var pa = parseTs(f.progress_at);
    if (pa != null) p += Math.floor(Math.max(0, (nowMs - pa) / 1000) / FARM_RATE_DIV);
    return clamp(p, 0, 100);
  }
  function farmStage(p) {
    var cur = FARM_STAGES[0];
    FARM_STAGES.forEach(function (st) { if (p >= st[0]) cur = st; });
    return cur;
  }
  function farmCareCd(f, action, nowMs) {
    var cd = FARM_CARE[action][1];
    var last = parseTs(f[action + '_at']);
    if (last == null) return 0;
    return Math.max(0, Math.floor(cd - (nowMs - last) / 1000));
  }

  // ───────────────────────── 상태 묶음(kid/state) ─────────────────────────
  function playerPublic() {
    var k = S.player, lv = k.level || 1;
    var eqk = equippedWeaponKey(), ew = eqk ? WEAPON_BY_KEY[eqk] : null;
    return { name: k.name || '', level: lv, exp: k.exp || 0, exp_next: expNeeded(lv), gold: k.gold || 0, coins: k.coins || 0,
             growth: k.growth || 0, setup_done: k.setup_done || 0, active_pet_id: k.active_pet_id || 0, starlight: k.starlight || 0,
             equipped_weapon: eqk,
             weapon: ew ? { key: ew.key, name: ew.name, atk: ew.atk, crit: ew.crit, effect: ew.effect, rarity: ew.rarity, color: ew.color } : null };
  }

  function buildKidPayload() {
    var player = playerPublic();
    var ownedKeys = {}; ownedPets().forEach(function (p) { ownedKeys[p.key] = true; });
    var pets = ownedPets().map(petPublic);
    var party = partyPets().map(function (pp) { return pp ? petPublic(pp) : null; });
    var game_dex = {}, dex_counts = {};
    Object.keys(S.game_dex).forEach(function (kind) {
      game_dex[kind] = Object.keys(S.game_dex[kind]);
      Object.keys(S.game_dex[kind]).forEach(function (k) { dex_counts[kind + ':' + k] = S.game_dex[kind][k]; });
    });
    var cat_pets = PETS.map(function (sp) {
      return { key: sp.key, name: sp.name, color: sp.color, accent: sp.accent, ability: sp.ability, ability_name: sp.ability_name,
               ability_desc: sp.ability_desc, starter: !!sp.starter, hint: sp.hint, stage_names: sp.stage_names,
               attack_name: sp.attack_name || '', attack_desc: sp.attack_desc || '', effect: sp.effect || 'sparkle',
               passive_name: sp.passive_name || '', passive_desc: sp.passive_desc || '', hits: sp.hits || 1, flags: sp.flags || {} };
    });
    var inv = {}; Object.keys(S.inventory).forEach(function (k) { if (S.inventory[k] > 0) inv[k] = S.inventory[k]; });
    var recipes = RECIPES.map(function (r) {
      return { key: r.key, name: r.name, sub_dex: r.sub_dex, desc: r.desc,
               ingredients: Object.keys(r.ingredients).map(function (k) { return { key: k, qty: r.ingredients[k], name: itemName(k) }; }),
               cooked: dexHas('recipe', r.key), dish_key: 'dish_' + r.key };
    });
    var worlds = WORLDS.map(function (w) {
      var ws = worldState(w.key), steps = ws.explore_steps || 0, defeats = ws.defeats || 0, need = w.explore_need;
      var e = S.eggs['egg_' + w.key], v = w.villain;
      return { key: w.key, name: w.name, desc: w.desc, level: w.level, kind: w.kind, theme: w.theme, nodes: w.nodes,
               pet_key: w.pet, pet_name: PET_BY_KEY[w.pet].name, pet_found: !!ownedKeys[w.pet], unlocked: (player.level || 1) >= w.level,
               npc: w.npc, fact: FACT_BY_KEY[w.npc.fact] || {},
               villain: { name: v.name, title: v.title, desc: v.desc, hp: villainHp(w, defeats), base_hp: v.hp,
                          hp_first: villainHp(w, 0), hp_next: villainHp(w, defeats + 1), quote: v.quote, stars: w.stars, counter: w.counter },
               furniture: w.furniture, furniture_name: itemName(w.furniture),
               explore_steps: Math.min(steps, need), explore_need: need, villain_ready: steps >= need, defeats: defeats, stars: w.stars,
               hint: w.hint, field_mobs: w.field, field_mob_count: (w.field || []).length,
               egg: e ? eggPublic(e) : null };
    });
    var facts = FACTS.map(function (f) { return { key: f.key, title: f.title, text: f.text, found: dexHas('fact', f.key) }; });
    var nowMs = Date.now();
    var farm = S.farm.slice().sort(function (a, b) { return a.plot - b.plot; }).map(function (r) {
      if (r.seed_key) {
        var eff = farmEffective(r, nowMs), st = farmStage(eff);
        return { plot: r.plot, seed_key: r.seed_key, planted_at: r.planted_at || '', ready_at: r.ready_at || '',
                 crop: SEED_TO_CROP[r.seed_key] || 'carrot', progress: eff, stage: st[1], stage_name: st[2], ready: eff >= 100,
                 remain: Math.floor(Math.max(0, 100 - eff) * FARM_RATE_DIV),
                 cares: { water: farmCareCd(r, 'water', nowMs), sun: farmCareCd(r, 'sun', nowMs), pat: farmCareCd(r, 'pat', nowMs) } };
      }
      return { plot: r.plot, seed_key: '', planted_at: '', ready_at: '', crop: '', progress: 0, stage: 'empty', stage_name: '빈 밭', ready: false, remain: 0, cares: {} };
    });
    var home = S.home_items.slice().sort(function (a, b) { return a.id - b.id; }).map(function (h) {
      return { id: h.id, item_key: h.item_key, x: h.x, y: h.y, slot: h.slot || HOME_ITEM_SLOT[h.item_key] || 'deco', room: h.room || 'room' };
    });
    var items_catalog = Object.keys(ITEMS).map(function (key) {
      var v = ITEMS[key], slot = HOME_ITEM_SLOT[key] || '';
      return { key: key, name: v.name, kind: v.kind, color: v.color, desc: v.desc, slot: slot, room: HOME_SLOT_ROOM[slot] || '' };
    });
    var craft = CRAFT.map(function (c) {
      return { key: c.key, name: c.name, kind: c.kind, color: c.color, desc: c.desc,
               materials: Object.keys(c.materials).map(function (k) { return { key: k, qty: c.materials[k], name: itemName(k) }; }) };
    });
    var eggs_list = S.egg_order.map(function (k) { return S.eggs[k]; }).filter(function (e) { return e && !e.hatched; }).map(eggPublic);
    eggs_list.sort(function (a, b) {
      var ka = a.in_nest ? 0 : 1, kb = b.in_nest ? 0 : 1; if (ka !== kb) return ka - kb;
      var ga = a.kind === 'world' ? 0 : 1, gb = b.kind === 'world' ? 0 : 1; if (ga !== gb) return ga - gb;
      return a.egg_key < b.egg_key ? -1 : (a.egg_key > b.egg_key ? 1 : 0);
    });
    var nest = eggs_list.filter(function (x) { return x.in_nest; });
    var wp = weaponsPublic();
    var exp_table = [0]; for (var i = 2; i <= PET_MAX_LEVEL; i++) exp_table.push(petExpTotal(i));
    var exp_steps = []; for (var j = 1; j < PET_MAX_LEVEL; j++) exp_steps.push(petExpStep(j));
    return {
      stamp: stamp(),
      player: player, pets: pets, pet_catalog: cat_pets, pet_dex: dexList('pet'),
      inventory: inv, items: items_catalog, recipes: recipes, craft: craft,
      sub_dexs: DATA.sub_dex_meta.map(function (d) { return { key: d.key, label: d.label, color: d.color, items: [] }; }),
      worlds: worlds, facts: facts, game_dex: game_dex, dex_counts: dex_counts,
      farm: farm, home: home, eggs: eggs_list, nest: nest,
      home_slots: DATA.home_slot_order.map(function (r) { return { key: r[0], label: r[1], room: r[2] }; }),
      home_rooms: HOME_ROOMS, growth_labels: GROWTH_LABELS, party: party,
      weapons: wp[0], equipped_weapon: wp[1],
      weapon_packs: WEAPON_PACKS.map(function (pk) {
        return { key: pk.key, name: pk.name, items: Object.keys(pk.items).map(function (k) { return { key: k, qty: pk.items[k], name: itemName(k) }; }) };
      }),
      shop: SHOP_ITEMS.map(function (si) {
        var lab = si.slot; DATA.home_slot_order.forEach(function (r) { if (r[0] === si.slot) lab = r[1]; });
        return { key: si.key, name: si.name, price: si.price, slot: si.slot, desc: si.desc, slot_label: lab };
      }),
      pet_curve: { stage_levels: PET_STAGE_LEVELS.slice(), max_level: PET_MAX_LEVEL, exp_table: exp_table, exp_steps: exp_steps }
    };
  }

  // ───────────────────────── 응답 만들기 ─────────────────────────
  function okBody(extra) {
    var out = { ok: true };
    if (extra) Object.keys(extra).forEach(function (k) { out[k] = extra[k]; });
    out.state = buildKidPayload();
    return out;
  }
  function failRes(message) { return { status: 200, body: { ok: false, message: message } }; }
  function okRes(extra) { touch(); return { status: 200, body: okBody(extra) }; }
  function okResMessage(message) { return okRes({ message: message }); }

  // ───────────────────────── 게임 API ─────────────────────────
  function apiLoad() {
    return { status: 200, body: { ok: true, brief: true, stamp: stamp(), player: playerPublic() } };
  }
  function apiKidState() {
    var b = { ok: true }; var p = buildKidPayload(); Object.keys(p).forEach(function (k) { b[k] = p[k]; });
    return { status: 200, body: b };
  }

  function apiGameSetup(d) {
    var name = String(d.player_name || '').trim().slice(0, 10);
    if (!name) return failRes('주인공 이름을 한 글자 이상 적어 줘.');
    var k = S.player, msg;
    if (!k.setup_done) {
      var petKey = d.pet_key || 'slime', sp = PET_BY_KEY[petKey];
      if (!sp || !sp.starter) return failRes('처음 친구는 슬라임, 토끼, 고양이 중에서 골라 줘.');
      var petName = String(d.pet_name || sp.name).trim().slice(0, 10) || sp.name;
      var ts = nowIso();
      var pet = newPet(petKey, petName, ts, true);
      dexAdd('pet', petKey);
      k.name = name; k.setup_done = 1; k.active_pet_id = pet.id;
      msg = name + ', 푸드스토리에 온 것을 환영해! ' + josa(petName, '과', '와') + ' 함께 모험을 떠나자!';
    } else {
      k.name = name;
      msg = '주인공 이름을 ' + josa("'" + name + "'", '으로', '로') + ' 바꿨어!';
    }
    return okResMessage(msg);
  }

  function apiGameCollect(d) {
    var w = WORLD_BY_KEY[d.world];
    if (!w) return failRes('어떤 월드인지 찾지 못했어요.');
    if ((S.player.level || 1) < w.level) return failRes('아직 이 월드는 열리지 않았어요. 레벨 ' + w.level + '가 되면 열려요!');
    var node = d.node || '';
    var inNodes = (w.nodes || []).indexOf(node) >= 0;
    if (node === 'egg' && !inNodes) return failRes('알은 장난꾸러기 악당을 물리치고 알 조각을 모아야 만날 수 있어요! 알 둥지에 가 보세요.');
    if (!inNodes && node !== 'chest' && node !== 'star') return failRes('여기에는 그런 것이 없어요.');
    var ab = partyAbilities();
    var g_stage = abilityBest(ab, 'gather'), w_stage = abilityBest(ab, 'water'), s_stage = abilityBest(ab, 'seed');
    var gold_stage = abilityBest(ab, 'gold'), exp_stage = abilityBest(ab, 'exp');
    var need = w.explore_need, ws = worldState(w.key), before = ws.explore_steps || 0;
    var steps = Math.min(need, before + 1);
    if (steps !== before) ws.explore_steps = steps;
    var extra = '';
    if (steps >= need && before < need) extra = ' 오른쪽 끝 보스 문이 열렸어요! 문을 누르면 장난꾸러기 ' + w.villain.name + ' 보스전이 시작돼요!';
    var ex = { steps: steps, need: need, ready: steps >= need };
    if (node === 'star') {
      var star = 2 + (ab.some(function (a) { return a.ability === 'starlight'; }) ? 1 : 0);
      addStarlight(star);
      var leveled = addExp(8 + exp_stage * 2);
      var fact = pick(FACTS); dexAdd('fact', fact.key);
      return okRes({ kind: 'star', message: '반짝이는 비밀 별을 찾았어요! 별빛 ' + star + '개와 상식 하나를 얻었어요.' + extra,
                     reward: { starlight: star, fact: fact.key }, leveled: leveled, explore: ex });
    }
    if (node === 'chest') {
      var gold = 8 + gold_stage * 3, mat = pick(CHEST_MATS);
      addGold(gold); addInventory(mat, 1); dexAdd('ingredient', mat);
      var fact2 = pick(FACTS); dexAdd('fact', fact2.key);
      var leveled2 = addExp(8 + exp_stage * 2);
      return okRes({ kind: 'chest', message: '보물상자를 열었어요! 골드 ' + gold + '개와 ' + josa(itemName(mat), '을', '를') + ' 얻었어요.' + extra,
                     reward: { gold: gold, item: mat, qty: 1, fact: fact2.key }, leveled: leveled2, explore: ex });
    }
    if (!ITEMS[node]) return failRes('알 수 없는 재료예요.');
    var qty = 1, kind = ITEMS[node].kind;
    if (kind === 'ingredient' && g_stage) qty += g_stage;
    if (kind === 'ingredient' && w_stage && w.key === 'sea') qty += w_stage;
    if (kind === 'seed' && s_stage) qty += s_stage;
    addInventory(node, qty); dexAdd('ingredient', node, qty);
    var gold3 = 1 + gold_stage; addGold(gold3);
    var leveled3 = addExp(5 + exp_stage * 2);
    return okRes({ kind: 'item', message: itemName(node) + ' ' + qty + '개를 얻었어요! (+골드 ' + gold3 + ')' + extra,
                   reward: { item: node, qty: qty, gold: gold3 }, leveled: leveled3, explore: ex });
  }

  function apiGameCook(d) {
    var r = RECIPE_BY_KEY[d.recipe_key];
    if (!r) return failRes('레시피를 찾지 못했어요.');
    var keys = Object.keys(r.ingredients);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i], qty = r.ingredients[key], row = S.inventory[key] || 0;
      if (row < qty) return failRes(josa(itemName(key), '이', '가') + ' ' + (qty - row) + '개 더 필요해요.');
    }
    keys.forEach(function (k) { useInventory(k, r.ingredients[k]); });
    addInventory('dish_' + r.key, 1);
    dexAdd('recipe', r.key); dexAdd('dish', r.key);
    addExp(8); addGold(3);
    return okRes({ message: r.name + ' 완성! 게임 도감에 기록했어요. 이 요리는 가상 요리라서 실제 음식 기록과는 따로예요.' });
  }

  function apiGameCraft(d) {
    var c = CRAFT_BY_KEY[d.item_key];
    if (!c) return failRes('만들 물건을 찾지 못했어요.');
    var keys = Object.keys(c.materials);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], qty = c.materials[k], have = S.inventory[k] || 0;
      if (have < qty) return failRes(josa(itemName(k), '이', '가') + ' ' + (qty - have) + '개 더 필요해요.');
    }
    keys.forEach(function (k) { useInventory(k, c.materials[k]); });
    addInventory(c.key, 1);
    dexAdd('item', c.key);
    addExp(5); addGold(1);
    return okRes({ message: josa(c.name, '을', '를') + ' 만들었어요! 가방에서 확인해요.' });
  }

  function apiGameFarmPlant(d) {
    var plot = Number(d.plot);
    if (!plot) return failRes('밭을 골라 주세요.');
    var seed = d.seed_key || '';
    if (!SEED_TO_CROP[seed]) return failRes('심을 씨앗을 골라 주세요.');
    var f = S.farm.filter(function (x) { return x.plot === plot; })[0];
    if (!f) return failRes('밭을 찾지 못했어요.');
    if (f.seed_key) return failRes('이미 씨앗을 심었어요. 다 자라면 수확해요!');
    if (!useInventory(seed, 1)) return failRes(josa(itemName(seed), '이', '가') + ' 없어요. 모험에서 씨앗을 모아 와요!');
    var ts = nowIso();
    f.seed_key = seed; f.planted_at = ts; f.ready_at = ''; f.progress = 0; f.progress_at = ts; f.water_at = ''; f.sun_at = ''; f.pat_at = '';
    return okRes({ message: josa(itemName(seed), '을', '를') + ' 심었어요! 물 주기·햇살 주기·다독이기로 쑥쑥 키워 보세요!' });
  }

  function apiGameFarmCare(d) {
    var plot = Number(d.plot);
    if (!plot) return failRes('밭을 골라 주세요.');
    var action = d.action || '';
    if (!FARM_CARE[action]) return failRes('무엇을 해 줄지 골라 주세요.');
    var f = S.farm.filter(function (x) { return x.plot === plot; })[0];
    if (!f) return failRes('밭을 찾지 못했어요.');
    if (!f.seed_key) return failRes('빈 밭이에요. 먼저 씨앗을 심어요!');
    var nowMs = Date.now(), eff = farmEffective(f, nowMs), st = farmStage(eff);
    if (eff >= 100) {
      f.progress = 100; f.progress_at = nowIso();
      return okRes({ message: josa(itemName(SEED_TO_CROP[f.seed_key]), '이', '가') + ' 벌써 다 자랐어요! 반짝반짝 수확해요!', gained: 0 });
    }
    var cd = farmCareCd(f, action, nowMs);
    if (cd > 0) return failRes('조금만 기다려요! ' + cd + '초 뒤에 또 해 줄 수 있어요.');
    var gain = FARM_CARE[action][0], note = '';
    var ap = activePet(), sp = ap ? PET_BY_KEY[ap.key] : null, flags = (sp && sp.flags) || {};
    if (action === 'water' && flags.bonus_water) { gain += 4; note = ' (' + sp.name + '의 물 도우미 보너스!)'; }
    if (action === 'sun' && flags.bonus_sun) { gain += 4; note = ' (' + sp.name + '의 햇살 도우미 보너스!)'; }
    var newp = Math.min(100, eff + gain), ts = nowIso();
    f.progress = newp; f.progress_at = ts; f[action + '_at'] = ts;
    var nst = farmStage(newp);
    var base = action === 'water' ? '물을 주었어요! 물뿌리개에서 시원한 물줄기가 쏙쏙!'
             : (action === 'sun' ? '햇살을 비춰 주었어요! 알록달록 무지개 햇살이 내려앉아요!' : '다독다독! “잘 자라렴~” 하고 말해 주었어요.');
    var msg = base + note + ' 성장 +' + gain + ' (' + nst[2] + ')';
    if (newp >= 100) msg += ' 다 자랐어요! 반짝반짝 수확할 차례예요!';
    return okRes({ message: msg, gained: gain });
  }

  function apiGameFarmHarvest(d) {
    var plot = Number(d.plot);
    if (!plot) return failRes('밭을 골라 주세요.');
    var f = S.farm.filter(function (x) { return x.plot === plot; })[0];
    if (!f) return failRes('밭을 찾지 못했어요.');
    if (!f.seed_key) return failRes('빈 밭이에요. 먼저 씨앗을 심어요!');
    var eff = farmEffective(f, Date.now());
    if (eff < 100) return failRes('아직 자라는 중이에요! 남은 성장 ' + (100 - eff) + ' — 물·햇살·다독이기로 키워 보세요.');
    var crop = SEED_TO_CROP[f.seed_key] || 'carrot';
    var ab = partyAbilities(), hstage = abilityBest(ab, 'harvest');
    var qty = 1 + hstage;
    addInventory(crop, qty); dexAdd('ingredient', crop, qty);
    var ts = nowIso();
    f.seed_key = ''; f.planted_at = ''; f.ready_at = ''; f.progress = 0; f.progress_at = ''; f.water_at = ''; f.sun_at = ''; f.pat_at = ''; f.updated_at = ts;
    var leveled = addExp(8); addGold(2);
    return okRes({ message: itemName(crop) + ' ' + qty + '개를 수확했어요! (+골드 2, 경험치 +8)', leveled: leveled });
  }

  function apiGameHome(d) {
    var action = d.action;
    if (action === 'place') {
      var key = d.item_key || '', it = ITEMS[key];
      if (!it || it.kind !== 'furniture') return failRes('놓을 수 있는 가구가 아니에요.');
      var slot = HOME_ITEM_SLOT[key] || 'deco', room = HOME_SLOT_ROOM[slot] || 'room';
      if (d.room && d.room !== room) {
        var rn = room; HOME_ROOMS.forEach(function (r) { if (r.key === room) rn = r.name; });
        return failRes("이 소품은 '" + rn + "' 공간에 놓아요!");
      }
      var cur = S.home_items.filter(function (h) { return h.slot === slot && (h.room || 'room') === room; })[0] || null;
      var hadCur = false;
      if (cur) {
        hadCur = true;
        S.home_items = S.home_items.filter(function (h) { return h.id !== cur.id; });
        addInventory(cur.item_key, 1);
      }
      if (!useInventory(key, 1)) {
        if (hadCur) { S.home_items.push(cur); useInventory(cur.item_key, 1); }
        return failRes('가구가 없어요. 먼저 만들기에서 만들거나 상점에서 사거나 악당을 물리쳐 얻어요!');
      }
      var spot = HOME_SLOT_POS[slot] || [50, 60];
      S.home_items.push({ id: S.home_next_id++, item_key: key, x: spot[0], y: spot[1], placed_at: nowIso(), slot: slot, room: room });
      var rname = '내 방'; HOME_ROOMS.forEach(function (r) { if (r.key === room) rname = r.name; });
      return okRes({ message: josa(it.name, '을', '를') + ' ' + rname + '에 놓았어요!' });
    }
    if (action === 'remove') {
      var hid = Number(d.id);
      if (!hid) return failRes('치울 가구를 골라 주세요.');
      var row = S.home_items.filter(function (h) { return h.id === hid; })[0];
      if (!row) return failRes('가구를 찾지 못했어요.');
      S.home_items = S.home_items.filter(function (h) { return h.id !== hid; });
      addInventory(row.item_key, 1);
      return okRes({ message: '가구를 치워서 가방으로 돌려놨어요.' });
    }
    return failRes('무엇을 할지 골라 주세요.');
  }

  function apiGamePetRename(d) {
    var p = S.pets.filter(function (x) { return x.id === Number(d.pet_id) && x.owned; })[0];
    if (!p) return failRes('펫을 찾지 못했어요.');
    var name = String(d.name || '').trim().slice(0, 10);
    if (!name) return failRes('이름을 한 글자 이상 적어 줘.');
    p.name = name; p.updated_at = nowIso();
    return okRes({ message: "새 이름 '" + name + "'! 멋진 이름이야!" });
  }

  function apiGamePetInteract(d) {
    var action = d.action || 'pet';
    if (['pet', 'feed', 'play', 'jump', 'feed_food'].indexOf(action) < 0) return failRes('무엇을 할지 골라 줘.');
    var wantId = Number(d.pet_id || 0);
    var p = wantId ? S.pets.filter(function (x) { return x.id === wantId && x.owned; })[0] : null;
    if (!p) p = activePet();
    if (!p) return failRes('아직 함께하는 펫이 없어요. 알을 찾거나 처음 친구를 골라요!');
    var name = p.name, today = todayStr(), ck = today + ':' + p.id;
    var count = S.pet_care[ck] || 0;
    var grew = 0, expGain = 0;
    var oldStage = petStage(petLevel(p.exp)), newStage = oldStage;
    var oldInt = intimacyOf(p), newInt = oldInt, foodName = '';
    if (action === 'feed_food') {
      var fk = d.item_key || '', fit = ITEMS[fk];
      if (!fit || (fit.kind !== 'dish' && fit.kind !== 'pet_item')) return failRes('먹여 줄 가상 음식을 골라 주세요.');
      if (!useInventory(fk, 1)) return failRes(josa(fit.name, '이', '가') + ' 없어요. 요리를 만들거나 가상 간식을 만들어 와요!');
      foodName = fit.name;
    }
    if (action === 'feed') useInventory('pet_snack', 1); // 간식이 없어도 그냥 쓰다듬어 준 것으로 즐겁게 진행(감점 없음)
    var gainMap = { pet: [3, 2], feed: [4, 3], play: [4, 3], jump: [2, 1], feed_food: [6, 4] };
    var intGain = gainMap[action][0], baseExp = gainMap[action][1];
    newInt = Math.min(100, oldInt + (count < 12 ? intGain : Math.max(1, Math.floor(intGain / 2))));
    if (count < 12) {
      expGain = baseExp;
      S.pet_care[ck] = count + 1;
      var newExp = (p.exp || 0) + expGain;
      var lv = petLevel(newExp);
      newStage = petStage(lv);
      var col = action === 'feed' || action === 'feed_food' ? 'feed_count' : (action === 'play' ? 'play_count' : 'pet_count');
      p.exp = newExp; p.level = lv; p.stage = newStage; p.intimacy = newInt; p.updated_at = nowIso();
      p[col] = (p[col] || 0) + 1;
      addGold(1); addExp(3);
      grew = 1;
    } else {
      p.intimacy = newInt; p.updated_at = nowIso();
    }
    var sp = PET_BY_KEY[p.key];
    var stageName = sp ? sp.stage_names[newStage - 1] : name;
    var base;
    if (action === 'pet') base = josa(name, '을', '를') + ' 쓰다듬었어요! 눈을 감고 기분이 좋아 보여요.';
    else if (action === 'feed') base = name + '에게 가상의 맛있는 간식을 주었어요! 냠냠 잘 먹어요.';
    else if (action === 'feed_food') base = name + '에게 가상 음식 ‘' + foodName + '’' + (hasBatchim(foodName) ? '을' : '를') + ' 먹였어요! 냠냠 맛있게 먹어요. (진짜 음식 기록과는 따로예요)';
    else if (action === 'play') base = josa(name, '과', '와') + ' 함께 신나게 놀았어요! 깡총깡총!';
    else base = josa(name, '과', '와') + ' 같이 점프! 하나 둘 셋!';
    var msg = base + ' (친밀도 +' + (newInt - oldInt) + ' → ' + newInt + '/100)';
    if (grew) msg += ' (펫 경험치 +' + expGain + ')';
    if (newStage > oldStage) msg += ' 와! ' + josa(name, '이', '가') + ' 성장했어요: ' + stageName + '!';
    if (newInt >= 100 && oldInt < 100) msg += ' 친밀도가 가득 차서 사이가 반짝반짝해요!';
    return okRes({ message: msg, grew: grew, evolved: newStage > oldStage, intimacy: newInt });
  }

  function apiGameBattleWin(d) {
    var w = WORLD_BY_KEY[d.world];
    if (!w) return failRes('어떤 월드인지 찾지 못했어요.');
    if ((S.player.level || 1) < w.level) return failRes('아직 이 월드는 열리지 않았어요. 레벨 ' + w.level + '가 되면 열려요!');
    var ws = worldState(w.key), need = w.explore_need;
    if ((ws.explore_steps || 0) < need) return failRes('먼저 넓은 맵을 탐험해서 보스 문을 열어요! (' + (ws.explore_steps || 0) + '/' + need + ')');
    var party = partyPets().filter(Boolean);
    var ab = partyAbilities();
    var first = (ws.defeats || 0) === 0;
    var ts = nowIso();
    var xp = first ? 25 : 10, gold = first ? 13 : 6, star = 3 + (first ? 2 : 0);
    if (abilityBest(ab, 'exp')) xp += 6;
    if (abilityBest(ab, 'gold')) gold += 4;
    if (ab.some(function (a) { return a.ability === 'starlight'; })) star += 2;
    var drops = [];
    if (first && w.furniture) {
      addInventory(w.furniture, 1); dexAdd('item', w.furniture);
      drops.push({ kind: 'furniture', key: w.furniture, qty: 1, name: itemName(w.furniture) });
    }
    var nIng = first ? 2 : 1, pool = (w.drops && w.drops.length) ? w.drops : ['stardust'];
    for (var i = 0; i < nIng; i++) {
      var ik = pick(pool);
      addInventory(ik, 1); dexAdd('ingredient', ik);
      drops.push({ kind: 'ingredient', key: ik, qty: 1, name: itemName(ik) });
    }
    if (!first && Math.random() < 0.35) {
      addInventory('stardust', 1); dexAdd('ingredient', 'stardust');
      drops.push({ kind: 'ingredient', key: 'stardust', qty: 1, name: itemName('stardust') });
    }
    addStarlight(star); addGold(gold);
    var leveled = addExp(xp);
    drops.push({ kind: 'starlight', qty: star, name: '별빛' });
    // ── 알 조각 / 알 둥지 온기 / 무지개 알
    var eggMsg = '', target = null, nestWarm = null;
    var wrow = S.eggs['egg_' + w.key];
    if (wrow && !wrow.hatched && !wrow.in_nest) target = wrow;
    else if (wrow && wrow.in_nest && !wrow.hatched) nestWarm = wrow;
    else if (wrow && wrow.hatched) {
      for (var j = 0; j < S.egg_order.length; j++) {
        var e = S.eggs[S.egg_order[j]];
        if (e && e.kind === 'rainbow' && !e.hatched) {
          if (e.in_nest) { nestWarm = e; break; }
          target = e; break;
        }
      }
    }
    if (nestWarm) {
      var np = Math.min(100, (nestWarm.progress || 0) + 8);
      nestWarm.progress = np;
      var psn = (PET_BY_KEY[nestWarm.pet_key] || {}).name || '';
      eggMsg = '함께 모험을 다녀와서 ' + psn + '의 알이 따뜻해졌어요! (부화 ' + np + '%)';
      drops.push({ kind: 'warm', qty: 8, name: '알 온기' });
    } else if (target) {
      var bonusClue = !!(abilityBest(ab, 'clue') && Math.random() < 0.5);
      var res = giveEggClue(target, bonusClue);
      var psn2 = (PET_BY_KEY[target.pet_key] || {}).name || '';
      if (res.in_nest) {
        eggMsg = '희귀 알을 발견했어요! (' + psn2 + '의 알) 알 둥지에서 함께 부화시켜 보세요!';
        drops.push({ kind: 'egg', key: target.egg_key, qty: 1, name: psn2 + '의 알' });
      } else {
        eggMsg = '알 조각을 찾았어요! (' + res.clues + '/' + target.need + ')' + (bonusClue ? ' 햄스터가 하나 더 찾아 줬어요!' : '');
        drops.push({ kind: 'clue', key: target.egg_key, qty: 1 + (bonusClue ? 1 : 0), name: '알 조각' });
      }
    }
    ws.explore_steps = 0; ws.defeats = (ws.defeats || 0) + 1; ws.last_win_at = ts;
    party.forEach(function (pp) {
      pp.exp = (pp.exp || 0) + 5;
      pp.level = petLevel(pp.exp);
      pp.stage = petStage(pp.level);
      pp.intimacy = Math.min(100, intimacyOf(pp) + 2);
      pp.updated_at = ts;
    });
    var msg = '장난꾸러기 ' + w.villain.name + '에게 멋지게 이겼어요!';
    if (eggMsg) msg += ' ' + eggMsg;
    return okRes({ message: msg, first: first, drops: drops, egg_msg: eggMsg, leveled: leveled,
                   rewards: { xp: xp, gold: gold, starlight: star } });
  }

  function apiGameEggCare(d) {
    var eggKey = d.egg_key || '', action = d.action || '';
    if (!EGG_CARE[action]) return failRes('알에게 무엇을 해 줄지 골라 주세요.');
    var e = S.eggs[eggKey];
    if (!e || !e.in_nest || e.hatched) return failRes('둥지에 있는 알을 골라 주세요.');
    var gain = EGG_CARE[action].gain, base = EGG_CARE[action].msg;
    var newp = Math.min(100, (e.progress || 0) + gain), hs = hatchStage(newp);
    if (newp >= 100) {
      e.progress = 100; e.warm_count = (e.warm_count || 0) + 1;
      var newPet = hatchEgg(e);
      addExp(15); addGold(5);
      return okRes({ message: '와아! 알이 쩌억 갈라지며 ' + (newPet ? josa(newPet.name, '이', '가') : '새 친구가') + ' 태어났어요! 새 펫 친구를 만났어요!',
                     hatched: true, new_pet: newPet, gain: gain });
    }
    e.progress = newp; e.warm_count = (e.warm_count || 0) + 1;
    return okRes({ message: base + ' 부화 게이지 +' + gain + ' (' + hs[1] + ' · ' + newp + '%)', hatched: false, gain: gain });
  }

  function apiGameFact(d) {
    var key = d.fact_key || '', f = FACT_BY_KEY[key];
    if (!f) return failRes('상식을 찾지 못했어요.');
    var already = dexHas('fact', key), leveled = 0;
    if (!already) { dexAdd('fact', key); leveled = addExp(3); addGold(1); }
    return okRes({ message: (already ? '이미 알고 있는 상식이에요! ' : '새 상식을 알았어요! ') + f.text, new: !already, leveled: leveled });
  }

  function apiGamePetSlot(d) {
    var slot = Number(d.slot || 1);
    if (slot !== 1 && slot !== 2) return failRes('파트너 자리는 1번·2번만 골라요.');
    var pid = Number(d.pet_id || 0);
    if (!pid) {
      if (slot === 1) return failRes('1번 친구는 꼭 함께해요. 다른 친구로 바꿔 주세요!');
      var cur0 = S.pets.filter(function (p) { return p.owned && p.slot === 2; }).sort(function (a, b) { return a.id - b.id; })[0];
      if (cur0) {
        cur0.slot = 0; cur0.active = 0; cur0.updated_at = nowIso();
        return okRes({ message: josa(cur0.name, '은', '는') + ' 2번 자리에서 잠깐 쉬어요. 1번 친구와 함께 모험을 떠나요!' });
      }
      return okResMessage('2번 자리는 이미 비어 있어요.');
    }
    var p = S.pets.filter(function (x) { return x.id === pid && x.owned; })[0];
    if (!p) return failRes('펫을 찾지 못했어요.');
    var cur = setPetSlot(p, slot);
    var msg;
    if (cur) msg = josa(p.name, '을', '를') + ' ' + slot + '번 자리에 앉혔어요! ' + josa(cur.name, '과', '와') + ' 자리를 서로 바꿨어요.';
    else if (slot === 2) msg = josa(p.name, '을', '를') + ' 2번 친구로 함께해요! 둘이서 더 신나게 모험을 떠나요!';
    else msg = josa(p.name, '이', '가') + ' 1번 친구로 함께해요!';
    return okRes({ message: msg });
  }

  function apiGamePetSelect(d) {
    var p = S.pets.filter(function (x) { return x.id === Number(d.pet_id) && x.owned; })[0];
    if (!p) return failRes('펫을 찾지 못했어요.');
    var cur = setPetSlot(p, 1);
    var msg = josa(p.name, '이', '가') + ' 1번 친구로 함께해요!';
    if (cur) msg = josa(p.name, '을', '를') + ' 1번 자리로 함께해요! ' + josa(cur.name, '과', '와') + ' 자리를 서로 바꿨어요.';
    return okRes({ message: msg });
  }

  function apiGameFieldWin(d) {
    var w = WORLD_BY_KEY[d.world];
    if (!w) return failRes('어떤 월드인지 찾지 못했어요.');
    var mob = (w.field || []).filter(function (m) { return m.key === d.mob; })[0];
    if (!mob) return failRes('필드 몹을 찾지 못했어요.');
    var ab = partyAbilities();
    var g_stage = abilityBest(ab, 'gather'), exp_stage = abilityBest(ab, 'exp'), gold_stage = abilityBest(ab, 'gold');
    var ts = nowIso();
    var xp = 5 + exp_stage * 2, gold = 3 + gold_stage * 2;
    var drops = [{ kind: 'gold', qty: gold, name: '골드' }, { kind: 'xp', qty: xp, name: '경험치' }];
    addGold(gold);
    var leveled = addExp(xp);
    if (Math.random() < 0.65) {
      var ik = pick((w.drops && w.drops.length) ? w.drops : ['wood']);
      var q = 1 + ((g_stage && Math.random() < 0.5) ? 1 : 0);
      addInventory(ik, q); dexAdd('ingredient', ik, q);
      drops.push({ kind: 'ingredient', key: ik, qty: q, name: itemName(ik) });
    }
    var eggMsg = '';
    if (Math.random() < 0.18) {
      var egg = firstClueEgg();
      if (egg) {
        var res = giveEggClue(egg, false);
        var psn = (PET_BY_KEY[egg.pet_key] || {}).name || egg.pet_key;
        if (res.in_nest) {
          eggMsg = ' 희귀 알을 발견했어요! (' + psn + '의 알) 알 둥지에서 함께 부화시켜 보세요!';
          drops.push({ kind: 'egg', key: egg.egg_key, qty: 1, name: psn + '의 알' });
        } else {
          eggMsg = ' 알 조각을 하나 찾았어요! (' + psn + '의 알 ' + res.clues + '/' + egg.need + ')';
          drops.push({ kind: 'clue', key: egg.egg_key, qty: 1, name: '알 조각' });
        }
      }
    }
    if (Math.random() < 0.25) { addStarlight(1); drops.push({ kind: 'starlight', qty: 1, name: '별빛' }); }
    return okRes({ message: mob.name + '을(를) 톡톡 물리쳤어요! 골드 +' + gold + ', 경험치 +' + xp + '.' + eggMsg,
                   drops: drops, egg_msg: eggMsg, leveled: leveled });
  }

  function apiGameWeaponCraft(d) {
    var w = WEAPON_BY_KEY[d.weapon_key];
    if (!w) return failRes('만들 무기를 찾지 못했어요.');
    if (weaponOwned(w.key) > 0) return failRes('이미 가지고 있는 무기예요. 바로 장착해서 써 보세요!');
    var rec = w.recipe, keys = Object.keys(rec.materials);
    for (var i = 0; i < keys.length; i++) {
      var mk = keys[i], mq = rec.materials[mk], have = S.inventory[mk] || 0;
      if (have < mq) return failRes(josa(itemName(mk), '이', '가') + ' ' + (mq - have) + '개 더 필요해요.');
    }
    if ((S.player.gold || 0) < rec.gold) return failRes('골드가 ' + (rec.gold - (S.player.gold || 0)) + '개 더 필요해요.');
    if ((S.player.starlight || 0) < rec.starlight) return failRes('별빛이 ' + (rec.starlight - (S.player.starlight || 0)) + '개 더 필요해요.');
    keys.forEach(function (k) { useInventory(k, rec.materials[k]); });
    if (rec.gold) addGold(-rec.gold);
    if (rec.starlight) addStarlight(-rec.starlight);
    var g = grantWeapon(w.key);
    var leveled = addExp(8);
    return okRes({ message: josa(w.name, '을', '를') + ' 만들었어요! 바로 장착할 수 있어요.', weapon: g, leveled: leveled });
  }

  function apiGameWeaponEquip(d) {
    var key = d.weapon_key || '', w = WEAPON_BY_KEY[key];
    if (!w) return failRes('그런 무기는 없어요.');
    if (weaponOwned(key) <= 0) return failRes('아직 가지고 있지 않은 무기예요. 무기 제작소에서 먼저 만들어 보세요!');
    S.player.equipped_weapon = key; S.player.updated_at = nowIso();
    return okRes({ message: josa(w.name, '을', '를') + ' 장착! 이제 이 무기를 들고 모험을 떠나요!' });
  }

  function apiGameShopBuy(d) {
    var si = SHOP_ITEMS.filter(function (x) { return x.key === (d.item_key || ''); })[0];
    if (!si) return failRes('상점에 없는 물건이에요.');
    var price = si.price || {};
    if (price.gold && (S.player.gold || 0) < price.gold) return failRes('골드가 ' + (price.gold - (S.player.gold || 0)) + '개 더 필요해요.');
    if (price.starlight && (S.player.starlight || 0) < price.starlight) return failRes('별빛이 ' + (price.starlight - (S.player.starlight || 0)) + '개 더 필요해요.');
    if (price.gold) addGold(-price.gold);
    if (price.starlight) addStarlight(-price.starlight);
    addInventory(si.key, 1); dexAdd('item', si.key);
    return okRes({ message: josa(si.name, '을', '를') + ' 샀어요! 마이홈에서 놓아 보세요.' });
  }

  function apiQuestNone() { return failRes('진행할 수 있는 퀘스트가 아니에요.'); }
  function apiQuestStop() { return okRes({ message: '이미 끝난 퀘스트예요. 괜찮아!', stopped: 0 }); }

  // ───────────────────────── 라우팅 ─────────────────────────
  var ROUTES = {
    'GET api/load': apiLoad,
    'GET api/kid/state': apiKidState,
    'POST api/game/setup': apiGameSetup,
    'POST api/game/collect': apiGameCollect,
    'POST api/game/cook': apiGameCook,
    'POST api/game/craft': apiGameCraft,
    'POST api/game/farm/plant': apiGameFarmPlant,
    'POST api/game/farm/care': apiGameFarmCare,
    'POST api/game/farm/harvest': apiGameFarmHarvest,
    'POST api/game/home': apiGameHome,
    'POST api/game/pet/rename': apiGamePetRename,
    'POST api/game/pet/interact': apiGamePetInteract,
    'POST api/game/battle/win': apiGameBattleWin,
    'POST api/game/egg/care': apiGameEggCare,
    'POST api/game/fact': apiGameFact,
    'POST api/game/pet/slot': apiGamePetSlot,
    'POST api/game/pet/select': apiGamePetSelect,
    'POST api/game/field/win': apiGameFieldWin,
    'POST api/game/weapon/craft': apiGameWeaponCraft,
    'POST api/game/weapon/equip': apiGameWeaponEquip,
    'POST api/game/shop/buy': apiGameShopBuy,
    'POST api/game/quest/step': apiQuestNone,
    'POST api/game/quest/done': apiQuestNone,
    'POST api/game/quest/stop': apiQuestStop
  };

  function dispatch(method, path, data) {
    var key = String(method || 'GET').toUpperCase() + ' ' + String(path || '').replace(/^\/+/, '').replace(/\?.*$/, '');
    var fn = ROUTES[key];
    if (!fn) return { status: 404, body: { ok: false, message: '이 단독 웹판에서는 지원하지 않는 기능이에요.' } };
    try {
      return fn(data || {});
    } catch (err) {
      return { status: 200, body: { ok: false, message: '문제가 생겼어요. 다시 해 볼까요?' } };
    }
  }

  // ───────────────────────── fetch 가로채기 ─────────────────────────
  var nativeFetch = (typeof window.fetch === 'function') ? window.fetch.bind(window) : null;
  function jsonResponse(body, status) {
    try {
      return new Response(JSON.stringify(body), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
    } catch (e) {
      // 아주 오래된 브라우저용 대체 응답
      return { ok: (status || 200) < 400, status: status || 200, json: function () { return Promise.resolve(body); }, text: function () { return Promise.resolve(JSON.stringify(body)); } };
    }
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : ((input && input.url) || String(input || ''));
    var m = /(?:^|\/)api\/(.+)$/.exec(url.split('?')[0]);
    if (m) {
      var initOpts = init || {};
      var method = (initOpts.method || (input && input.method) || 'GET').toUpperCase();
      var data = {};
      if (initOpts.body) { try { data = JSON.parse(initOpts.body); } catch (e) { data = {}; } }
      var res = dispatch(method, 'api/' + m[1], data);
      return Promise.resolve(jsonResponse(res.body, res.status));
    }
    if (nativeFetch) return nativeFetch(input, init);
    return Promise.reject(new Error('fetch를 사용할 수 없어요.'));
  };

  // ───────────────────────── 바깥에 공개 ─────────────────────────
  function reset() { S = freshState(); persist(); return true; }
  window.FoodStoryStore = {
    version: VERSION,
    storageKey: SAVE_KEY,
    hasLocalStorage: function () { return hasLS; },
    reset: reset,
    snapshot: function () { return JSON.parse(JSON.stringify(S)); },
    payload: function () { return buildKidPayload(); },
    api: function (method, path, data) { return dispatch(method, path, data).body; }
  };
  window.FOODSTORY_VERSION = '단독 웹판 v' + VERSION;
})();
