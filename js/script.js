/* ============ TOP BUTTON ============ */
const topBtn = document.getElementById("topBtn");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > 300 && y < lastY) {
    topBtn.classList.add("visible");
  } else {
    topBtn.classList.remove("visible");
  }
  lastY = y;
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ============ NAV ============ */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

const closeNav = () => {
  nav.classList.remove("open");
  navToggle.classList.remove("open");
};

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  navToggle.classList.toggle("open");
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));

/* ============ SCROLL REVEAL ============ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ============ CHART.JS SURVEYS ============ */
const initSurveyCharts = () => {
  const q2 = document.getElementById("chartQ2");
  if (q2) {
    new Chart(q2, {
      type: "doughnut",
      data: {
        labels: ["행동 모름", "상황 파악 어려움", "연락 안 됨", "기타"],
        datasets: [{
          data: [38.9, 22.2, 22.2, 16.7],
          backgroundColor: ["#1A56DB", "#4B7FF5", "#BDD0FB", "#cccccc"],
          borderWidth: 0,
          hoverOffset: 8,
        }]
      },
      options: {
        cutout: "68%",
        plugins: { legend: { display: false } },
        animation: { animateRotate: true, duration: 1000, easing: "easeInOutQuart" }
      }
    });
  }

  const q3 = document.getElementById("chartQ3");
  if (q3) {
    new Chart(q3, {
      type: "bar",
      data: {
        labels: ["빠른 정보 확인", "오프라인 사용", "간단한 UI", "정확한 정보"],
        datasets: [{
          data: [88.9, 61.1, 44.4, 38.9],
          backgroundColor: ["#1A56DB", "#4B7FF5", "#BDD0FB", "#cccccc"],
          borderRadius: 4,
          borderSkipped: false,
        }]
      },
      options: {
        indexAxis: "y",
        plugins: { legend: { display: false } },
        scales: {
          x: {
            max: 100,
            ticks: { callback: (v) => v + "%" },
            grid: { color: "rgba(0,0,0,.08)" },
            border: { display: false },
          },
          y: {
            grid: { display: false },
            ticks: { font: { weight: "700" }, color: "#5D6B82" }
          }
        },
        animation: { duration: 1000, easing: "easeInOutQuart" }
      }
    });
  }
};

const chartTriggerObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        initSurveyCharts();
        obs.disconnect();
      }
    });
  },
  { threshold: 0.2 }
);
const researchSection = document.getElementById("research");
if (researchSection) chartTriggerObs.observe(researchSection);

/* ============ PLANNING CUBE TABS ============ */
const cubeTabs = document.querySelectorAll(".cube-tab");
const cubeCaption = document.querySelector(".cube-caption");
const cubeTexts = [
  "배경: 재난 앱 이용률 1%의 현실과 실전 대처 능력 부족 문제를 정의했습니다.",
  "리서치: 18명 설문을 통해 사용자의 불안 요소와 앱 미사용 이유를 분석했습니다.",
  "퍼소나: 이서연(20대 취업준비생)과 박지은(32세 반려동물 보호자)을 1·2순위 퍼소나로 설정했습니다.",
  "HMW: 재난 교육을 AR 기반 일상적 놀이로 바꾸는 핵심 질문을 도출했습니다.",
  "핵심 인사이트: 스토리형 AR 체험, 실제 공간 활용, 게임화 3가지 인사이트를 정리했습니다.",
  "IA: 홈·훈련·지도·마이페이지 4개 탭 구조로 정보구조도를 설계했습니다.",
];
cubeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    cubeTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    if (cubeCaption) cubeCaption.textContent = cubeTexts[Number(tab.dataset.face)];
  });
});
