document.addEventListener('DOMContentLoaded', () => {

    // --- 데이터 정의: 모든 차트 데이터를 여기에 모아 관리합니다 ---

    // 1. 핵심 전략 차트 데이터
    const strategyChartData = {
        breakout: {
            labels: ['-5', '-4', '-3', '-2', '-1', '돌파', '+1', '+2', '+3', '+4'],
            datasets: [{
                label: '주가',
                data: [98, 99, 98, 100, 99, 105, 107, 106, 109, 110],
                borderColor: '#2563eb', backgroundColor: 'rgba(37, 99, 235, 0.1)', fill: true, tension: 0.4,
                pointBackgroundColor: (c) => c.dataIndex === 5 ? '#ef4444' : '#2563eb',
                pointRadius: (c) => c.dataIndex === 5 ? 6 : 3,
            }]
        },
        pullback: {
            labels: ['-5', '-4', '-3', '눌림목', '-1', '반등', '+1', '+2', '+3', '+4'],
            datasets: [{
                label: '주가',
                data: [100, 102, 105, 103, 104, 108, 110, 109, 112, 113],
                borderColor: '#16a34a', backgroundColor: 'rgba(22, 163, 74, 0.1)', fill: true, tension: 0.4,
                pointBackgroundColor: (c) => c.dataIndex === 3 ? '#2563eb' : '#16a34a',
                pointRadius: (c) => c.dataIndex === 3 ? 6 : 3,
            }]
        },
        trend: {
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            datasets: [
                { label: '주가', data: [100, 102, 101, 104, 105, 103, 107, 108, 106, 110], borderColor: '#f97316', backgroundColor: 'rgba(249, 115, 22, 0.1)', fill: true, tension: 0.4 },
                { label: '이동평균선', data: [98, 99, 99.5, 101, 102, 102, 104, 105, 105, 107], borderColor: '#a8a29e', borderDash: [5, 5], pointRadius: 0, fill: false }
            ]
        },
        reversion: {
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            datasets: [
                {
                    label: '주가', data: [100, 105, 110, 106, 102, 95, 98, 104, 108, 103], borderColor: '#8b5cf6', backgroundColor: 'rgba(139, 92, 246, 0.1)', fill: true, tension: 0.4,
                    pointBackgroundColor: (c) => (c.dataIndex === 2 || c.dataIndex === 8) ? '#ef4444' : (c.dataIndex === 5 ? '#2563eb' : '#8b5cf6'),
                    pointRadius: (c) => (c.dataIndex === 2 || c.dataIndex === 5 || c.dataIndex === 8) ? 6 : 3,
                },
                { label: '평균', data: [102, 103, 104, 103, 102, 101, 102, 103, 104, 103], borderColor: '#a8a29e', borderDash: [5, 5], pointRadius: 0, fill: false }
            ]
        }
    };

    // 2. 고급/특수 전략 차트 데이터
    const advancedStrategyChartData = {
        opening: {
            labels: ['8:55', '9:00 (개장)', '9:01', '9:02', '9:05', '9:10'],
            datasets: [{
                label: '주가', data: [101, 108, 107, 109, 110, 112], borderColor: '#ea580c', backgroundColor: 'rgba(234, 88, 12, 0.1)', fill: true, tension: 0.1,
                pointBackgroundColor: (c) => c.dataIndex === 1 ? '#ef4444' : '#ea580c',
                pointRadius: (c) => c.dataIndex === 1 ? 6 : 3,
            }]
        },
        closing: {
            labels: ['15:10', '15:15', '15:20', '15:25', '15:30 (종가)', '다음날 시초가'],
            datasets: [{
                label: '주가', data: [100, 102, 103, 105, 106, 110], borderColor: '#65a30d', backgroundColor: 'rgba(101, 163, 13, 0.1)', fill: true, tension: 0.4,
                pointBackgroundColor: (c) => c.dataIndex === 4 ? '#2563eb' : '#65a30d',
                pointRadius: (c) => c.dataIndex === 4 ? 6 : 3,
            }]
        },
        upperLimit: {
            labels: ['-5분', '-3분', '-1분', '상한가!', '+1분', '+5분'],
            datasets: [{
                label: '주가 (상한가: 130)', data: [125, 127, 129.5, 130, 130, 130], borderColor: '#be123c', backgroundColor: 'rgba(190, 18, 60, 0.1)', fill: true, stepped: true,
                pointBackgroundColor: (c) => c.dataIndex === 3 ? '#ef4444' : '#be123c',
                pointRadius: (c) => c.dataIndex === 3 ? 6 : 3,
            }]
        },
        fallingKnife: {
            labels: ['-5분', '-3분', '-1분', '급락!', '기술적 반등', '+5분'],
            datasets: [{
                label: '주가', data: [120, 118, 115, 95, 105, 108], borderColor: '#0891b2', backgroundColor: 'rgba(8, 145, 178, 0.1)', fill: true, tension: 0.4,
                pointBackgroundColor: (c) => c.dataIndex === 3 ? '#2563eb' : '#0891b2',
                pointRadius: (c) => c.dataIndex === 3 ? 6 : 3,
            }]
        }
    };

    // 3. 사례 분석 차트 데이터
    const caseStudyData = {
        success: {
            labels: ['기술적 분석', '리스크 관리', '심리/원칙', '시장 상황 이해', '자금 관리'],
            datasets: [{ label: '성공 사례', data: [9, 10, 9, 8, 10], backgroundColor: 'rgba(37, 99, 235, 0.2)', borderColor: 'rgb(37, 99, 235)', pointBackgroundColor: 'rgb(37, 99, 235)' }]
        },
        failure: {
            labels: ['기술적 분석', '리스크 관리', '심리/원칙', '시장 상황 이해', '자금 관리'],
            datasets: [{ label: '실패 사례', data: [7, 3, 2, 5, 4], backgroundColor: 'rgba(239, 68, 68, 0.2)', borderColor: 'rgb(239, 68, 68)', pointBackgroundColor: 'rgb(239, 68, 68)' }]
        }
    };

    // --- 차트 생성: 모든 차트를 먼저 생성합니다 ---

    const strategyChart = new Chart(document.getElementById('strategyChart').getContext('2d'), {
        type: 'line', data: strategyChartData.breakout,
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'bottom', labels: { usePointStyle: true } } }, scales: { y: { beginAtZero: false, grid: { color: '#e2e8f0' } }, x: { grid: { display: false } } } }
    });

    const advancedStrategyChart = new Chart(document.getElementById('advancedStrategyChart').getContext('2d'), {
        type: 'line', data: advancedStrategyChartData.opening,
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false, grid: { color: '#e2e8f0' } }, x: { grid: { display: false } } } }
    });

    const riskRewardChart = new Chart(document.getElementById('riskRewardChart').getContext('2d'), {
        type: 'bar',
        data: { labels: ['손익'], datasets: [{ label: '기대 수익', data: [500], backgroundColor: 'rgba(34, 197, 94, 0.8)', borderColor: 'rgb(22, 163, 74)', borderWidth: 2, borderRadius: 4 }, { label: '예상 손실', data: [-200], backgroundColor: 'rgba(239, 68, 68, 0.8)', borderColor: 'rgb(220, 38, 38)', borderWidth: 2, borderRadius: 4 }] },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true, display: false }, y: { stacked: true, display: false } }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${Math.abs(c.parsed.x)}` } } } }
    });
    
    const caseStudyChart = new Chart(document.getElementById('caseStudyChart').getContext('2d'), {
        type: 'radar', data: caseStudyData.success,
        options: { responsive: true, maintainAspectRatio: false, scales: { r: { angleLines: { color: '#cbd5e1' }, grid: { color: '#e2e8f0' }, suggestedMin: 0, suggestedMax: 10, pointLabels: { font: { size: 13, family: "'Inter', 'Noto Sans KR', sans-serif" }, color: '#475569' }, ticks: { backdropColor: 'rgba(255, 255, 255, 0.75)', color: '#64748b' } } }, plugins: { legend: { display: false } } }
    });

    // --- 탭 기능 설정: 재사용 가능한 함수로 탭 기능을 설정합니다 ---

    function setupTabs(tabConfig, chart, chartData) {
        Object.keys(tabConfig).forEach(key => {
            tabConfig[key].btn.addEventListener('click', () => {
                // 차트 데이터 업데이트
                if (chart && chartData) {
                    chart.data = chartData[key];
                    if (chart === strategyChart) { // 핵심 전략 차트만 범례 표시 여부 조정
                        chart.options.plugins.legend.display = (key === 'trend' || key === 'reversion');
                    }
                    chart.update();
                }
                // 활성화/비활성화 상태 업데이트
                Object.values(tabConfig).forEach(tab => {
                    tab.btn.classList.remove('active');
                    tab.content.classList.add('hidden');
                });
                tabConfig[key].btn.classList.add('active');
                tabConfig[key].content.classList.remove('hidden');
            });
        });
    }

    // 핵심 전략 탭 설정
    setupTabs({
        'breakout': { btn: document.getElementById('breakout-btn'), content: document.getElementById('breakout-content') },
        'pullback': { btn: document.getElementById('pullback-btn'), content: document.getElementById('pullback-content') },
        'trend': { btn: document.getElementById('trend-btn'), content: document.getElementById('trend-content') },
        'reversion': { btn: document.getElementById('reversion-btn'), content: document.getElementById('reversion-content') }
    }, strategyChart, strategyChartData);

    // 고급/특수 전략 탭 설정
    setupTabs({
        'opening': { btn: document.getElementById('opening-price-btn'), content: document.getElementById('opening-price-content') },
        'closing': { btn: document.getElementById('closing-price-btn'), content: document.getElementById('closing-price-content') },
        'upperLimit': { btn: document.getElementById('upper-limit-btn'), content: document.getElementById('upper-limit-content') },
        'fallingKnife': { btn: document.getElementById('falling-knife-btn'), content: document.getElementById('falling-knife-content') }
    }, advancedStrategyChart, advancedStrategyChartData);

    // 사례 분석 탭 설정 (차트만 변경)
    const successCaseBtn = document.getElementById('success-case-btn');
    const failureCaseBtn = document.getElementById('failure-case-btn');
    successCaseBtn.addEventListener('click', () => updateCaseStudy('success'));
    failureCaseBtn.addEventListener('click', () => updateCaseStudy('failure'));

    function updateCaseStudy(type) {
        caseStudyChart.data = caseStudyData[type];
        caseStudyChart.update();

        successCaseBtn.classList.toggle('active', type === 'success');
        failureCaseBtn.classList.toggle('active', type === 'failure');
        
        const caseTitle = document.getElementById('case-title');
        const caseDescription = document.getElementById('case-description');
        const caseTakeaway = document.getElementById('case-takeaway');

        if (type === 'success') {
            caseTitle.textContent = '성공적인 거래의 프로필';
            caseDescription.innerHTML = "성공적인 거래는 특정 기법 하나에만 의존하지 않습니다. 철저한 <strong>기술적 분석</strong>을 바탕으로, <strong>시장 상황</strong>에 대한 이해가 뒷받침됩니다. 무엇보다 진입 전부터 명확한 <strong>리스크 관리 계획(손절선)</strong>을 세우고, 실제 상황에서 탐욕이나 공포에 흔들리지 않고 <strong>원칙을 지키는 심리적 안정감</strong>이 결정적인 역할을 합니다.";
            caseTakeaway.className = 'mt-4 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400';
            caseTakeaway.innerHTML = `<h4 class="font-semibold text-blue-800">핵심 교훈</h4><p class="text-blue-700">수익은 기술, 리스크 관리, 심리가 조화롭게 결합될 때 따라오는 결과물이다.</p>`;
        } else {
            caseTitle.textContent = '실패한 거래의 프로필';
            caseDescription.innerHTML = "실패한 거래는 대개 <strong>리스크 관리의 부재</strong>와 <strong>심리적 원칙</strong>의 붕괴에서 비롯됩니다. 좋은 진입 지점을 찾았더라도, 예상과 다르게 주가가 하락할 때 손절하지 못하고 '기도매매'로 전환합니다. 이는 미미한 손실을 큰 손실로 키우는 가장 큰 원인입니다.";
            caseTakeaway.className = 'mt-4 bg-red-50 p-4 rounded-lg border-l-4 border-red-400';
            caseTakeaway.innerHTML = `<h4 class="font-semibold text-red-800">핵심 교훈</h4><p class="text-red-700">한 번의 원칙 없는 거래가 수십 번의 성공적인 거래를 무너뜨릴 수 있다.</p>`;
        }
    }

    // --- 기타 기능: 손익비 계산기, 스크롤 내비게이션 등 ---

    const entryPriceEl = document.getElementById('entryPrice');
    const targetPriceEl = document.getElementById('targetPrice');
    const stopLossPriceEl = document.getElementById('stopLossPrice');
    const rrRatioTextEl = document.getElementById('rrRatioText');
    const rrRatioMessageEl = document.getElementById('rrRatioMessage');

    function calculateRiskReward() {
        const entry = parseFloat(entryPriceEl.value) || 0;
        const target = parseFloat(targetPriceEl.value) || 0;
        const stopLoss = parseFloat(stopLossPriceEl.value) || 0;
        if (entry === 0 || target === 0 || stopLoss === 0 || potentialLoss <= 0) {
            rrRatioTextEl.textContent = 'N/A';
            rrRatioMessageEl.textContent = '손절 가격은 진입 가격보다 낮아야 합니다.';
            return;
        }
        const potentialProfit = target - entry;
        const potentialLoss = entry - stopLoss;
        const ratio = potentialProfit / potentialLoss;
        rrRatioTextEl.textContent = `${ratio.toFixed(1)} : 1`;
        rrRatioMessageEl.textContent = ratio >= 2 ? `기대 수익이 손실 위험보다 ${ratio.toFixed(1)}배 큽니다. 긍정적인 손익비입니다.` : `기대 수익이 손실 위험보다 ${ratio.toFixed(1)}배 낮습니다. 신중한 접근이 필요합니다.`;
        rrRatioTextEl.classList.toggle('text-blue-600', ratio >= 2);
        rrRatioTextEl.classList.toggle('text-red-600', ratio < 2);
        riskRewardChart.data.datasets[0].data = [potentialProfit];
        riskRewardChart.data.datasets[1].data = [-potentialLoss];
        riskRewardChart.update();
    }
    
    [entryPriceEl, targetPriceEl, stopLossPriceEl].forEach(el => el.addEventListener('input', calculateRiskReward));

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: '-30% 0px -70% 0px' });

    sections.forEach(section => observer.observe(section));

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    calculateRiskReward(); // 페이지 로드 시 초기 실행
});

