// 60초 타이머 (웹에서 실제로 줄어드는 파란 바)
const DURATION = 60;

const bar = document.getElementById("bar");
const remainText = document.getElementById("remainText");

let start = null;

function tick(ts){
  if (!start) start = ts;

  const elapsed = (ts - start) / 1000;
  const remain = Math.max(0, DURATION - elapsed);
  const progress = remain / DURATION;

  bar.style.transform = `scaleX(${progress})`;
  remainText.textContent = `${Math.ceil(remain)}초`;

  if (remain > 0){
    requestAnimationFrame(tick);
  } else {
    remainText.textContent = "0초";
    bar.style.transform = "scaleX(0)";
  }
}

requestAnimationFrame(tick);
