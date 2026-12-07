/* 그림 1의 점에 마우스를 올리거나 초점을 주면 그 군집의 값을 아래 줄에 보여 준다. 이 파일이 없어도 내용은 모두 보인다. */
(function () {
  var read = document.querySelector('[data-readout]');
  if (!read) return;
  var base = read.textContent;
  document.querySelectorAll('.pt').forEach(function (pt) {
    function on() { read.textContent = pt.getAttribute('data-c'); }
    function off() { read.textContent = base; }
    pt.addEventListener('mouseenter', on);
    pt.addEventListener('focus', on);
    pt.addEventListener('mouseleave', off);
    pt.addEventListener('blur', off);
  });
})();
