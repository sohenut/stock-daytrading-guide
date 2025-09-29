document.addEventListener('DOMContentLoaded', () => {

    // 전략 차트(돌파/눌림목)를 위한 데이터
    const strategyChartData = {
        breakout: {
            labels: ['-5', '-4', '-3', '-2', '-1', '돌파', '+1', '+2', '+3', '+4'],
            datasets: [{
                label: '주가',
                data: [98, 99, 98, 100, 99, 105, 107, 106, 109, 110],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: (context) => context.dataIndex === 5 ? '#ef4444' : '#2563eb',
                pointRadius: (context) => context.dataIndex === 5 ? 6 : 3,
                pointHoverRadius: 8,
            }]
        },
        pullback: {
            labels: ['-5', '-4', '-3', '눌림목', '-1', '반등', '+1', '+2', '+3', '+4'],
            datasets: [{
                label: '주가',
                data: [100, 102, 105, 103, 104, 108, 110, 109, 112, 113],
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: (context) => context.dataIndex === 3 ? '#2563eb' : '#16a34a',
                pointRadius: (context) => context.dataIndex === 3 ? 6 : 3,
                pointHoverRadius: 8,
            }]
        }
    };
    
    // 사례 분석 차트(성공/실패)를 위한 데이터
    const caseStudyData = {
        success: {
            labels: ['기술적 분석', '리스크 관리', '심리/원칙', '시장 상황 이해', '자금 관리'],
            datasets: [{
                label: '성공 사례',
                data: [9, 10, 9, 8, 10],
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderColor: 'rgb(37, 99, 235)',
                pointBackgroundColor: 'rgb(37, 99, 235)',
            }]
        },
        failure: {
            labels: ['기술적 분석', '리스크 관리', '심리/원칙', '시장 상황 이해', '자금 관리'],
            datasets: [{
                label: '실패 사례',
                data: [7, 3, 2, 5, 4],
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: 'rgb(239, 68, 68)',
                pointBackgroundColor: 'rgb(239, 68, 68)',
            }]
        }
    };

    // 전략 차트 생성
    const strategyChartCtx = document.getElementById('strategyChart').getContext('2d');
    let strategyChart = new Chart(strategyChartCtx, {
        type: 'line',
        data: strategyChartData.breakout,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
            },
            scales: {
                y: {
                    beginAtZero: false,
                    suggestedMin: 95,
                    suggestedMax: 115,
                    grid: { color: '#e2e8f0' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // 손익비 차트 생성
    const riskRewardChartCtx = document.getElementById('riskRewardChart').getContext('2d');
    let riskRewardChart = new Chart(riskRewardChartCtx, {
        type: 'bar',
        data: {
            labels: ['손익'],
            datasets: [
                {
                    label: '기대 수익',
                    data: [500],
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                    borderColor: 'rgb(22, 163, 74)',
                    borderWidth: 2,
                    borderRadius: 4,
                },
                {
                    label: '예상 손실',
                    data: [-200],
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                    borderColor: 'rgb(220, 38, 38)',
                    borderWidth: 2,
                    borderRadius: 4,
                }
            ]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, display: false },
                y: { stacked: true, display: false }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) { label += ': '; }
                            if (context.parsed.x !== null) { label += Math.abs(context.parsed.x); }
                            return label;
                        }
                    }
                }
            }
        }
    });
    
    // 사례 분석 차트 생성
    const caseStudyChartCtx = document.getElementById('caseStudyChart').getContext('2d');
    let caseStudyChart = new Chart(caseStudyChartCtx, {
        type: 'radar',
        data: caseStudyData.success,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: '#cbd5e1' },
                    grid: { color: '#e2e8f0' },
                    suggestedMin: 0,
                    suggestedMax: 10,
                    pointLabels: {
                        font: { size: 13, family: "'Inter', 'Noto Sans KR', sans-serif" },
                        color: '#475569'
                    },
                    ticks: {
                        backdropColor: 'rgba(255, 255, 255, 0.75)',
                        color: '#64748b'
                    }
                }
            },
            plugins: {
                legend: { display: false },
            }
        }
    });

    // 전략 탭 기능 (돌파/눌림목)
    const breakoutBtn = document.getElementById('breakout-btn');
    const pullbackBtn = document.getElementById('pullback-btn');
    const breakoutContent = document.getElementById('breakout-content');
    const pullbackContent = document.getElementById('pullback-content');

    breakoutBtn.addEventListener('click', () => {
        strategyChart.data = strategyChartData.breakout;
        strategyChart.update();
        breakoutBtn.classList.add('active');
        pullbackBtn.classList.remove('active');
        breakoutContent.classList.remove('hidden');
        pullbackContent.classList.add('hidden');
    });

    pullbackBtn.addEventListener('click', () => {
        strategyChart.data = strategyChartData.pullback;
        strategyChart.update();
        pullbackBtn.classList.add('active');
        breakoutBtn.classList.remove('active');
        pullbackContent.classList.remove('hidden');
        breakoutContent.classList.add('hidden');
    });

    // 손익비 계산기 기능
    const entryPriceEl = document.getElementById('entryPrice');
    const targetPriceEl = document.getElementById('targetPrice');
    const stopLossPriceEl = document.getElementById('stopLossPrice');
    const rrRatioTextEl = document.getElementById('rrRatioText');
    const rrRatioMessageEl = document.getElementById('rrRatioMessage');

    function calculateRiskReward() {
        const entry = parseFloat(entryPriceEl.value) || 0;
        const target = parseFloat(targetPriceEl.value) || 0;
        const stopLoss = parseFloat(stopLossPriceEl.value) || 0;

        if (entry === 0 || target === 0 || stopLoss === 0) return;

        const potentialProfit = target - entry;
        const potentialLoss = entry - stopLoss;

        if (potentialLoss <= 0) {
            rrRatioTextEl.textContent = 'N/A';
            rrRatioMessageEl.textContent = '손절 가격은 진입 가격보다 낮아야 합니다.';
            return;
        }

        const ratio = potentialProfit / potentialLoss;
        rrRatioTextEl.textContent = `${ratio.toFixed(1)} : 1`;

        if (ratio >= 2) {
            rrRatioMessageEl.textContent = `기대 수익이 손실 위험보다 ${ratio.toFixed(1)}배 큽니다. 긍정적인 손익비입니다.`;
            rrRatioTextEl.classList.remove('text-red-600');
            rrRatioTextEl.classList.add('text-blue-600');
        } else {
            rrRatioMessageEl.textContent = `기대 수익이 손실 위험보다 ${ratio.toFixed(1)}배 낮습니다. 신중한 접근이 필요합니다.`;
            rrRatioTextEl.classList.remove('text-blue-600');
            rrRatioTextEl.classList.add('text-red-600');
        }
        
        riskRewardChart.data.datasets[0].data = [potentialProfit];
        riskRewardChart.data.datasets[1].data = [-potentialLoss];
        riskRewardChart.update();
    }
    
    [entryPriceEl, targetPriceEl, stopLossPriceEl].forEach(el => {
        el.addEventListener('input', calculateRiskReward);
    });
    
    // 사례 분석 탭 기능 (성공/실패)
    const successCaseBtn = document.getElementById('success-case-btn');
    const failureCaseBtn = document.getElementById('failure-case-btn');
    const caseTitle = document.getElementById('case-title');
    const caseDescription = document.getElementById('case-description');
    const caseTakeaway = document.getElementById('case-takeaway');

    successCaseBtn.addEventListener('click', () => {
        updateCaseStudy('success');
        successCaseBtn.classList.add('active');
        failureCaseBtn.classList.remove('active');
    });

    failureCaseBtn.addEventListener('click', () => {
        updateCaseStudy('failure');
        failureCaseBtn.classList.add('active');
        successCaseBtn.classList.remove('active');
    });

    function updateCaseStudy(type) {
        if (type === 'success') {
            caseStudyChart.data = caseStudyData.success;
            caseTitle.textContent = '성공적인 거래의 프로필';
            caseDescription.innerHTML = "성공적인 거래는 특정 기법 하나에만 의존하지 않습니다. 철저한 <strong>기술적 분석</strong>을 바탕으로, <strong>시장 상황</strong>에 대한 이해가 뒷받침됩니다. 무엇보다 진입 전부터 명확한 <strong>리스크 관리 계획(손절선)</strong>을 세우고, 실제 상황에서 탐욕이나 공포에 흔들리지 않고 <strong>원칙을 지키는 심리적 안정감</strong>이 결정적인 역할을 합니다. 이 모든 요소가 조화를 이룰 때 꾸준한 수익이 가능해집니다.";
            caseTakeaway.className = 'mt-4 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400';
            caseTakeaway.innerHTML = `<h4 class="font-semibold text-blue-800">핵심 교훈</h4><p class="text-blue-700">수익은 기술, 리스크 관리, 심리가 조화롭게 결합될 때 따라오는 결과물이다.</p>`;
        } else {
            caseStudyChart.data = caseStudyData.failure;
            caseTitle.textContent = '실패한 거래의 프로필';
            caseDescription.innerHTML = "실패한 거래는 대개 <strong>리스크 관리의 부재</strong>와 <strong>심리적 원칙</strong>의 붕괴에서 비롯됩니다. 좋은 진입 지점을 찾았더라도, 예상과 다르게 주가가 하락할 때 손절하지 못하고 '기도매매'로 전환합니다. 이는 미미한 손실을 큰 손실로 키우는 가장 큰 원인입니다. 또한, <strong>뚜렷한 근거 없는 뇌동매매</strong>나 손실을 만회하려는 조급함이 더 큰 실패를 부릅니다.";
            caseTakeaway.className = 'mt-4 bg-red-50 p-4 rounded-lg border-l-4 border-red-400';
            caseTakeaway.innerHTML = `<h4 class="font-semibold text-red-800">핵심 교훈</h4><p class="text-red-700">한 번의 원칙 없는 거래가 수십 번의 성공적인 거래를 무너뜨릴 수 있다.</p>`;
        }
        caseStudyChart.update();
    }

    // 스크롤에 따른 네비게이션 메뉴 활성화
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

    // 네비게이션 링크 클릭 시 부드럽게 스크롤
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // 페이지 로드 시 손익비 계산기 초기 실행
    calculateRiskReward();
});

