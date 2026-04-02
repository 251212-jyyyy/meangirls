// 1. 옷 아이템 데이터 (이름과 CSS에서 설정한 ID 매칭)
const wardrobeItems = {
    tops: [
        { id: 'top1', name: 'Hot Pink Crop' },
        { id: 'top2', name: 'Black Off-Shoulder' },
        { id: 'top3', name: 'Leopard Cami' },
        { id: 'top4', name: 'Mint Sporty' }
    ],
    bottoms: [
        { id: 'bottom1', name: 'Pink Mini Skirt' },
        { id: 'bottom2', name: 'Y2K Flare Jeans' },
        { id: 'bottom3', name: 'White Pleated' },
        { id: 'bottom4', name: 'Khaki Cargo' }
    ],
    socks: [
        { id: 'socks1', name: 'High White' },
        { id: 'socks2', name: 'Fishnets' }
    ],
    shoes: [
        { id: 'shoes1', name: 'Chunky Sneaks' },
        { id: 'shoes2', name: 'Bratz Heels' },
        { id: 'shoes3', name: 'Classic Uggs' }
    ]
};

// 2. 필요한 HTML 요소들 가져오기
const itemGrid = document.getElementById('item-grid');
const characterElement = document.getElementById('character');
const tabButtons = document.querySelectorAll('.tab-btn');
const char1Btn = document.getElementById('switch-char-1');
const char2Btn = document.getElementById('switch-char-2');

// 3. 옷 목록을 화면에 그려주는 함수
function renderWardrobe(category) {
    // 기존 목록 지우기
    itemGrid.innerHTML = '';

    // 선택된 카테고리의 아이템들을 반복해서 생성
    wardrobeItems[category].forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `<span>${item.name}</span>`;
        
        // 클릭하면 옷을 입히는 함수 실행
        card.onclick = () => toggleClothing(category, item.id);
        
        itemGrid.appendChild(card);
    });
}

// 4. 실제로 옷을 캐릭터 레이어에 입히는 함수
function toggleClothing(category, itemId) {
    const layer = document.getElementById(`${category}-layer`);
    
    // 이미 입고 있는 옷을 다시 누르면 "벗기기"
    if (layer.getAttribute('data-item') === itemId) {
        layer.removeAttribute('data-item');
    } else {
        // 새로운 옷 "입히기" (CSS의 [data-item="..."] 규칙과 연결됨)
        layer.setAttribute('data-item', itemId);
    }
}

// 5. 캐릭터 전환 함수
function switchCharacter(num) {
    // 캐릭터 본체 클래스 변경 (피부색, 머리모양 변경용)
    characterElement.className = num === 1 ? 'char1' : 'char2';
    
    // 버튼 활성화 상태 표시
    if (num === 1) {
        char1Btn.classList.add('active');
        char2Btn.classList.remove('active');
    } else {
        char1Btn.classList.remove('active');
        char2Btn.classList.add('active');
    }
}

// 6. 이벤트 리스너 등록 (초기 세팅)

// 카테고리 탭 버튼 클릭